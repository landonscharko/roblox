const fs=require("fs");
const TM=JSON.parse(fs.readFileSync("david4.json")),SENT=JSON.parse(fs.readFileSync("sent4.json"));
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
// --- intro
add(0,0,1,{bg:"desert",tod:"dawn",cx:1000,cam:{z0:1.3,z1:1.55,ox:1000,oy:420},c:[G(1000,{act:"idle",o:{mood:"wow"}})]});
add(1,0,1,{bg:"desert",tod:"day",cx:930,cam:{z0:1.25,z1:1.02,ox:930,oy:600},crowds:[SOLD(560,1300,3)],c:[]});
add(2,0,.55,{bg:"desert",tod:"dawn",cx:900,cam:{z0:1.05,z1:1.2,ox:900,oy:600},c:[G(1180,{act:"walk",dx:-380,p0:{aL:20,iL:205,aR:-6}})]});
add(2,.55,1,{bg:"desert",tod:"dawn",cx:1000,cam:{z0:1.4,z1:1.7,ox:1000,oy:420},c:[G(1000,{act:"idle",o:{mood:"wow"}})]});
add(3,0,.5,{bg:"desert",tod:"day",cx:1000,cam:{z0:1.45,z1:1.15,ox:1000,oy:1000},c:[G(1000,{act:"idle"}),D(660,{act:"idle",s:.8})]});
add(3,.5,1,{bg:"desert",tod:"day",cx:1000,cam:{z0:1.3,z1:1.6,ox:1000,oy:450},c:[G(1000,{act:"idle"})]});
add(4,0,1,{bg:"field",tod:"day",cx:760,cam:{z0:1.1,z1:1.24,ox:760,oy:600},crowds:[SOLD(520,1000,5)],c:[]});
add(5,0,.62,{bg:"field",tod:"dawn",cx:960,cam:{z0:1.08,z1:1.18,ox:960,oy:600},c:[D(700,{act:"walk",dx:520,s:.9,o:{mood:"smile"}})]});
add(5,.62,1,{bg:"field",tod:"dawn",cx:1000,cam:{z0:1.5,z1:1.75,ox:1000,oy:620},c:[D(1000,{act:"idle",s:1.05,o:{mood:"smile"}})]});
add(6,0,.5,{bg:"desert",tod:"day",cx:800,cam:{z0:1.3,z1:1.15,ox:800,oy:560},c:[D(800,{act:"point",s:1.05})]});
add(6,.5,1,{bg:"desert",tod:"day",cx:1100,cam:{z0:1.2,z1:1.4,ox:1100,oy:430},c:[G(1100,{act:"idle",s:1.5})]});
add(7,0,1,{bg:"hall",tod:"int",cx:980,cam:{z0:1.05,z1:1.25,ox:980,oy:560},c:[{t:"K",x:1130,y:880,s:1.1,flip:1,act:"idle"},D(830,{y:880,s:.85,act:"idle"})]});
add(8,0,.55,{bg:"tree",tod:"dawn",cx:960,cam:{z0:1.2,z1:1.4,ox:960,oy:500},c:[D(960,{act:"raise",s:1.0,o:{mood:"smile"}})]});
add(8,.55,1,{bg:"tree",tod:"dawn",cx:920,cam:{z0:1.1,z1:1.3,ox:920,oy:700},c:[D(760,{act:"bow",s:.9}),{t:"B",x:1130,y:900,s:.01,act:"idle"}],ex:()=>lion(1150,880,.9,1)});
add(9,0,1,{bg:"hall",tod:"int",cx:980,cam:{z0:1.2,z1:1.0,ox:980,oy:560},c:[D(830,{y:880,s:.9,act:"sway"}),{t:"K",x:1130,y:880,s:1.1,flip:1,act:"point"}]});
add(10,0,.5,{bg:"river",tod:"day",cx:960,cam:{z0:1.1,z1:1.3,ox:960,oy:760},c:[D(960,{act:"bow",s:1.0})],ex:()=>stones(840,925)});
add(10,.5,1,{bg:"river",tod:"day",cx:960,cam:{z0:1.5,z1:1.3,ox:960,oy:560},c:[D(960,{act:"idle",s:1.05,p0:{aR:20,eR:6}})]});
add(11,0,.6,{bg:"desert",tod:"day",cx:1100,cam:{z0:1.35,z1:1.55,ox:1100,oy:430},c:[G(1100,{act:"idle",o:{mood:"smile"},kf:[[.2,{hd:-14,lean:-5},"power2.out"],[.18,{hd:-8,lean:-2},"sine.inOut"],[.18,{hd:-16,lean:-6},"sine.inOut"],[.18,{hd:-8,lean:-2},"sine.inOut"],[.18,{hd:-16,lean:-6},"sine.inOut"]]})]});
add(11,.6,1,{bg:"desert",tod:"day",cx:800,cam:{z0:1.5,z1:1.3,ox:800,oy:560},c:[D(800,{act:"idle",s:1.1})]});
// --- face-off
add(12,0,.4,{bg:"desert",tod:"day",cx:980,cam:{z0:1.08,z1:1.2,ox:980,oy:600},c:[D(780,{act:"point"}),G(1180,{act:"idle"})]});
add(12,.4,.72,{bg:"desert",tod:"day",cx:780,cam:{z0:1.5,z1:1.7,ox:780,oy:520},c:[D(780,{act:"point",s:1.1})]});
add(12,.72,1,{bg:"desert",tod:"day",cx:780,cam:{z0:1.4,z1:1.7,ox:780,oy:430},c:[D(780,{act:"raise",s:1.1})]});
// --- the fight
add(13,0,.38,{bg:"desert",tod:"day",cx:1100,cam:{z0:1.5,z1:1.9,ox:1100,oy:400},c:[G(1100,{o:{mood:"wow"},kf:[[.25,{lean:-8,hd:-12,aL:50,eL:0,iL:170},"power2.out"],[.4,{lean:8,hd:6,aL:10,iL:210},"power3.in"]]})]});
add(13,.38,1,{bg:"desert",tod:"day",cx:960,cam:{z0:1.1,z1:1.05,ox:960,oy:600},c:[G(1330,{act:"walk",dx:-420,p0:{aL:20,iL:205}}),D(700,{act:"idle"})],fx:(id,t0,d)=>`ev.stomp.push(${RN(t0)},${RN(t0+d*.3)},${RN(t0+d*.6)},${RN(t0+d*.85)});`});
add(14,0,.5,{bg:"desert",tod:"day",cx:960,cam:{z0:1.15,z1:1.3,ox:960,oy:600},c:[D(640,{act:"walk",dx:300,p0:{aR:-30,eR:10}}),G(1230,{act:"walk",dx:-160})],ex:(id)=>dust(id,700,905,5)});
add(14,.5,1,{bg:"desert",tod:"day",cx:860,cam:{z0:1.55,z1:1.8,ox:860,oy:560},c:[D(860,{act:"walk",dx:60,s:1.15,o:{mood:"n"}})],ex:(id)=>lines(560,430,9)});
add(15,0,.34,{bg:"desert",tod:"day",cx:900,cam:{z0:1.2,z1:1.4,ox:900,oy:700},c:[D(820,{s:1,kf:[[.3,{lean:22,aR:25,eR:12},"power2.inOut"],[.12,{lean:22},"none"],[.35,{lean:0,aR:150,eR:8},"power2.out"]]})]});
add(15,.34,1,{bg:"desert",tod:"day",cx:880,cam:{z0:1.5,z1:1.75,ox:880,oy:520},c:[D(780,{s:1.1,p0:{aR:150,eR:8},kf:[[1.9,{iR:360*8},"none"]]})],ex:(id)=>`<circle id="rg${id}" cx="855" cy="560" r="105" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="7" stroke-dasharray="70 46"/>`,fx:(id,t0,d)=>`tl.fromTo("#rg${id}",{rotation:0,svgOrigin:"855 560"},{rotation:-720,svgOrigin:"855 560",duration:${RN(d)},ease:"none"},${RN(t0)});ev.spin.push(${RN(t0)});`});
add(16,0,.34,{bg:"desert",tod:"day",cx:1000,cam:{z0:1.15,z1:1.3,ox:1000,oy:600},c:[D(720,{p0:{aR:150,eR:8},kf:[[1.5,{iR:360*8},"none"]]}),G(1130,{act:"walk",dx:-250,kf:null,p0:{aL:20,iL:205}})]});
add(16,.34,.7,{bg:"desert",tod:"day",cx:1130,cam:{z0:1.3,z1:1.55,ox:1130,oy:500},c:[G(1130,{kf:[[.3,{aR:140,eR:50,hd:-6,lean:-4},"back.out(2)"]]})]});
add(16,.7,1,{bg:"desert",tod:"day",cx:780,cam:{z0:1.4,z1:1.8,ox:780,oy:530},c:[D(780,{s:1.1,p0:{aR:150,eR:8},kf:[[1,{iR:360*7},"none"]]})]});
add(17,0,.34,{bg:"desert",tod:"day",cx:830,cam:{z0:1.35,z1:1.2,ox:830,oy:600},c:[D(780,{kf:[[.5,{iR:360*3},"none"],[.22,{aR:92,eR:6,lean:-6,iR:360*3+120},"power3.in"],[.3,{aR:60,eR:6,lean:-2},"power2.out"]]})],fx:(id,t0,d)=>`tl.set("#${'m'+id+'x0'}-stn",{opacity:0},${RN(t0+.7)});`});
add(17,.34,.7,{bg:"desert",tod:"day",cx:955,cam:{z0:1.1,z1:1.1,ox:955,oy:520},c:[D(760,{p0:{aR:92,eR:6}}),G(1150,{act:"idle",kf:[[.2,{aR:100,eR:45},"power2.out"]]})],ex:(id)=>`<g id="pj${id}" opacity="0"><line x1="-90" y1="0" x2="0" y2="0" stroke="#fff" stroke-opacity=".8" stroke-width="7" stroke-linecap="round"/><circle r="13" fill="#8d8d88" ${st(4)}/></g>`+lines(900,430,8),fx:(id,t0,d)=>`tl.fromTo("#pj${id}",{x:855,y:648,opacity:1},{x:1105,y:348,opacity:1,duration:${RN(d*.62)},ease:"none"},${RN(t0)});tl.set("#pj${id}",{opacity:0},${RN(t0+d*.62)});tl.fromTo("#sh${id} .sl",{x:-60,opacity:.9},{x:200,opacity:0,duration:${RN(d*.62)},ease:"none",stagger:.02},${RN(t0)});`});
add(17,.7,1,{bg:"desert",tod:"day",cx:1080,cam:{z0:2.0,z1:2.4,ox:1090,oy:360},c:[G(1130,{kf:[[.12,{},"none"],[.14,{hd:-34,lean:-10,aR:110,eR:55},"power4.out"]]})],ex:(id)=>star(id,1088,340,1),fx:(id,t0,d)=>`ev.hit=${RN(t0+.12)};tl.fromTo("#st${id}",{opacity:1,scale:.25,rotation:-25,svgOrigin:"1088 340"},{scale:1.5,rotation:10,duration:.22,ease:"back.out(2)",immediateRender:false},${RN(t0+.12)});tl.to("#st${id}",{opacity:0,duration:.12},${RN(t0+.45)});tl.fromTo("#flash",{opacity:.9},{opacity:0,duration:.25,ease:"none",immediateRender:false},${RN(t0+.12)});tl.fromTo("#sh${id}",{x:0},{x:20,duration:.04,repeat:9,yoyo:true,ease:"none",immediateRender:false},${RN(t0+.14)});`});
add(18,0,.5,{bg:"desert",tod:"day",cx:1130,cam:{z0:1.25,z1:1.1,ox:1130,oy:620},c:[G(1130,{kf:[[.15,{hd:-34,lean:-10,aR:110,eR:55},"none"],[.5,{lean:-18,hd:-28,aR:150,eR:30,aL:-70,eL:-20,iL:140,ph:3,walk:.5},"power2.out"],[.55,{lean:-24,aL:-110,aR:120,rot:20},"power2.in"]]})]});
add(18,.5,1,{bg:"desert",tod:"day",cx:1100,cam:{z0:1.05,z1:1.15,ox:1100,oy:700},c:[G(950,{o:{mood:"wow"},p0:{aL:-70,eL:-20,aR:110,eR:50,hd:-24},kf:[[.12,{},"none"],[.5,{rot:85,aL:-125,aR:125,eL:-20,eR:20,hd:-24},"power3.in"]]})],ex:(id)=>dust(id,1500,925,6),fx:(id,t0,d)=>`ev.fall=${RN(t0+.62)};tl.fromTo("#du${id}",{opacity:.9,scale:.4,svgOrigin:"1500 925"},{opacity:0,scale:1.7,duration:.9,ease:"power2.out",immediateRender:false},${RN(t0+.62)});tl.fromTo("#sh${id}",{y:0},{y:14,duration:.05,repeat:7,yoyo:true,ease:"none",immediateRender:false},${RN(t0+.62)});`});
add(19,0,.38,{bg:"desert",tod:"dawn",cx:1000,cam:{z0:1.1,z1:1.3,ox:1000,oy:700},c:[G(700,{act:"lie",dir:85,p0:{aL:-100,aR:100}}),D(1150,{act:"raise",s:1.0,flip:1,o:{mood:"smile"}})]});
add(19,.38,1,{bg:"desert",tod:"dawn",cx:960,cam:{z0:1.5,z1:1.05,ox:960,oy:700},crowds:[SOLD(500,820,8),SOLD(1100,1420,9)],c:[D(960,{act:"spread",s:1.1,o:{mood:"smile"}})],rays:1});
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
const css=fs.readFileSync("../tt/v2_david/index.html","utf8").match(/<style>([\s\S]*?)<\/style>/)[1];
const page=`<!DOCTYPE html><html><head><meta charset="utf-8"><script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script><style>${css}</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${total.toFixed(2)}" data-width="1080" data-height="1920">
${html}
<div id="grade"></div><div id="grain"></div><div id="scan"></div><div id="vig"></div><div id="flash"></div>
<div id="hook" class="clip" data-start="0" data-duration="2.6" data-track-index="6">ONE BOY.<br>ONE GIANT.</div>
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
fs.writeFileSync("fight/index.html",page);
fs.writeFileSync("fight/events.json",JSON.stringify({cuts,total,plan:plan.map(p=>({id:p.id,t0:p.t0,d:p.d,fx:p.fx}))}));
console.log("shots",sid,"total",total.toFixed(1));
