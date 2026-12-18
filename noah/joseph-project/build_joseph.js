const fs=require("fs");
const TM=JSON.parse(fs.readFileSync("joseph.json")),SENT=JSON.parse(fs.readFileSync("sentjs.json"));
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

const JO={t:"X",col:"#c05a3a",col2:"#e8b840",sash:1},JE={col:"#e8dcc0",col2:"#e8b840",sash:1};
Object.assign(TY,{X:JO,Y:JE,M:{col:"#8a6a3a",robe:1},F:{col:K.brick,col2:K.gold,sash:1}});
const CROWN=(x,y)=>()=>`<path d="M${x-40} ${y} L${x-40} ${y-46} L${x-20} ${y-22} L${x} ${y-56} L${x+20} ${y-22} L${x+40} ${y-46} L${x+40} ${y}Z" fill="#e8b840" ${st(6)}/>`;
const PIT=()=>`<rect x="0" y="720" width="1920" height="360" fill="#3b2f22"/><rect x="0" y="716" width="1920" height="10" fill="#6b5a40" ${st(4)}/>`;
const COAT=`<path d="M-26 0 L26 0 L40 90 L-40 90Z" fill="#c05a3a" ${st(5)}/><path d="M-12 8 L-8 80 M2 6 L4 84 M14 8 L18 78" stroke="#e8b840" stroke-width="5" fill="none"/><circle cx="8" cy="60" r="10" fill="#8b1a1a"/>`;
const STARS=()=>`<circle cx="760" cy="300" r="70" fill="#f3e3b6" ${st(5)}/><circle cx="1000" cy="260" r="46" fill="#e8e2cc" ${st(5)}/>${[0,1,2,3,4,5,6,7,8,9,10].map(i=>`<polygon class="stz" points="0,-16 5,-5 16,-4 8,4 10,16 0,10 -10,16 -8,4 -16,-4 -5,-5" transform="translate(${620+i*66},${430+(i%3)*30})" fill="#ffd23f" ${st(3)}/>`).join("")}`;
const W=(x,y,o={})=>Object.assign({t:"X",x,y:900,s:1,act:"idle",o:{}},o,{x});
const B_=(t,x,o={})=>Object.assign({t,x,y:900,s:1,act:"idle",o:{}},o);
// --- story
add(0,0,.5,{bg:"track",tod:"dusk",cx:1100,cam:{z0:1.15,z1:1.3,ox:1100,oy:600},c:[B_("X",900,{act:"walk",dx:300,s:1.05,o:{mood:"sad"}})],ex:()=>donkey(1400,880,.9,1)});
add(0,.5,1,{bg:"hall",tod:"int",cx:960,cam:{z0:1.5,z1:1.8,ox:960,oy:520},c:[B_("Y",960,{act:"spread",s:1.1,o:{mood:"smile"}})]});
add(1,0,.5,{bg:"field",tod:"dawn",cx:900,cam:{z0:1.15,z1:1.3,ox:900,oy:620},c:[B_("T",1180,{act:"idle",flip:1,s:1.0,o:{mood:"smile"}}),B_("X",780,{act:"raise",s:.9,o:{mood:"smile"}})]});
add(1,.5,1,{bg:"field",tod:"dawn",cx:960,cam:{z0:1.6,z1:1.9,ox:960,oy:600},c:[B_("X",960,{act:"spread",s:1.15,o:{mood:"smile"}})]});
add(2,0,.5,{bg:"field",tod:"day",cx:960,cam:{z0:1.1,z1:1.3,ox:960,oy:620},c:[B_("A",640,{act:"sway",o:{mood:"sad"}}),B_("B",960,{act:"sway",o:{mood:"sad"}}),B_("C",1280,{act:"sway",flip:1,o:{mood:"sad"}})]});
add(2,.5,1,{bg:"tree",tod:"day",cx:900,cam:{z0:1.3,z1:1.6,ox:900,oy:520},c:[B_("D",1160,{act:"point",flip:1,s:1.1,o:{mood:"sad"}}),B_("X",760,{act:"spread",s:.9,o:{mood:"smile"}})]});
add(3,0,1,{bg:"stars",tod:"night",cx:900,cam:{z0:1.1,z1:1.35,ox:900,oy:500},c:[B_("X",900,{act:"raise",s:1.0,y:900,o:{mood:"smile"}})],ex:()=>STARS()});
add(4,0,.5,{bg:"field",tod:"day",cx:960,cam:{z0:1.15,z1:1.3,ox:960,oy:620},c:[B_("A",700,{act:"point",o:{mood:"sad"}}),B_("B",1000,{act:"think",o:{mood:"sad"}}),B_("X",1450,{act:"walk",dx:-250,flip:1,s:.8,o:{mood:"smile"}})]});
add(4,.5,1,{bg:"field",tod:"day",cx:900,cam:{z0:1.6,z1:1.9,ox:900,oy:520},c:[B_("A",900,{act:"point",s:1.15,o:{mood:"sad"}})]});
add(5,0,.5,{bg:"plain",tod:"day",cx:960,cam:{z0:1.0,z1:1.1,ox:960,oy:760},c:[B_("A",700,{act:"point",s:.75,y:700,o:{mood:"sad"}}),B_("B",1000,{act:"idle",s:.75,y:700,o:{mood:"sad"}}),B_("X",820,{act:"raise",s:.7,y:1020,o:{mood:"wow"}})],ex:()=>PIT()});
add(5,.5,1,{bg:"track",tod:"day",cx:960,cam:{z0:1.1,z1:1.25,ox:960,oy:620},c:[B_("X",640,{act:"walk",dx:520,o:{mood:"sad"}}),B_("M",980,{act:"walk",dx:520,flip:0})],ex:()=>donkey(1350,880,.9,0)});
add(6,0,.55,{bg:"balcony",tod:"dusk",cx:960,cam:{z0:1.3,z1:1.55,ox:960,oy:540},c:[B_("T",960,{act:"bow",s:1.1,o:{mood:"sad",itemR:COAT}})]});
add(6,.55,1,{bg:"hall",tod:"int",cx:960,cam:{z0:1.1,z1:1.3,ox:960,oy:600},c:[B_("T",960,{act:"lookup",s:1.1,o:{mood:"sad"}})]});
add(7,0,.5,{bg:"courtroom",tod:"int",cx:960,cam:{z0:1.1,z1:1.3,ox:960,oy:600},c:[B_("Y",760,{act:"raise",s:1.0,o:{mood:"sad"}}),B_("F",1200,{act:"point",flip:1,s:1.1})]});
add(7,.5,1,{bg:"vault",tod:"int",cx:960,cam:{z0:1.3,z1:1.6,ox:960,oy:620},c:[B_("Y",960,{act:"idle",s:1.0,pose:"sit",o:{sit:1,pose:"sit",mood:"sad"}})]});
add(8,0,.5,{bg:"vault",tod:"int",cx:960,cam:{z0:1.1,z1:1.3,ox:960,oy:620},c:[B_("Y",760,{act:"point",s:1.0}),B_("B",1200,{act:"idle",flip:1,s:1.0,o:{mood:"smile"}})]});
add(8,.5,1,{bg:"hall",tod:"int",cx:960,cam:{z0:1.2,z1:1.5,ox:960,oy:560},c:[B_("Y",780,{act:"spread",s:1.0,o:{mood:"smile"}}),B_("F",1200,{act:"idle",flip:1,s:1.1})],ex:()=>CROWN(1200,566)()});
add(9,0,.4,{bg:"field",tod:"day",cx:960,cam:{z0:1.1,z1:1.3,ox:960,oy:620},c:[B_("Y",960,{act:"point",s:1.1,o:{mood:"smile"}})]});
add(9,.4,.75,{bg:"desert",tod:"dusk",cx:960,cam:{z0:1.2,z1:1.0,ox:960,oy:640},c:[B_("D",960,{act:"idle",s:1.0,o:{mood:"sad"}})]});
add(9,.75,1,{bg:"hall",tod:"int",cx:960,cam:{z0:1.5,z1:1.8,ox:960,oy:520},c:[B_("Y",960,{act:"raise",s:1.1,o:{mood:"smile"}})],rays:1});
add(10,0,.5,{bg:"vault",tod:"int",cx:960,cam:{z0:1.2,z1:1.4,ox:960,oy:640},c:[B_("Y",960,{act:"spread",s:1.1,o:{mood:"smile"}})],ex:()=>`<g transform="translate(560,860)">${[0,1,2,3].map(i=>`<ellipse cx="${i*130}" cy="${(i%2)*-10}" rx="46" ry="56" fill="#a37f47" ${st(5)}/>`).join("")}</g>`});
add(10,.5,1,{bg:"city",tod:"day",cx:960,cam:{z0:1.1,z1:1.0,ox:960,oy:640},c:[],crowds:[SOLD(520,940,4),SOLD(980,1400,5)]});
add(11,0,.55,{bg:"hall",tod:"int",cx:960,cam:{z0:1.1,z1:1.3,ox:960,oy:620},c:[B_("A",640,{act:"bow",o:{mood:"sad"}}),B_("B",880,{act:"bow",o:{mood:"sad"}}),B_("Y",1320,{act:"idle",flip:1,s:1.15,o:{mood:"n"}})]});
add(11,.55,1,{bg:"stars",tod:"night",cx:900,cam:{z0:1.2,z1:1.0,ox:900,oy:500},c:[B_("X",900,{act:"idle",s:.9,o:{mood:"smile"}})],ex:()=>STARS()});
add(12,0,.5,{bg:"hall",tod:"int",cx:960,cam:{z0:1.4,z1:1.7,ox:960,oy:520},c:[B_("A",700,{act:"bow",s:1.0,o:{mood:"sad"}}),B_("Y",1180,{act:"idle",flip:1,s:1.15,o:{mood:"sad"}})]});
add(12,.5,1,{bg:"hall",tod:"int",cx:960,cam:{z0:1.6,z1:1.95,ox:960,oy:480},c:[B_("Y",960,{act:"idle",s:1.15,o:{mood:"sad"}})]});
add(13,0,1,{bg:"hall",tod:"int",cx:960,cam:{z0:1.4,z1:1.7,ox:960,oy:520},c:[B_("Y",960,{act:"point",s:1.15,o:{mood:"smile"}})],rays:1});
add(14,0,.5,{bg:"hall",tod:"int",cx:960,cam:{z0:1.1,z1:1.25,ox:960,oy:620},c:[B_("Y",1180,{act:"spread",flip:1,s:1.1,o:{mood:"smile"}}),B_("A",720,{act:"walk",dx:200,o:{mood:"smile"}})]});
add(14,.5,1,{bg:"field",tod:"dawn",cx:960,cam:{z0:1.3,z1:1.0,ox:960,oy:640},c:[B_("Y",960,{act:"spread",s:1.1,o:{mood:"smile"}})],crowds:[SOLD(520,800,6),SOLD(1120,1400,7)],rays:1});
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
<div id="hook" class="clip" data-start="0" data-duration="2.6" data-track-index="6">SOLD BY HIS<br>BROTHERS</div>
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
fs.writeFileSync("../joseph/index.html",page);
fs.writeFileSync("../joseph/events.json",JSON.stringify({cuts,total,plan:plan.map(p=>({id:p.id,t0:p.t0,d:p.d,fx:p.fx}))}));
console.log("shots",sid,"total",total.toFixed(1));
