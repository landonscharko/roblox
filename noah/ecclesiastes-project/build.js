const fs=require("fs");
const ORDER=JSON.parse(fs.readFileSync("order.json"));
const GAP=1.1,LEAD=0.35;
let t=0,html="",plan=[],audio="",sid=0;
ORDER.forEach(b=>{
  const specs=S[b.n],D=b.dur+GAP+(b===ORDER[ORDER.length-1]?2:0);
  const k=Math.max(specs.length,Math.round(D/4.2));
  const seq=[];for(let i=0;i<k;i++)seq.push(specs[i%specs.length]);
  const sd=D/k;
  audio+=`<audio id="a${b.n}" src="assets/n${String(b.n).padStart(2,"0")}.mp3" data-start="${(t+LEAD).toFixed(2)}" data-duration="${b.dur.toFixed(2)}" data-track-index="2" data-volume="1"></audio>\n`;
  seq.forEach((sp,i)=>{
    const [bg,tod,chars,cam,prop,crowds]=sp;const id=++sid;
    let inner=BG[bg](id,tod);
    if(prop)inner+=PROP[prop]();
    (crowds||[]).forEach(c=>inner+=crowd(`c${id}${c[6]}`,c[1],c[2],c[3],c[4],c[5],c[6]));
    const ks=[];
    chars.forEach((c,j)=>{const o=Object.assign({},TY[c[0]],c[3]||{});o.x=c[1];const kk=`m${id}x${j}`;inner+=man(kk,o);ks.push([kk,c[2],o]);});
    const s0=t+i*sd;
    html+=`<div id="sh${id}" class="shot clip" data-start="${s0.toFixed(2)}" data-duration="${sd.toFixed(2)}" data-track-index="1">${wrapSVG(id,inner)}</div>\n`;
    plan.push({id,t0:s0,d:sd,cam,ks:ks.map(a=>[a[0],a[1],a[2].dx||300,a[2].x,a[2].y||900,a[2].s||1]),crowd:(crowds||[]).length>0});
  });
  t+=D;
});
const total=t+0.5;
const lib=fs.readFileSync("lib.js","utf8");
const page=`<!DOCTYPE html><html><head><meta charset="utf-8"><script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script><style>
html,body{margin:0;padding:0;background:#222}
#root{position:relative;width:1920px;height:1080px;overflow:hidden;background:#222}
.shot{position:absolute;left:0;top:0;width:1920px;height:1080px}
.shot svg{display:block}
#grain{position:absolute;inset:0;background:url(assets/grain.png);mix-blend-mode:multiply;opacity:.16;pointer-events:none}
#scan{position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.08) 0,rgba(0,0,0,.08) 1px,rgba(0,0,0,0) 1px,rgba(0,0,0,0) 3px);pointer-events:none}
#vig{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 48%,rgba(0,0,0,0) 52%,rgba(0,0,0,.5) 100%);pointer-events:none}
#grade{position:absolute;inset:0;background:rgba(120,100,70,.10);mix-blend-mode:multiply;pointer-events:none}
</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${total.toFixed(2)}" data-width="1920" data-height="1080">
${html}
<div id="grade"></div><div id="grain"></div><div id="scan"></div><div id="vig"></div>
${audio}<audio id="music" src="assets/music.wav" data-start="0" data-duration="${total.toFixed(2)}" data-track-index="3" data-volume="0.09"></audio>
</div>
<script>
${lib}
const PLAN=${JSON.stringify(plan)};
const tl=gsap.timeline({paused:true});
PLAN.forEach(p=>{
 const sel="#sh"+p.id, cam="#cam"+p.id, t0=p.t0, d=p.d;
 const first=p.ks[0];
 const hx=first?first[3]:960, hy=first?first[4]-322*first[5]:480;
 const o="svgOrigin";
 if(p.cam==="push")tl.fromTo(cam,{scale:1,svgOrigin:"960 600"},{scale:1.12,svgOrigin:"960 600",duration:d,ease:"none"},t0);
 else if(p.cam==="pull")tl.fromTo(cam,{scale:1.14,svgOrigin:"960 600"},{scale:1,svgOrigin:"960 600",duration:d,ease:"none"},t0);
 else if(p.cam==="panL")tl.fromTo(cam,{scale:1.1,x:70,svgOrigin:"960 540"},{scale:1.1,x:-70,svgOrigin:"960 540",duration:d,ease:"none"},t0);
 else if(p.cam==="panR")tl.fromTo(cam,{scale:1.1,x:-70,svgOrigin:"960 540"},{scale:1.1,x:70,svgOrigin:"960 540",duration:d,ease:"none"},t0);
 else if(p.cam==="head")tl.fromTo(cam,{scale:1.15,svgOrigin:hx+" "+(hy+40)},{scale:1.85,svgOrigin:hx+" "+(hy+40),duration:d,ease:"power1.inOut"},t0);
 p.ks.forEach(a=>{const f=ACT[a[1]]||ACT.idle; f(tl,a[0],t0,d,a[2]);});
 tl.fromTo(sel+" .mn > g",{y:0},{y:-6,duration:.5,ease:"sine.inOut",yoyo:true,repeat:Math.ceil(d/.5)},t0);
 tl.fromTo(sel+" .fl",{scaleY:1,transformOrigin:"50% 100%"},{scaleY:1.12,duration:.25,ease:"sine.inOut",yoyo:true,repeat:Math.ceil(d/.25)},t0);
 tl.fromTo(sel+" .stz",{opacity:.4},{opacity:1,duration:.9,stagger:.05,yoyo:true,repeat:Math.ceil(d/.9)},t0);
 tl.fromTo(sel+" .wh",{rotation:-3,transformOrigin:"50% 100%"},{rotation:3,duration:1.2,ease:"sine.inOut",yoyo:true,repeat:Math.ceil(d/1.2)},t0);
 tl.fromTo(sel+" .fsh",{x:-30},{x:40,duration:2,ease:"sine.inOut",yoyo:true,repeat:Math.ceil(d/2)},t0);
 tl.fromTo(sel+" .fly",{x:-60,y:0},{x:60,y:-30,duration:.7,ease:"sine.inOut",yoyo:true,repeat:Math.ceil(d/.7)},t0);
 tl.fromTo(sel+" .lf",{rotation:-1.5,transformOrigin:"50% 100%"},{rotation:1.5,duration:1.8,ease:"sine.inOut",yoyo:true,repeat:Math.ceil(d/1.8)},t0);
});
tl.to({},{duration:0.01},${total.toFixed(2)});
window.__timelines=window.__timelines||{};window.__timelines["main"]=tl;
</script></body></html>`;
fs.writeFileSync("index.html",page);
console.log("shots",plan.length,"total",total.toFixed(1),"bytes",page.length);
