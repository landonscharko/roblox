#!/usr/bin/env node
// Story video builder.
//   node build.js stories/peter                       compose only (writes stories/peter/build/<format>/)
//   node build.js stories/peter --render              compose, align captions, mix audio, render, export, QC
// Options: --fps 60|30   --codec h264|h265   --interp (render at half fps, then motion-interpolate up; faster, softer)
//          --workers N   --gpu (GPU encode when the machine has one)   --start S --end E (render a range, for previews)
const fs=require("fs"),path=require("path"),cp=require("child_process");
const ENGINE=__dirname;
const args=process.argv.slice(2);const opt=(n,d)=>{const i=args.indexOf("--"+n);return i<0?d:(args[i+1]&&!args[i+1].startsWith("--")?args[i+1]:true)};
const STORY=path.resolve(args.find(a=>!a.startsWith("--")&&!/^\d/.test(a))||".");
const CFG=JSON.parse(fs.readFileSync(path.join(STORY,"config.json")));
const FMT=CFG.format||"vertical";
const [W,H]=FMT==="vertical"?[1080,1920]:[1920,1080];
const FPS=+opt("fps",CFG.fps||60);
const OUT=path.join(STORY,"build",FMT);
const PY=process.env.PY||(fs.existsSync(path.join(ENGINE,".venv/bin/python"))?path.join(ENGINE,".venv/bin/python"):"python3");
const sh=(c,o={})=>{console.log("$ "+c);cp.execSync(c,Object.assign({stdio:"inherit",shell:"/bin/bash"},o))};

// 1) word-accurate caption timings (needs faster-whisper; skipped if unavailable or already done)
if(opt("render")&&!fs.existsSync(path.join(STORY,"words.json"))){try{sh(`${PY} "${ENGINE}/align.py" "${STORY}"`)}catch(e){console.log("align skipped: captions use estimated timing")}}

// 2) compose: engine libs + kits + story shots, run in one scope
const kits=["bright","bible",...(CFG.kits||[])];
const src=["core/lib.js","core/rig.js","core/toon.js",...kits.map(k=>`kits/${k}.js`),"core/fx.js","core/prelude.js"].map(f=>fs.readFileSync(path.join(ENGINE,f),"utf8"))
  .concat([fs.readFileSync(path.join(STORY,"story.js"),"utf8"),fs.readFileSync(path.join(ENGINE,"core/compose.js"),"utf8")]).join("\n;\n");
const head=`const fs=require("fs"),path=require("path");const ENGINE=${JSON.stringify(ENGINE)},STORY=${JSON.stringify(STORY)},OUT=${JSON.stringify(OUT)};const CFG=${JSON.stringify(CFG)};const W=${W},H=${H},FMT=${JSON.stringify(FMT)},FPS=${FPS};\n`;
fs.mkdirSync(OUT,{recursive:true});
const tmp=path.join(OUT,"_compose.cjs");fs.writeFileSync(tmp,head+src);
sh(`node "${tmp}"`);
fs.mkdirSync(path.join(OUT,"assets"),{recursive:true});for(const f of ["assets/grain.png"]){const s=path.join(ENGINE,"templates",f);if(fs.existsSync(s))fs.copyFileSync(s,path.join(OUT,f))}
for(const f of ["hyperframes.json","meta.json","package.json"]){const s=path.join(ENGINE,"templates",f);if(fs.existsSync(s)&&!fs.existsSync(path.join(OUT,f)))fs.copyFileSync(s,path.join(OUT,f))}
if(!opt("render"))process.exit(0);

// 3) sound: music bed ducked under the voice, ambience per scene, effects on visible actions, loudness for the platform
sh(`${PY} "${ENGINE}/audio.py" "${STORY}" "${OUT}"`);

// 4) render (deterministic headless Chrome; every worker renders a slice of frames in parallel)
const interp=!!opt("interp"),rfps=interp?Math.round(FPS/2):FPS;
const range=(opt("start")?` --start ${opt("start")}`:"")+(opt("end")?` --end ${opt("end")}`:"");
const raw=path.join(OUT,"_raw.mp4");
sh(`npx -y hyperframes render -o "${raw}" -f ${rfps} -w ${opt("workers","auto")} --crf 14${opt("gpu")?" --gpu":""}${range} --quiet`,{cwd:OUT});

// 5) export + QC
const name=(CFG.output||path.basename(STORY))+`_${FMT}_${FPS}fps`+(range?"_preview":"");
sh(`bash "${ENGINE}/export.sh" "${raw}" "${path.join(STORY,name)}.mp4" ${FPS} ${opt("codec","h264")} ${interp?1:0} ${CFG.loudness||(FMT==="vertical"?-14:-16)}`);
// 6) posting package (titles, captions, hashtags, pinned comment) next to the video
if(!range)sh(`node "${ENGINE}/post.js" "${STORY}" > /dev/null`);
