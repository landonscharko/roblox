const fs=require("fs");
const ORDER=JSON.parse(fs.readFileSync("order.json"));
const GAP=1.1,LEAD=0.35;
let html="",plan=[],sid=0,tEnd=0;
ORDER.forEach((b,bi)=>{
  const specs=S[b.n],last=bi===ORDER.length-1;
  const t=LEAD+b.start-LEAD+0; // beat starts at b.start (+LEAD applied to audio)
  const D=b.dur+GAP+(last?3:0)+(bi===0?LEAD:0);
  const k=Math.max(specs.length,Math.round(D/4.2));
  const seq=[];for(let i=0;i<k;i++)seq.push(specs[i%specs.length]);
  const sd=D/k,t0=bi===0?0:b.start+LEAD;
  seq.forEach((sp,i)=>{
    const [bg,tod,chars,cam,prop,crowds,ex,opt]=sp;const id=++sid;
    let inner=BG[bg](id,tod);
    if(prop)inner+=PROP[prop]();
    (crowds||[]).forEach(c=>inner+=crowd(`c${id}${c[6]}`,c[1],c[2],c[3],c[4],c[5],c[6]));
    (ex||[]).forEach(f=>inner+=f());
    const ks=[];
    chars.forEach((c,j)=>{const o=Object.assign({s:1.1,y:900},TY[c[0]],c[3]||{});o.x=c[1];if(o.sit)o.pose="sit";const kk=`m${id}x${j}`;inner+=man(kk,o);ks.push([kk,c[2],o.dx||300,o.x,o.y,o.s,0,o.dir||(o.flip?85:-85)]);});
    const s0=t0+i*sd;
    html+=`<div id="sh${id}" class="shot clip" data-start="${s0.toFixed(2)}" data-duration="${sd.toFixed(2)}" data-track-index="1">${wrapSVG(id,inner)}</div>\n`;
    plan.push({id,t0:s0,d:sd,cam,shake:(opt&&opt.shake)?1:0,ks});
    tEnd=Math.max(tEnd,s0+sd);
  });
});
const total=tEnd+0.3;
const narrDur=ORDER[ORDER.length-1].start+ORDER[ORDER.length-1].dur;
const lib=fs.readFileSync("lib.js","utf8")+"\n"+fs.readFileSync("lib2.js","utf8");
const css=fs.readFileSync("../ecc/proj/index.html","utf8").match(/<style>([\s\S]*?)<\/style>/)[1];
const page=`<!DOCTYPE html><html><head><meta charset="utf-8"><script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script><style>${css}</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${total.toFixed(2)}" data-width="1920" data-height="1080">
${html}
<div id="grade"></div><div id="grain"></div><div id="scan"></div><div id="vig"></div>
<audio id="narr" src="assets/narr.mp3" data-start="${LEAD}" data-duration="${narrDur.toFixed(2)}" data-track-index="2" data-volume="1"></audio>
<audio id="music" src="assets/music.wav" data-start="0" data-duration="${total.toFixed(2)}" data-track-index="3" data-volume="0.08"></audio>
</div>
<script>
${lib}
RIGIDS.length=0;RIGIDS.push(...${JSON.stringify(RIGIDS)});
initRigs();
const PLAN=${JSON.stringify(plan)};
const tl=gsap.timeline({paused:true});
PLAN.forEach(p=>{
 const sel="#sh"+p.id,cam="#cam"+p.id,t0=p.t0+LEADX,d=p.d;
 const first=p.ks[0];const hx=first?first[3]:960,hy=first?first[4]-322*first[5]:480;
 if(p.cam==="push")tl.fromTo(cam,{scale:1,svgOrigin:"960 600"},{scale:1.12,svgOrigin:"960 600",duration:d,ease:"none"},t0);
 else if(p.cam==="pull")tl.fromTo(cam,{scale:1.14,svgOrigin:"960 600"},{scale:1,svgOrigin:"960 600",duration:d,ease:"none"},t0);
 else if(p.cam==="panL")tl.fromTo(cam,{scale:1.1,x:70,svgOrigin:"960 540"},{scale:1.1,x:-70,svgOrigin:"960 540",duration:d,ease:"none"},t0);
 else if(p.cam==="panR")tl.fromTo(cam,{scale:1.1,x:-70,svgOrigin:"960 540"},{scale:1.1,x:70,svgOrigin:"960 540",duration:d,ease:"none"},t0);
 else if(p.cam==="head")tl.fromTo(cam,{scale:1.15,svgOrigin:hx+" "+(hy+40)},{scale:1.85,svgOrigin:hx+" "+(hy+40),duration:d,ease:"power1.inOut"},t0);
 p.ks.forEach(a=>{const f=ACT[a[1]]||ACT.idle;f(tl,a[0],t0,d,a[2],a);});
 if(p.shake)tl.fromTo(sel,{x:0},{x:14,duration:.05,repeat:Math.ceil(d/.05),yoyo:true,ease:"none",immediateRender:false},t0);
 tl.fromTo(sel+" .mn > g",{y:0},{y:-6,duration:.5,ease:"sine.inOut",yoyo:true,repeat:Math.ceil(d/.5)},t0);
 tl.fromTo(sel+" .fl",{scaleY:1,transformOrigin:"50% 100%"},{scaleY:1.14,duration:.25,ease:"sine.inOut",yoyo:true,repeat:Math.ceil(d/.25)},t0);
 tl.fromTo(sel+" .stz",{opacity:.4},{opacity:1,duration:.9,stagger:.05,yoyo:true,repeat:Math.ceil(d/.9)},t0);
 tl.fromTo(sel+" .wh",{rotation:-3,transformOrigin:"50% 100%"},{rotation:3,duration:1.2,ease:"sine.inOut",yoyo:true,repeat:Math.ceil(d/1.2)},t0);
 tl.fromTo(sel+" .fsh",{x:-30},{x:40,duration:2,ease:"sine.inOut",yoyo:true,repeat:Math.ceil(d/2)},t0);
 tl.fromTo(sel+" .lf",{rotation:-1.5,transformOrigin:"50% 100%"},{rotation:1.5,duration:1.8,ease:"sine.inOut",yoyo:true,repeat:Math.ceil(d/1.8)},t0);
});
tl.to({},{duration:0.01},${total.toFixed(2)});
window.__timelines=window.__timelines||{};window.__timelines["main"]=tl;
</script></body></html>`.replace(/LEADX/g,"0");
fs.mkdirSync("proj",{recursive:true});fs.writeFileSync("proj/index.html",page);
console.log("shots",plan.length,"total",total.toFixed(1),"min",(total/60).toFixed(2));
