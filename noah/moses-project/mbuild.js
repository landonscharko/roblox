// ---------- BUILD ----------
BGM.burst=(id,c1=CC.sun,c2=CC.orange)=>{let o=`<rect ${MB} fill="${c1}"/><g id="rays${id}">`;for(let i=0;i<18;i++){const a=i*20*Math.PI/180,b=(i*20+10)*Math.PI/180;o+=`<polygon points="960,540 ${960+2600*Math.cos(a)},${540+2600*Math.sin(a)} ${960+2600*Math.cos(b)},${540+2600*Math.sin(b)}" fill="${c2}"/>`}return o+"</g>"+glow(960,540,800,"#fff",.55)};
let html="",plan=[],sid=0;
SH.forEach(([i,f0,f1,o],n)=>{
  const id=++sid,s0=ST(i),dd=EN(i)-s0,t0=s0+dd*f0,d=dd*(f1-f0),last=n===SH.length-1;
  DEFS=[];GID=GID;
  let inner=o.bg==="burst"?BGM.burst(id,...(o.bgA||[])):(BGM[o.bg]||JB[o.bg]||BGS[o.bg])(id);
  if(o.ex)inner+=o.ex(id);
  const ks=[];
  (o.c||[]).forEach((c,j)=>{const kk=`m${id}x${j}`;const oo=Object.assign({},TY[c.t],c.o||{});oo.x=c.x;oo.y=c.y;oo.s=c.s;oo.flip=c.flip;inner+=man(kk,oo);ks.push({k:kk,act:c.act||"idle",dx:c.dx||300,x:c.x,y:c.y,dir:c.flip?85:-85,p0:c.p0||{},kf:c.kf||null})});
  if(o.fg)inner+=o.fg(id);const dur=d+(last?0:OV);
  html+=`<div id="sh${id}" class="shot clip" style="z-index:${id}" data-start="${t0.toFixed(2)}" data-duration="${dur.toFixed(2)}" data-track-index="${10+(id%2)}"><svg viewBox="0 0 1920 1080" width="1920" height="1080" xmlns="http://www.w3.org/2000/svg"><defs>${DEFS.join("")}</defs><g id="cam${id}"><g id="shk${id}">${inner}</g></g></svg></div>\n`;
  const cam=Object.assign({s0:1,s1:1.1,x0:0,x1:0,y0:0,y1:0,ox:960,oy:540},o.cam||{});
  const fx=o.fx?o.fx(id,t0,d):"";
  if(t0>.1&&o.tr!=="cut")EV.whoosh.push(RN(t0));
  plan.push({id,t0,d:dur,tr:o.tr||"none",cam,fx,ks});
});
// captions (3-word chunks, current word yellow)
const words=[];SENT.forEach((txt,i)=>{const ws=txt.split(" ");const ln=ws.map(w=>w.length+2),sum=ln.reduce((a,b)=>a+b,0);const ns=LEAD+TM.timings[i][0],nd=TM.timings[i][1]-.04;let acc=0;ws.forEach((w,j)=>{words.push({w,t:ns+nd*acc/sum,e:ns+nd*(acc+ln[j])/sum});acc+=ln[j]})});
let capHtml="",capJs="",wid=0;
for(let i=0;i<words.length;){let j=i,cnt=0;while(j<words.length&&cnt<4){cnt++;j++;if(/[.!?,:;]["”']?$/.test(words[j-1].w))break}
 const ch=words.slice(i,j),cs=ch[0].t,ce=(j<words.length?words[j].t:ch[ch.length-1].e+.5),cid="cp"+i;
 capHtml+=`<div id="${cid}" class="cap clip" data-start="${cs.toFixed(2)}" data-duration="${Math.max(.3,ce-cs).toFixed(2)}" data-track-index="5">${ch.map((c,k)=>`<span id="w${wid+k}">${c.w.toUpperCase()}</span>`).join(" ")}</div>\n`;
 capJs+=`tl.fromTo("#${cid}",{scale:.8,opacity:0},{scale:1,opacity:1,duration:.09,ease:"back.out(2.5)"},${cs.toFixed(2)});\n`;
 ch.forEach((c,k)=>{capJs+=`tl.set("#w${wid+k}",{color:"#ffd23f",scale:1.12},${c.t.toFixed(2)});\n`});wid+=ch.length;i=j}
const lib=fs.readFileSync("../tt/lib.js","utf8")+"\n"+fs.readFileSync("../hfv/lib2h.js","utf8");
const TR={whip:(p)=>`tl.fromTo("#sh${p.id}",{x:1920,filter:"blur(14px)"},{x:0,filter:"blur(0px)",duration:${OV},ease:"power3.out",immediateRender:false},${RN(p.t0)});`,
 zoom:(p)=>`tl.fromTo("#sh${p.id}",{scale:1.7,opacity:0,filter:"blur(10px)"},{scale:1,opacity:1,filter:"blur(0px)",duration:${OV},ease:"power3.out",immediateRender:false},${RN(p.t0)});`,
 cut:(p)=>`tl.fromTo("#sh${p.id}",{opacity:0},{opacity:1,duration:.06,ease:"none",immediateRender:false},${RN(p.t0)});`,none:()=>""};
const outs=plan.map((p,n)=>{const nx=plan[n+1];if(!nx)return "";if(nx.tr==="whip")return `tl.fromTo("#sh${p.id}",{x:0},{x:-1200,duration:${OV},ease:"power3.in",immediateRender:false},${RN(nx.t0)});`;return ""}).join("\n");
const page=`<!DOCTYPE html><html><head><meta charset="utf-8"><script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script><style>
html,body{margin:0;padding:0;background:#111}
#root{position:relative;width:1920px;height:1080px;overflow:hidden;background:#111}
.shot{position:absolute;left:0;top:0;width:1920px;height:1080px;overflow:hidden}
.shot svg{display:block}
#vig{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 48%,rgba(0,0,0,0) 60%,rgba(0,0,0,.28) 100%);pointer-events:none;z-index:500}
#flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;z-index:501}
.cap{position:absolute;left:160px;width:1600px;top:960px;text-align:center;font-family:'Oswald',sans-serif;font-weight:700;font-size:68px;line-height:1.08;color:#fff;-webkit-text-stroke:12px #000;paint-order:stroke fill;letter-spacing:2px;z-index:600}
.cap span{display:inline-block;color:#fff;margin:0 .16em}
#hook{position:absolute;left:360px;width:1200px;top:330px;text-align:center;font-family:'Oswald',sans-serif;font-weight:700;font-size:130px;line-height:1.02;color:#131313;background:#ffd23f;padding:24px 20px;border:12px solid #000;border-radius:28px;box-sizing:border-box;z-index:700}
</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${total.toFixed(2)}" data-width="1920" data-height="1080">
<svg width="0" height="0" style="position:absolute"><defs></defs></svg>
${html}
<div id="vig"></div><div id="flash"></div>
<div id="hook" class="clip" data-start="0" data-duration="3.2" data-track-index="6">MOSES AND<br>THE RED SEA</div>
${capHtml}
<audio id="narr" src="assets/narr.mp3" data-start="${LEAD}" data-duration="${TM.total.toFixed(2)}" data-track-index="2" data-volume="1"></audio>
<audio id="music" src="assets/music.mp3" data-start="0" data-duration="${total.toFixed(2)}" data-track-index="3" data-volume="0.14"></audio>
<audio id="sfx" src="assets/sfx.mp3" data-start="0" data-duration="${total.toFixed(2)}" data-track-index="4" data-volume="0.6"></audio>
</div>
<script>
${lib}
RIGIDS.length=0;RIGIDS.push(...${JSON.stringify(RIGIDS)});
initRigs();
const PLAN=${JSON.stringify(plan.map(p=>({id:p.id,t0:p.t0,d:p.d,cam:p.cam,ks:p.ks})))};
const tl=gsap.timeline({paused:true});
PLAN.forEach(p=>{const c=p.cam,o=c.ox+" "+c.oy;
 tl.fromTo("#cam"+p.id,{scale:c.s0,x:c.x0,y:c.y0,svgOrigin:o},{scale:c.s1,x:c.x1,y:c.y1,svgOrigin:o,duration:p.d,ease:"power1.inOut",immediateRender:false},p.t0);
 p.ks.forEach(a=>{const k=a.k;if(Object.keys(a.p0).length)startPose(k,a.p0);
  if(a.kf){kf(tl,k,p.t0+.05,a.kf);blinks(tl,k,p.t0,p.d)}else{const f=ACT[a.act]||ACT.idle;f(tl,k,p.t0,p.d,a.dx,[0,0,0,a.x,a.y,0,0,a.dir]);}});
});
${plan.map(p=>TR[p.tr](p)).join("\n")}
${outs}
${plan.map(p=>p.fx).join("\n")}
tl.fromTo("#hook",{scale:.3,rotation:-6,opacity:0},{scale:1,rotation:-2,opacity:1,duration:.28,ease:"back.out(3)"},0.05);
tl.to("#hook",{scale:1.04,duration:.5,yoyo:true,repeat:4,ease:"sine.inOut"},.4);
${capJs}
tl.to({},{duration:0.01},${total.toFixed(2)});
window.__timelines=window.__timelines||{};window.__timelines["main"]=tl;
</script></body></html>`;
fs.writeFileSync("proj/index.html",page);
fs.writeFileSync("events.json",JSON.stringify(Object.assign({total},EV)));
console.log("shots",sid,"total",total.toFixed(1));
