const fs=require("fs");
const NAME=process.env.STORY;
const TM=JSON.parse(fs.readFileSync(NAME+"2.json"));
const LEAD=.35,TAIL=1.3,total=LEAD+TM.total+TAIL;
const items=STORIES[NAME];
let sid=0,html="",plan=[],cuts=[],hits=[];
const NEXT=["punch","pull","push","panR","punch"];
function mk(spec,t0,d,cam,sub){
  const [bg,tod,chars0,_c,opt]=spec;const o2=opt||{};const id=++sid;
  let inner=BG[bg](id,tod);
  if(o2.prop)inner+=PROP[o2.prop]();
  if(o2.rays)inner+=rays(960,0,5,900,.2);
  (o2.crowds||[]).forEach(c=>inner+=crowd(`c${id}${c[6]}`,c[1],c[2],c[3],c[4],c[5],c[6]));
  (o2.extras||[]).forEach(f=>inner+=f());
  const ks=[];let sx=0,n=0;
  chars0.forEach((c,j)=>{let act=c[2];if(sub>0&&act==="fall")act="lie";
    const o=Object.assign({},TY[c[0]],c[3]||{});o.x=c[1];const kk=`m${id}x${j}`;inner+=man(kk,o);
    ks.push([kk,act,o.dx||300,c[1],o.y||900,o.s||1,0,o.dir||(o.flip?85:-85)]);
    sx+=c[1]+(act==="walk"?(o.dx||300)/2:0);n++;});
  (o2.crowds||[]).forEach(c=>{sx+=(c[1]+c[2])/2;n++});
  (o2.extras&&!n)&&(sx+=960,n++);
  let cx=n?sx/n:960;if(o2.prop)cx=960;cx=Math.max(330,Math.min(1590,cx));
  const vb=`${(cx-304).toFixed(0)} 0 608 1080`;
  const dd=DEFS.join("");DEFS=[];
  html+=`<div id="sh${id}" class="shot clip" data-start="${t0.toFixed(2)}" data-duration="${d.toFixed(2)}" data-track-index="1"><svg viewBox="${vb}" width="1080" height="1920" xmlns="http://www.w3.org/2000/svg"><defs>${dd}</defs><g id="cam${id}">${inner}</g></svg></div>\n`;
  plan.push({id,t0,d,cam,cx,ks});
  if(t0>0.1)cuts.push(+t0.toFixed(2));
  if(chars0.some(c=>c[2]==="fall")&&sub===0)hits.push(+(t0+d*.45+.7).toFixed(2));
}
const words=[];
items.forEach((it,i)=>{
  const [txt,spec]=it;
  const st=i===0?0:LEAD+TM.timings[i][0];
  const e=i===items.length-1?total:LEAD+TM.timings[i+1][0];
  const d=e-st;
  const hasWalk=spec[2].some(c=>c[2]==="walk");
  const pieces=Math.max(1,Math.round(d/(hasWalk?4.2:2.5)));
  const pd=d/pieces;
  for(let p=0;p<pieces;p++){
    const cam=p===0?spec[3]:NEXT[(p-1+i)%NEXT.length];
    mk(spec,st+p*pd,pd,cam,p);
  }
  // caption words
  const ws=txt.replace(/\s+/g," ").split(" ");const ln=ws.map(w=>w.length+2),sum=ln.reduce((a,b)=>a+b,0);
  const ns=LEAD+TM.timings[i][0],nd=TM.timings[i][1]-.04;let acc=0;
  ws.forEach((w,j)=>{words.push({w,t:ns+nd*acc/sum,e:ns+nd*(acc+ln[j])/sum});acc+=ln[j]});
});
// caption chunks of up to 3 words (break at sentence-ish punctuation)
let capHtml="",capJs="",wid=0;
for(let i=0;i<words.length;){
  let j=i,cnt=0;while(j<words.length&&cnt<3){cnt++;j++;if(/[.!?,]$/.test(words[j-1].w))break;}
  const ch=words.slice(i,j);const cs=ch[0].t,ce=(j<words.length?words[j].t:ch[ch.length-1].e+.4)-.0;
  const cid="cp"+i;
  capHtml+=`<div id="${cid}" class="cap clip" data-start="${cs.toFixed(2)}" data-duration="${Math.max(.3,ce-cs).toFixed(2)}" data-track-index="5">${ch.map((c,k)=>`<span id="w${wid+k}">${c.w.toUpperCase()}</span>`).join(" ")}</div>\n`;
  capJs+=`tl.fromTo("#${cid}",{scale:.82,opacity:0},{scale:1,opacity:1,duration:.09,ease:"back.out(2.5)"},${cs.toFixed(2)});\n`;
  ch.forEach((c,k)=>{capJs+=`tl.set("#w${wid+k}",{color:"#ffd23f",scale:1.14},${c.t.toFixed(2)});\n`});
  wid+=ch.length;i=j;
}
const lib=fs.readFileSync("lib.js","utf8");
const flash=cuts.map(t=>`tl.fromTo("#flash",{opacity:.34},{opacity:0,duration:.13,ease:"none",immediateRender:false},${t});`).join("\n");
const page=`<!DOCTYPE html><html><head><meta charset="utf-8"><script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script><style>
html,body{margin:0;padding:0;background:#222}
#root{position:relative;width:1080px;height:1920px;overflow:hidden;background:#222}
.shot{position:absolute;left:0;top:0;width:1080px;height:1920px}
.shot svg{display:block}
#grain{position:absolute;inset:0;background:url(assets/grain.png);mix-blend-mode:multiply;opacity:.16;pointer-events:none}
#scan{position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.08) 0,rgba(0,0,0,.08) 1px,rgba(0,0,0,0) 1px,rgba(0,0,0,0) 3px);pointer-events:none}
#vig{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 48%,rgba(0,0,0,0) 52%,rgba(0,0,0,.5) 100%);pointer-events:none}
#grade{position:absolute;inset:0;background:rgba(120,100,70,.10);mix-blend-mode:multiply;pointer-events:none}
#flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
.cap{position:absolute;left:40px;width:1000px;top:1190px;text-align:center;font-family:'Oswald',sans-serif;font-weight:700;font-size:104px;line-height:1.08;color:#fff;-webkit-text-stroke:14px #000;paint-order:stroke fill;letter-spacing:2px}
.cap span{display:inline-block;color:#fff;margin:0 .17em}
#hook{position:absolute;left:30px;width:1020px;top:200px;text-align:center;font-family:'Oswald',sans-serif;font-weight:700;font-size:128px;line-height:1.02;color:#fff;background:#c0392b;padding:26px 20px;border:12px solid #000;transform-origin:50% 50%;box-sizing:border-box}
</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${total.toFixed(2)}" data-width="1080" data-height="1920">
${html}
<div id="grade"></div><div id="grain"></div><div id="scan"></div><div id="vig"></div><div id="flash"></div>
<div id="hook" class="clip" data-start="0" data-duration="2.6" data-track-index="6">${HOOKS[NAME]}</div>
${capHtml}
<audio id="narr" src="assets/narr.mp3" data-start="${LEAD}" data-duration="${TM.total.toFixed(2)}" data-track-index="2" data-volume="1"></audio>
<audio id="music" src="assets/music.mp3" data-start="0" data-duration="${total.toFixed(2)}" data-track-index="3" data-volume="0.13"></audio>
<audio id="sfx" src="assets/sfx.mp3" data-start="0" data-duration="${total.toFixed(2)}" data-track-index="4" data-volume="0.5"></audio>
</div>
<script>
${lib}
ACT.fall=(st,k,t0,d,dx,a)=>{idle(st,k,t0,d*.45);st.to("#"+k+"-w",{rotation:a[7],svgOrigin:a[3]+" "+a[4],duration:.7,ease:"power3.in"},t0+d*.45);const id=k.match(/m(\\d+)x/)[1];st.fromTo("#sh"+id,{x:0},{x:16,duration:.045,repeat:9,yoyo:true,ease:"none"},t0+d*.45+.7)};
ACT.lie=(st,k,t0,d,dx,a)=>{st.set("#"+k+"-w",{rotation:a[7],svgOrigin:a[3]+" "+a[4]},t0);blinkAll(st,k,t0,d)};
const PLAN=${JSON.stringify(plan)};
const tl=gsap.timeline({paused:true});
PLAN.forEach(p=>{
 const sel="#sh"+p.id,cam="#cam"+p.id,t0=p.t0,d=p.d,cx=p.cx,org=cx+" 600";
 const first=p.ks[0];const hx=first?first[3]:cx,hy=first?first[4]-322*first[5]:480;
 const ho=hx+" "+(hy+30);
 if(p.cam==="push")tl.fromTo(cam,{scale:1.05,svgOrigin:org},{scale:1.22,svgOrigin:org,duration:d,ease:"none"},t0);
 else if(p.cam==="pull")tl.fromTo(cam,{scale:1.26,svgOrigin:org},{scale:1.02,svgOrigin:org,duration:d,ease:"power1.out"},t0);
 else if(p.cam==="panL")tl.fromTo(cam,{scale:1.14,x:70,svgOrigin:org},{scale:1.14,x:-70,svgOrigin:org,duration:d,ease:"none"},t0);
 else if(p.cam==="panR")tl.fromTo(cam,{scale:1.14,x:-70,svgOrigin:org},{scale:1.14,x:70,svgOrigin:org,duration:d,ease:"none"},t0);
 else if(p.cam==="punch"||p.cam==="head")tl.fromTo(cam,{scale:first?1.35:1.1,svgOrigin:first?ho:org},{scale:first?1.6:1.3,svgOrigin:first?ho:org,duration:d,ease:"power1.out"},t0);
 p.ks.forEach(a=>{const f=ACT[a[1]]||ACT.idle;f(tl,a[0],t0,d,a[2],a);});
 tl.fromTo(sel+" .mn > g",{y:0},{y:-8,duration:.4,ease:"sine.inOut",yoyo:true,repeat:Math.ceil(d/.4)},t0);
 tl.fromTo(sel+" .br",{scaleY:1,transformOrigin:"50% 100%"},{scaleY:1.04,duration:1,ease:"sine.inOut",yoyo:true,repeat:Math.ceil(d/1)},t0);
 tl.fromTo(sel+" .fl",{scaleY:1,transformOrigin:"50% 100%"},{scaleY:1.12,duration:.25,ease:"sine.inOut",yoyo:true,repeat:Math.ceil(d/.25)},t0);
 tl.fromTo(sel+" .stz",{opacity:.4},{opacity:1,duration:.9,stagger:.05,yoyo:true,repeat:Math.ceil(d/.9)},t0);
 tl.fromTo(sel+" .wh",{rotation:-3,transformOrigin:"50% 100%"},{rotation:3,duration:1.2,ease:"sine.inOut",yoyo:true,repeat:Math.ceil(d/1.2)},t0);
 tl.fromTo(sel+" .lf",{rotation:-1.5,transformOrigin:"50% 100%"},{rotation:1.5,duration:1.8,ease:"sine.inOut",yoyo:true,repeat:Math.ceil(d/1.8)},t0);
});
${flash}
tl.fromTo("#hook",{scale:.3,rotation:-6,opacity:0},{scale:1,rotation:-2,opacity:1,duration:.28,ease:"back.out(3)"},0.05);
tl.to("#hook",{scale:1.04,duration:.5,yoyo:true,repeat:3,ease:"sine.inOut"},.4);
${capJs}
tl.to({},{duration:0.01},${total.toFixed(2)});
window.__timelines=window.__timelines||{};window.__timelines["main"]=tl;
</script></body></html>`;
fs.mkdirSync("v2_"+NAME+"/assets",{recursive:true});
fs.writeFileSync(`v2_${NAME}/index.html`,page);
fs.writeFileSync(`v2_${NAME}/cuts.json`,JSON.stringify({cuts,hits,total}));
console.log(NAME,"shots",plan.length,"caps",wid,"cuts",cuts.length,"total",total.toFixed(1));
