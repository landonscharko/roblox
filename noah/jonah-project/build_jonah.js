const fs=require("fs");
const TM=JSON.parse(fs.readFileSync("jonah.json")),SENT=JSON.parse(fs.readFileSync("sentj.json"));
const LEAD=.35,TAIL=1.5,total=LEAD+TM.total+TAIL,NS=SENT.length;
const ST=i=>i===0?0:LEAD+TM.timings[i][0],EN=i=>i===NS-1?total:LEAD+TM.timings[i+1][0];
const GOL={col:"#7a5d33",helmet:1,armor:1,belt:1},DAV={col:"#b49a62",mood:"n"};
const SPEAR=`<path d="M0 -60 L0 200" fill="none" stroke="${K.ink}" stroke-width="13" stroke-linecap="round"/><path d="M0 -60 L0 200" fill="none" stroke="#a37f47" stroke-width="6" stroke-linecap="round"/><path d="M0 196 L-15 160 L0 252 L15 160Z" fill="#cfd2d6" ${st(5)}/>`;
const SHIELD=`<circle cx="0" cy="22" r="54" fill="#8a6a3a" ${st(7)}/><circle cx="0" cy="22" r="40" fill="none" stroke="${K.ink}" stroke-width="3"/><circle cx="0" cy="22" r="14" fill="#cfd2d6" ${st(4)}/>`;
const SLING=`<path d="M0 0 L0 92" fill="none" stroke="#5a3f24" stroke-width="5" stroke-linecap="round"/><circle id="§-stn" cx="0" cy="100" r="10" fill="#8d8d88" ${st(4)}/>`;
const sid0={n:0};let html="",plan=[],cuts=[],ev={cuts:[],spin:[],hit:null,fall:null,pass:[],stomp:[]};
const RN=n=>Math.round(n*10)/10;
function star(id,x,y,s){return `<g id="st${id}" opacity="0"><polygon points="${(()=>{let p=[];for(let i=0;i<16;i++){const r=i%2?34:92,a=i*Math.PI/8;p.push((x+r*s*Math.cos(a)).toFixed(0)+","+(y+r*s*Math.sin(a)).toFixed(0))}return p.join(" ")})()}" fill="#ffd23f" ${st(7)}/><circle cx="${x}" cy="${y}" r="${22*s}" fill="#fff"/></g>`}
function dust(id,x,y,n){let o=`<g id="du${id}" opacity="0">`;for(let i=0;i<n;i++)o+=`<circle cx="${x+(i-n/2)*34}" cy="${y-(i%2)*16}" r="${30+(i*7)%22}" fill="#cdbf9a" ${st(4)}/>`;return o+"</g>"}
function stones(x,y){let o="";for(let i=0;i<5;i++)o+=`<ellipse cx="${x+i*44}" cy="${y+(i%2)*8}" rx="${14+(i%3)*2}" ry="${9+(i%2)*2}" fill="#8d8d88" ${st(4)}/>`;return o}
function lines(x,y,n){let o="";for(let i=0;i<n;i++)o+=`<line class="sl" x1="${x}" y1="${y+i*22}" x2="${x+130+(i%3)*50}" y2="${y+i*22}" stroke="#fff" stroke-opacity=".75" stroke-width="5" stroke-linecap="round"/>`;return o}
// shot: [sent,f0,f1,{bg,tod,c:[chars],cx,cam,ex:(id)=>svg,fx:(id,t0,d,k)=>js}]
// char: {t:"G"|"D"|type,x,y,s,flip,o:{},p0:{},act,dx,kf:[[dt,{..},ease]],pose}
const SH=[];const add=(i,f0,f1,o)=>SH.push([i,f0,f1,o]);
const G=(x,o={})=>Object.assign({t:"G",x,y:930,s:1.8,flip:1,o:Object.assign({itemL:SPEAR,itemR:SHIELD},o.o||{}),p0:Object.assign({aL:20,eL:0,iL:205,aR:-6,eR:-6,iR:0},o.p0||{})},o);
const D=(x,o={})=>Object.assign({t:"D",x,y:900,s:.9,o:Object.assign({itemR:SLING},o.o||{}),p0:Object.assign({iR:0},o.p0||{})},o);

const FISH=(x,y,s,open,fl)=>`<g class="wh" transform="translate(${x},${y}) scale(${s*(fl?-1:1)},${s})"><path d="M-260 0 Q-250 -170 0 -190 Q250 -170 300 0 Q250 130 0 140 Q-250 130 -260 0Z" fill="#5d7a8a" stroke="${K.ink}" stroke-width="9"/><path d="M300 0 L430 -115 L405 0 L430 115Z" fill="#5d7a8a" stroke="${K.ink}" stroke-width="9" stroke-linejoin="round"/>${open?`<path d="M-262 -14 L-30 -105 L-30 100 L-262 26Z" fill="#3a1f1f" stroke="${K.ink}" stroke-width="8" stroke-linejoin="round"/><path d="M-230 -2 L-205 -30 L-180 -8 L-155 -40 L-130 -12" fill="#fff" stroke="${K.ink}" stroke-width="4"/>`:`<path d="M-262 0 Q-170 16 -60 6" fill="none" stroke="${K.ink}" stroke-width="8"/>`}<circle cx="-130" cy="-70" r="24" fill="#fff" stroke="${K.ink}" stroke-width="6"/><circle cx="-124" cy="-68" r="10" fill="${K.ink}"/></g>`;
const SHIPV=(x,y,s)=>`<g class="wh" transform="translate(${x},${y}) scale(${s})"><path d="M-200 0 L200 0 L150 80 L-150 80Z" fill="#7a5d33" stroke="${K.ink}" stroke-width="8" stroke-linejoin="round"/><path d="M0 0 L0 -300" stroke="${K.ink}" stroke-width="12"/><path d="M10 -280 L160 -60 L10 -60Z" fill="#e8e0c8" stroke="${K.ink}" stroke-width="7" stroke-linejoin="round"/></g>`;
const RAIN=(cx)=>{let o="";for(let i=0;i<46;i++)o+=`<line class="rn" x1="${cx-330+i*14.5}" y1="${(i*97)%900}" x2="${cx-346+i*14.5}" y2="${(i*97)%900+46}" stroke="#d6dee6" stroke-opacity=".7" stroke-width="4" stroke-linecap="round"/>`;return o};
const RIBS=()=>{let o="";for(let i=0;i<7;i++){const x=300+i*190;o+=`<path d="M${x} 60 Q${x+60} 480 ${x-20} 880" fill="none" stroke="#d8c9a8" stroke-opacity=".5" stroke-width="22" stroke-linecap="round"/>`}return o};
const SPL=(id,x,y)=>`<g id="du${id}" opacity="0">${[0,1,2,3,4].map(i=>`<circle cx="${x+(i-2)*30}" cy="${y-(i%2)*30}" r="${22+(i*5)%16}" fill="#9fc3d6" ${st(4)}/>`).join("")}</g>`;
const rain=(id,t0,d)=>`tl.fromTo("#sh${id} .rn",{y:-40},{y:70,duration:.16,repeat:${Math.ceil(d/.16)},ease:"none"},${RN(t0)});`;
const P_=(x,o={})=>Object.assign({t:"P",x,y:900,s:1,act:"idle",o:{}},o);
// --- story
add(0,0,1,{bg:"sea",tod:"dusk",cx:900,cam:{z0:1.1,z1:1.4,ox:900,oy:700},c:[],ex:()=>FISH(900,700,1.5,1)});
add(1,0,.5,{bg:"balcony",tod:"dawn",cx:900,cam:{z0:1.2,z1:1.4,ox:900,oy:600},c:[P_(900,{act:"lookup",s:1.15})],rays:1});
add(1,.5,1,{bg:"plain",tod:"dawn",cx:1000,cam:{z0:1.1,z1:1.2,ox:1000,oy:600},c:[P_(700,{act:"walk",dx:500,o:{mood:"sad"}})]});
add(2,0,.5,{bg:"harbor",tod:"day",cx:960,cam:{z0:1.1,z1:1.25,ox:960,oy:620},c:[P_(700,{act:"walk",dx:420})],ex:()=>SHIPV(1250,760,.7)});
add(2,.5,1,{bg:"sea",tod:"day",cx:960,cam:{z0:1.3,z1:1.0,ox:960,oy:640},c:[],ex:()=>SHIPV(960,760,1.0)});
add(3,0,.55,{bg:"sea",tod:"night",cx:960,cam:{z0:1.15,z1:1.3,ox:960,oy:600},c:[],ex:(id)=>SHIPV(960,740,1.2)+RAIN(960),fx:(id,t0,d)=>rain(id,t0,d)+`ev.th=${RN(t0+.5)};tl.fromTo("#flash",{opacity:.95},{opacity:0,duration:.35,ease:"none",immediateRender:false},${RN(t0+.5)});`});
add(3,.55,1,{bg:"harbor",tod:"night",cx:960,cam:{z0:1.2,z1:1.4,ox:960,oy:520},c:[{t:"A",x:760,y:900,s:1,act:"raise",o:{mood:"wow"}},{t:"B",x:1160,y:900,s:1,flip:1,act:"raise",o:{mood:"wow"}}],ex:(id)=>RAIN(960),fx:(id,t0,d)=>rain(id,t0,d)});
add(4,0,.55,{bg:"harbor",tod:"night",cx:960,cam:{z0:1.15,z1:1.3,ox:960,oy:560},c:[{t:"A",x:620,y:900,s:1,act:"sway",o:{mood:"wow"}},P_(960,{act:"point",s:1.1,o:{mood:"sad"}}),{t:"B",x:1320,y:900,s:1,flip:1,act:"sway",o:{mood:"wow"}}],ex:(id)=>RAIN(960),fx:(id,t0,d)=>rain(id,t0,d)});
add(4,.55,1,{bg:"harbor",tod:"night",cx:960,cam:{z0:1.5,z1:1.8,ox:960,oy:520},c:[P_(960,{act:"point",s:1.15,o:{mood:"sad"}})],ex:(id)=>RAIN(960),fx:(id,t0,d)=>rain(id,t0,d)});
add(5,0,.6,{bg:"harbor",tod:"night",cx:1000,cam:{z0:1.1,z1:1.2,ox:1000,oy:620},c:[{t:"A",x:760,y:900,s:1,act:"raise",o:{mood:"wow"}},P_(1000,{act:"fall",dir:85,o:{mood:"sad"}})],ex:(id)=>RAIN(1000)+SPL(id,1320,820),fx:(id,t0,d)=>rain(id,t0,d)+`ev.splash=${RN(t0+d*.5)};tl.fromTo("#du${id}",{opacity:.95,scale:.4,svgOrigin:"1320 820"},{opacity:0,scale:1.9,duration:.8,ease:"power2.out",immediateRender:false},${RN(t0+d*.5)});`});
add(5,.6,1,{bg:"sea",tod:"dawn",cx:960,cam:{z0:1.3,z1:1.0,ox:960,oy:640},c:[],ex:()=>SHIPV(960,760,1.0),rays:1});
add(6,0,.5,{bg:"sea",tod:"day",cx:960,cam:{z0:1.1,z1:1.35,ox:960,oy:720},c:[P_(640,{act:"raise",s:.4,y:830,o:{mood:"wow"}})],ex:()=>FISH(1150,800,1.1,1,1)});
add(6,.5,1,{bg:"sea",tod:"day",cx:960,cam:{z0:1.2,z1:1.7,ox:960,oy:760},c:[],ex:(id)=>FISH(960,780,1.4,0)+SPL(id,700,800),fx:(id,t0,d)=>`ev.gulp=${RN(t0)};tl.fromTo("#flash",{opacity:.8},{opacity:0,duration:.3,ease:"none",immediateRender:false},${RN(t0)});`});
add(7,0,.5,{bg:"vault",tod:"int",cx:960,cam:{z0:1.1,z1:1.3,ox:960,oy:640},c:[P_(960,{act:"bow",s:1.1,pose:"sit",o:{sit:1,pose:"sit"}})],ex:()=>RIBS()});
add(7,.5,1,{bg:"vault",tod:"int",cx:960,cam:{z0:1.6,z1:1.9,ox:960,oy:520},c:[P_(960,{act:"idle",s:1.1,o:{mood:"sad"}})],ex:()=>RIBS()});
add(8,0,.55,{bg:"vault",tod:"int",cx:960,cam:{z0:1.5,z1:1.8,ox:960,oy:520},c:[P_(960,{act:"raise",s:1.1,o:{mood:"smile"}})],ex:()=>RIBS()+`<circle cx="960" cy="560" r="260" fill="#fff6cc" opacity=".25"/>`});
add(8,.55,1,{bg:"vault",tod:"int",cx:960,cam:{z0:1.15,z1:1.0,ox:960,oy:620},c:[P_(960,{act:"spread",s:1.1,o:{mood:"smile"}})],ex:()=>RIBS()+`<circle cx="960" cy="560" r="300" fill="#fff6cc" opacity=".3"/>`});
add(9,0,.5,{bg:"plain",tod:"dawn",cx:900,cam:{z0:1.1,z1:1.25,ox:900,oy:700},c:[P_(1080,{act:"lie",dir:85,o:{mood:"wow"}})],ex:(id)=>FISH(640,820,1.0,1,1)+SPL(id,1000,925),fx:(id,t0,d)=>`ev.splash=${RN(t0+.3)};tl.fromTo("#du${id}",{opacity:.9,scale:.4,svgOrigin:"1000 925"},{opacity:0,scale:1.7,duration:.9,ease:"power2.out",immediateRender:false},${RN(t0+.3)});`});
add(9,.5,1,{bg:"plain",tod:"dawn",cx:960,cam:{z0:1.3,z1:1.1,ox:960,oy:640},c:[P_(960,{act:"raise",s:1.1,o:{mood:"wow"}})]});
add(10,0,.5,{bg:"city",tod:"day",cx:900,cam:{z0:1.1,z1:1.25,ox:900,oy:640},c:[P_(800,{act:"point",s:1.1})],crowds:[SOLD(1050,1500,3)]});
add(10,.5,1,{bg:"city",tod:"day",cx:960,cam:{z0:1.4,z1:1.7,ox:960,oy:520},c:[P_(960,{act:"spread",s:1.15})]});
add(11,0,.5,{bg:"city",tod:"dawn",cx:960,cam:{z0:1.1,z1:1.3,ox:960,oy:640},c:[{t:"A",x:700,y:900,s:1,act:"bow",o:{mood:"sad"}},{t:"B",x:960,y:900,s:1,act:"bow",o:{mood:"sad"}},{t:"C",x:1220,y:900,s:1,flip:1,act:"bow",o:{mood:"sad"}}],rays:1});
add(11,.5,1,{bg:"city",tod:"dawn",cx:960,cam:{z0:1.3,z1:1.0,ox:960,oy:640},c:[],crowds:[SOLD(560,940,5),SOLD(980,1360,6)],rays:1});
add(12,0,.5,{bg:"terrace",tod:"dawn",cx:960,cam:{z0:1.1,z1:1.3,ox:960,oy:640},c:[P_(960,{act:"idle",s:1.1,o:{mood:"smile"}})],crowds:[SOLD(520,800,7),SOLD(1120,1400,8)]});
add(12,.5,1,{bg:"bloom",tod:"dawn",cx:960,cam:{z0:1.5,z1:1.8,ox:960,oy:520},c:[P_(960,{act:"spread",s:1.1,o:{mood:"smile"}})],rays:1});
add(13,0,1,{bg:"cliff",tod:"dawn",cx:960,cam:{z0:1.5,z1:1.05,ox:960,oy:700},c:[P_(960,{act:"lookup",s:1.1,o:{mood:"smile"}})],rays:1});
// ---- build
let sid=0;
SH.forEach(([i,f0,f1,o])=>{
  const id=++sid,s0=ST(i),dd=EN(i)-s0,t0=s0+dd*f0,d=dd*(f1-f0);
  let inner=BG[o.bg](id,o.tod||"day");
  if(o.rays)inner+=rays(960,0,5,900,.2);
  (o.crowds||[]).forEach((c,j)=>inner+=crowd(`c${id}${j}`,c[1],c[2],c[3],c[4],c[5],c[6]));
  if(o.ex)inner+=o.ex(id);
  const ks=[];
  (o.c||[]).forEach((c,j)=>{const kk=`m${id}x${j}`;const base=c.t==="G"?GOL:c.t==="D"?DAV:TY[c.t];const oo=Object.assign({},base,c.o||{});oo.x=c.x;oo.y=c.y||900;oo.s=c.s||1;oo.flip=c.flip;if(c.s===.01)return;inner+=man(kk,oo);ks.push({k:kk,c})});
  const dd2=DEFS.join("");DEFS=[];
  html+=`<div id="sh${id}" class="shot clip" data-start="${t0.toFixed(2)}" data-duration="${d.toFixed(2)}" data-track-index="1"><svg viewBox="${(o.cx-304).toFixed(0)} 0 608 1080" width="1080" height="1920" xmlns="http://www.w3.org/2000/svg"><defs>${dd2}</defs><g id="cam${id}">${inner}</g></svg></div>\n`;
  plan.push({id,t0,d,cam:o.cam,fx:o.fx?o.fx(id,t0,d):"",ks:ks.map(a=>({k:a.k,act:a.c.act||"idle",dx:a.c.dx||300,x:a.c.x,y:a.c.y||900,dir:a.c.dir||(a.c.flip?85:-85),p0:a.c.p0||{},kf:a.c.kf||null}))});
  if(t0>.1)cuts.push(+t0.toFixed(2));
});
// captions
const words=[];SENT.forEach((txt,i)=>{const ws=txt.replace(/\s+/g," ").split(" ");const ln=ws.map(w=>w.length+2),sum=ln.reduce((a,b)=>a+b,0);const ns=LEAD+TM.timings[i][0],nd=TM.timings[i][1]-.04;let acc=0;ws.forEach((w,j)=>{words.push({w,t:ns+nd*acc/sum,e:ns+nd*(acc+ln[j])/sum});acc+=ln[j]})});
let capHtml="",capJs="",wid=0;
for(let i=0;i<words.length;){let j=i,cnt=0;while(j<words.length&&cnt<3){cnt++;j++;if(/[.!?,]$/.test(words[j-1].w))break}
 const ch=words.slice(i,j),cs=ch[0].t,ce=(j<words.length?words[j].t:ch[ch.length-1].e+.4),cid="cp"+i;
 capHtml+=`<div id="${cid}" class="cap clip" data-start="${cs.toFixed(2)}" data-duration="${Math.max(.3,ce-cs).toFixed(2)}" data-track-index="5">${ch.map((c,k)=>`<span id="w${wid+k}">${c.w.toUpperCase()}</span>`).join(" ")}</div>\n`;
 capJs+=`tl.fromTo("#${cid}",{scale:.82,opacity:0},{scale:1,opacity:1,duration:.09,ease:"back.out(2.5)"},${cs.toFixed(2)});\n`;
 ch.forEach((c,k)=>{capJs+=`tl.set("#w${wid+k}",{color:"#ffd23f",scale:1.14},${c.t.toFixed(2)});\n`});wid+=ch.length;i=j}
const lib=fs.readFileSync("lib.js","utf8")+"\n"+fs.readFileSync("lib2.js","utf8");
const flash=cuts.map(t=>`tl.fromTo("#flash",{opacity:.3},{opacity:0,duration:.12,ease:"none",immediateRender:false},${t});`).join("\n");
const css=fs.readFileSync("v2_david/index.html","utf8").match(/<style>([\s\S]*?)<\/style>/)[1];
const page=`<!DOCTYPE html><html><head><meta charset="utf-8"><script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script><style>${css}</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${total.toFixed(2)}" data-width="1080" data-height="1920">
${html}
<div id="grade"></div><div id="grain"></div><div id="scan"></div><div id="vig"></div><div id="flash"></div>
<div id="hook" class="clip" data-start="0" data-duration="2.6" data-track-index="6">HE RAN<br>FROM GOD</div>
${capHtml}
<audio id="narr" src="assets/narr.mp3" data-start="${LEAD}" data-duration="${TM.total.toFixed(2)}" data-track-index="2" data-volume="1"></audio>
<audio id="music" src="assets/music.mp3" data-start="0" data-duration="${total.toFixed(2)}" data-track-index="3" data-volume="0.10"></audio>
<audio id="sfx" src="assets/sfx.mp3" data-start="0" data-duration="${total.toFixed(2)}" data-track-index="4" data-volume="0.55"></audio>
</div>
<script>
${lib}
RIGIDS.length=0;RIGIDS.push(...${JSON.stringify(RIGIDS)});
const ev={spin:[],stomp:[],hit:null,fall:null};
initRigs();
const PLAN=${JSON.stringify(plan.map(p=>({id:p.id,t0:p.t0,d:p.d,cam:p.cam,ks:p.ks})))};
const tl=gsap.timeline({paused:true});
PLAN.forEach(p=>{const c=p.cam,o=c.ox+" "+c.oy;
 tl.fromTo("#cam"+p.id,{scale:c.z0,svgOrigin:o},{scale:c.z1,svgOrigin:o,duration:p.d,ease:"power1.inOut",immediateRender:false},p.t0);
 p.ks.forEach(a=>{const k=a.k;if(Object.keys(a.p0).length)startPose(k,a.p0);
  const f=ACT[a.act]||ACT.idle;f(tl,k,p.t0,p.d,a.dx,[0,0,0,a.x,a.y,0,0,a.dir]);
  if(a.kf)kf(tl,k,p.t0+.05,a.kf);});
});
${plan.map(p=>p.fx).join("\n")}
${flash}
tl.fromTo("#hook",{scale:.3,rotation:-6,opacity:0},{scale:1,rotation:-2,opacity:1,duration:.28,ease:"back.out(3)"},0.05);
tl.to("#hook",{scale:1.04,duration:.5,yoyo:true,repeat:3,ease:"sine.inOut"},.4);
${capJs}
tl.to({},{duration:0.01},${total.toFixed(2)});
window.__timelines=window.__timelines||{};window.__timelines["main"]=tl;
window.__ev=ev;
</script></body></html>`;
fs.writeFileSync("../jonah/index.html",page);
fs.writeFileSync("../jonah/events.json",JSON.stringify({cuts,total,plan:plan.map(p=>({id:p.id,t0:p.t0,d:p.d,fx:p.fx}))}));
console.log("shots",sid,"total",total.toFixed(1));
