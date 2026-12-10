const fs=require("fs");
const NAME=process.env.STORY;
const TM=JSON.parse(fs.readFileSync(NAME+".json"));
const LEAD=.5,TAIL=1.6,total=LEAD+TM.total+TAIL;
const SWAP={push:"pull",pull:"push",panL:"panR",panR:"panL",head:"pull"};
let sid=0,html="",plan=[];
const items=STORIES[NAME];
function mk(spec,t0,d,cam){
  const [bg,tod,chars,_cam,opt]=spec;const o2=opt||{};const id=++sid;
  let inner=BG[bg](id,tod);
  if(o2.prop)inner+=PROP[o2.prop]();
  if(o2.rays)inner+=rays(960,0,5,900,.2);
  (o2.crowds||[]).forEach(c=>inner+=crowd(`c${id}${c[6]}`,c[1],c[2],c[3],c[4],c[5],c[6]));
  (o2.extras||[]).forEach(f=>inner+=f());
  const ks=[];let sx=0,n=0;
  chars.forEach((c,j)=>{const o=Object.assign({},TY[c[0]],c[3]||{});o.x=c[1];const kk=`m${id}x${j}`;inner+=man(kk,o);
    ks.push([kk,c[2],o.dx||300,c[1],o.y||900,o.s||1,0,o.dir||(o.flip?85:-85)]);
    sx+=c[1]+(c[2]==="walk"?(o.dx||300)/2:0);n++;});
  (o2.crowds||[]).forEach(c=>{sx+=(c[1]+c[2])/2;n++});
  (o2.extras&&!n)&&(sx+=960,n++);
  let cx=n?sx/n:960;if(o2.prop)cx=960;cx=Math.max(330,Math.min(1590,cx));
  const vb=`${(cx-304).toFixed(0)} 0 608 1080`;
  const dd=DEFS.join("");DEFS=[];
  html+=`<div id="sh${id}" class="shot clip" data-start="${t0.toFixed(2)}" data-duration="${d.toFixed(2)}" data-track-index="1"><svg viewBox="${vb}" width="1080" height="1920" xmlns="http://www.w3.org/2000/svg"><defs>${dd}</defs><g id="cam${id}">${inner}</g></svg></div>\n`;
  plan.push({id,t0,d,cam,cx,ks});
}
items.forEach((it,i)=>{
  const [txt,spec]=it;const s0=i===0?0:LEAD+TM.timings[i][0];
  const e=i===items.length-1?total:LEAD+TM.timings[i+1][0];
  const d=e-s0;
  if(d>6.4){const h=d*.5;mk(spec,s0,h,spec[3]);const s2=JSON.parse(JSON.stringify(spec.slice(0,4)));
    // second half: same scene objects, swapped camera
    const sp=spec.slice();mk(sp,s0+h,d-h,SWAP[spec[3]]||"push");}
  else mk(spec,s0,d,spec[3]);
});
const lib=fs.readFileSync("lib.js","utf8");
const page=`<!DOCTYPE html><html><head><meta charset="utf-8"><script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script><style>
html,body{margin:0;padding:0;background:#222}
#root{position:relative;width:1080px;height:1920px;overflow:hidden;background:#222}
.shot{position:absolute;left:0;top:0;width:1080px;height:1920px}
.shot svg{display:block}
#grain{position:absolute;inset:0;background:url(assets/grain.png);mix-blend-mode:multiply;opacity:.16;pointer-events:none}
#scan{position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.08) 0,rgba(0,0,0,.08) 1px,rgba(0,0,0,0) 1px,rgba(0,0,0,0) 3px);pointer-events:none}
#vig{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 48%,rgba(0,0,0,0) 52%,rgba(0,0,0,.5) 100%);pointer-events:none}
#grade{position:absolute;inset:0;background:rgba(120,100,70,.10);mix-blend-mode:multiply;pointer-events:none}
</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${total.toFixed(2)}" data-width="1080" data-height="1920">
${html}
<div id="grade"></div><div id="grain"></div><div id="scan"></div><div id="vig"></div>
<audio id="narr" src="assets/narr.mp3" data-start="${LEAD}" data-duration="${TM.total.toFixed(2)}" data-track-index="2" data-volume="1"></audio>
<audio id="music" src="assets/music.mp3" data-start="0" data-duration="${total.toFixed(2)}" data-track-index="3" data-volume="0.1"></audio>
</div>
<script>
${lib}
ACT.fall=(st,k,t0,d,dx,a)=>{idle(st,k,t0,d*.45);st.to("#"+k+"-w",{rotation:a[7],svgOrigin:a[3]+" "+a[4],duration:.8,ease:"power2.in"},t0+d*.45)};
ACT.lie=(st,k,t0,d,dx,a)=>{st.set("#"+k+"-w",{rotation:a[7],svgOrigin:a[3]+" "+a[4]},t0);blinkAll(st,k,t0,d)};
const PLAN=${JSON.stringify(plan)};
const tl=gsap.timeline({paused:true});
PLAN.forEach(p=>{
 const sel="#sh"+p.id,cam="#cam"+p.id,t0=p.t0,d=p.d,cx=p.cx,org=cx+" 600";
 const first=p.ks[0];const hx=first?first[3]:cx,hy=first?first[4]-322*first[5]:480;
 if(p.cam==="push")tl.fromTo(cam,{scale:1,svgOrigin:org},{scale:1.14,svgOrigin:org,duration:d,ease:"none"},t0);
 else if(p.cam==="pull")tl.fromTo(cam,{scale:1.16,svgOrigin:org},{scale:1,svgOrigin:org,duration:d,ease:"none"},t0);
 else if(p.cam==="panL")tl.fromTo(cam,{scale:1.1,x:60,svgOrigin:org},{scale:1.1,x:-60,svgOrigin:org,duration:d,ease:"none"},t0);
 else if(p.cam==="panR")tl.fromTo(cam,{scale:1.1,x:-60,svgOrigin:org},{scale:1.1,x:60,svgOrigin:org,duration:d,ease:"none"},t0);
 else if(p.cam==="head")tl.fromTo(cam,{scale:1.1,svgOrigin:hx+" "+(hy+40)},{scale:1.9,svgOrigin:hx+" "+(hy+40),duration:d,ease:"power1.inOut"},t0);
 p.ks.forEach(a=>{const f=ACT[a[1]]||ACT.idle;f(tl,a[0],t0,d,a[2],a);});
 tl.fromTo(sel+" .mn > g",{y:0},{y:-6,duration:.5,ease:"sine.inOut",yoyo:true,repeat:Math.ceil(d/.5)},t0);
 tl.fromTo(sel+" .br",{scaleY:1,transformOrigin:"50% 100%"},{scaleY:1.04,duration:1.1,ease:"sine.inOut",yoyo:true,repeat:Math.ceil(d/1.1)},t0);
 tl.fromTo(sel+" .fl",{scaleY:1,transformOrigin:"50% 100%"},{scaleY:1.12,duration:.25,ease:"sine.inOut",yoyo:true,repeat:Math.ceil(d/.25)},t0);
 tl.fromTo(sel+" .stz",{opacity:.4},{opacity:1,duration:.9,stagger:.05,yoyo:true,repeat:Math.ceil(d/.9)},t0);
 tl.fromTo(sel+" .wh",{rotation:-3,transformOrigin:"50% 100%"},{rotation:3,duration:1.2,ease:"sine.inOut",yoyo:true,repeat:Math.ceil(d/1.2)},t0);
 tl.fromTo(sel+" .lf",{rotation:-1.5,transformOrigin:"50% 100%"},{rotation:1.5,duration:1.8,ease:"sine.inOut",yoyo:true,repeat:Math.ceil(d/1.8)},t0);
});
tl.to({},{duration:0.01},${total.toFixed(2)});
window.__timelines=window.__timelines||{};window.__timelines["main"]=tl;
</script></body></html>`;
fs.writeFileSync(`p_${NAME}/index.html`,page);
console.log(NAME,"shots",plan.length,"total",total.toFixed(1));
