// ===== COMPOSE: turns the story's shot list (SH) into a HyperFrames composition =====
// Adds on top of the story: depth layers with parallax, contact shadows, lip-sync, footsteps,
// ambience particles, colour grade and light, god rays, fog, default camera drift, motion blur,
// word-accurate captions, a retention hook, and an events file for the sound mix.
const BGLIB=Object.assign({},typeof BGS!=="undefined"?BGS:{},typeof JB!=="undefined"?JB:{},typeof PB!=="undefined"?PB:{},typeof BGM!=="undefined"?BGM:{},typeof BGJ!=="undefined"?BGJ:{});
const BURST=(id,c1="#ffd23f",c2="#ff9f1c")=>{const cx=W/2,cy=H/2,L=Math.max(W,H)*1.6;let o=`<rect x="-800" y="-800" width="${W+1600}" height="${H+1600}" fill="${c1}"/><g id="rays${id}">`;for(let i=0;i<18;i++){const a=i*20*Math.PI/180,b=(i*20+10)*Math.PI/180;o+=`<polygon points="${cx},${cy} ${(cx+L*Math.cos(a)).toFixed(0)},${(cy+L*Math.sin(a)).toFixed(0)} ${(cx+L*Math.cos(b)).toFixed(0)},${(cy+L*Math.sin(b)).toFixed(0)}" fill="${c2}"/>`}return o+"</g>"+glow(cx,cy,Math.min(W,H)*.7,"#fff",.55)};
const QUOTE=/\b(said|says|answered|asked|cried|shouted|called|replied|sang|told)\b|[“"]/i;

// ---------- words: aligned timings if align.py ran, else spread by length ----------
let words=[];
const WJ=path.join(STORY,"words.json");
if(fs.existsSync(WJ)){words=JSON.parse(fs.readFileSync(WJ)).map(w=>({w:w[0],t:LEAD+w[1],e:LEAD+w[2],s:w[3]}))}
else SENT.forEach((txt,i)=>{const ws=txt.split(" ");const ln=ws.map(w=>w.length+2),sum=ln.reduce((a,b)=>a+b,0);const ns=LEAD+TM.timings[i][0],nd=TM.timings[i][1]-.04;let acc=0;ws.forEach((w,j)=>{words.push({w,t:ns+nd*acc/sum,e:ns+nd*(acc+ln[j])/sum,s:i});acc+=ln[j]})});

// ---------- shots ----------
let html="",plan=[],sid=0;const AMBSEG=[],CALLS=[];
const SEGW=process.env.SEG?process.env.SEG.split(",").map(Number):null;
SH.forEach(([i,f0,f1,o],n)=>{
  const id=++sid,s0=ST(i),dd=EN(i)-s0,t0=s0+dd*f0,last=n===SH.length-1;
  // o.to=[beat,frac]: one continuous shot that runs on across several narration beats
  const d=o.to?(ST(o.to[0])+(EN(o.to[0])-ST(o.to[0]))*o.to[1])-t0:dd*(f1-f0);
  // segment build (SEG="a,b"): keep only shots that touch the window, so a long video renders in chapters
  if(SEGW&&(t0+d+1.5<SEGW[0]||t0-1.5>SEGW[1]))return;
  DEFS=[];
  const bg=o.bg==="burst"?BURST(id,...(o.bgA||[])):(BGLIB[o.bg]?BGLIB[o.bg](id):"");
  let mid=o.ex?o.ex(id):"";
  const ks=[];
  (o.c||[]).forEach((c,j)=>{const kk=`m${id}x${j}`;const oo=Object.assign({},TY[c.t],c.o||{});oo.x=c.x;oo.y=c.y;oo.s=c.s;oo.flip=c.flip;oo.t=c.t;mid+=man(kk,oo);
    const act=c.act||"idle";ks.push({k:kk,act,dx:c.dx||300,x:c.x,y:c.y,dir:c.flip?85:-85,p0:c.p0||{},kf:c.kf||null,s:c.s||1,talk:!!c.talk,tw:Array.isArray(c.talk)?c.talk:null,seq:c.seq||null});
    if((act==="walk"||act==="run")&&(c.s||1)>=.8){const per=act==="run"?.52:.95;let m=0;for(let t=t0+per/2;t<t0+d&&m<14;t+=per/2,m++)EV.step.push(RN(t+(j%2)*.05))}});
  // lip-sync: explicit c.talk, else the shot's only character when its narration quotes speech
  const spoken=words.filter(w=>w.t>=t0-.05&&w.t<t0+d);
  // c.talk=[[a,b],...]: this character speaks the words inside those windows (seconds from shot start)
  const talks=ks.filter(k=>k.tw).map(k=>({k:k.k,w:spoken.filter(w=>k.tw.some(([a,b])=>w.t>=t0+a&&w.t<t0+b)).map(w=>({w:w.w,t:RN(w.t),e:RN(w.e)}))}));
  let talker=ks.find(k=>k.talk&&!k.tw);
  if(!talker&&ks.length===1&&spoken.length&&QUOTE.test(SENT[spoken[0].s]||""))talker=ks[0];
  const fg=o.fg?o.fg(id):"";
  const amb=o.amb??AMB_AUTO[o.bg]??"motes",light=o.light??LIGHT_AUTO[o.bg]??"none";
  let front=FX.particles(amb,id,id);
  if(light==="holy")front=FX.rays(id,W/2,H*.18,Math.max(W,H)*1.2)+front;
  if(amb==="stars")front+=FX.fog(id,H*.86,"#a9c4ff",.12);
  front+=FX.grade(id,light);if(o.toNight)front+=FX.toNight(id);
  // embed: show a scene drawn in another frame size (e.g. 1920x1080 art in a 1080x1920 short), zoomed by s about (cx,cy)
  const emb=o.emb!==undefined?o.emb:CFG.embed;
  const EW=x=>emb?`<g transform="translate(${W/2},${H/2}) scale(${emb.s}) translate(${-emb.cx},${-emb.cy})">${x}</g>`:x;
  const dur=d+(last?0:OV);
  const cs1=(o.cam&&o.cam.s1)||1.1,nc=(o.c||[]).length;
  const dof=o.dof!==undefined?o.dof:(CFG.dof!==false&&nc>=1&&nc<=2&&cs1>=1.15&&!o.ex);
  if(o.call){const cl=[].concat(o.call);cl.forEach((c,ci)=>{c=typeof c==="string"?{t:c}:c;const ct=RN(t0+d*(c.at??.15)),cd=Math.max(.8,Math.min(c.d??1.6,t0+dur-ct-.05));CALLS.push({id:"co"+id+"_"+ci,t:ct,d:cd,txt:c.t,col:c.c||"#e63946",y:c.y});EV.hit.push(ct)})}
  html+=`<div id="sh${id}" class="shot clip" style="z-index:${id}" data-start="${t0.toFixed(3)}" data-duration="${dur.toFixed(3)}" data-track-index="${10+(id%2)}"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg"><defs>${DEFS.join("")}</defs><g id="cam${id}"><g id="shk${id}"><g id="bgl${id}"${dof?` filter="url(#dof)"`:""}><g class="ink">${EW(bg)}</g></g><g id="mid${id}"><g class="ink">${EW(mid)}</g></g><g id="fgl${id}">${EW(fg)}</g><g id="amb${id}">${front}</g></g></g></svg></div>\n`;
  // default camera: never a dead-still frame; alternate push, drift, pull
  const dflt=[{s0:1,s1:1.1},{s0:1.08,s1:1.08,x0:50,x1:-50},{s0:1.12,s1:1.02}][id%3];
  const cam=Object.assign({x0:0,x1:0,y0:0,y1:0,ox:W/2,oy:H/2},o.cam||dflt);
  if(emb&&o.cam){if(o.cam.ox!=null)cam.ox=W/2+emb.s*(o.cam.ox-emb.cx);if(o.cam.oy!=null)cam.oy=H/2+emb.s*(o.cam.oy-emb.cy);["x0","x1","y0","y1"].forEach(k=>cam[k]*=emb.s)}
  let fx=o.fx?o.fx(id,t0,d):"";
  // wings flap slowly on any shot that has them
  if(mid.includes('class="wg"'))fx+=`tl.fromTo("#sh${id} .wg",{rotation:-4,transformOrigin:"96% 72%"},{rotation:12,transformOrigin:"96% 72%",duration:.7,yoyo:true,repeat:${Math.ceil((d+OV)/.7)},ease:"sine.inOut",immediateRender:false},${RN(t0)});`;
  fx+=FX.particlesJs(amb,id,t0,d,id);
  if(amb==="stars")fx+=FX.starsJs(id,t0,d)+FX.fogJs(id,t0,d);
  if(light==="holy")fx+=FX.raysJs(id,W/2,H*.18,t0,d);
  if(o.toNight)fx+=FX.toNightJs(id,t0,d);
  if(t0>.1&&o.tr!=="cut")EV.whoosh.push(RN(t0));
  AMBSEG.push([RN(t0),RN(t0+dur),amb,o.bg||""]);
  plan.push({id,t0,d:dur,tr:o.tr||"none",cam,fx,ks,talk:talker?{k:talker.k,w:spoken.map(w=>({w:w.w,t:RN(w.t),e:RN(w.e)}))}:null,talks,camk:o.camk?o.camk.map(([t,v,e])=>[RN(t0+t),v,e||"power2.inOut"]):null});
});

// ---------- captions: chunks end at punctuation; the spoken word lights up on its real time ----------
const CAPN=CFG.captionWords||(FMT==="vertical"?3:4);
const EMW=new Set((CFG.emphasis||[]).map(w=>w.toLowerCase()));
const NUMW=/^(one|two|three|four|five|six|seven|eight|nine|ten|twelve|forty|hundred|thousand|hundreds|thousands|\d[\d,]*)$/;
const EMPH=w=>{const x=w.toLowerCase().replace(/[^a-z0-9,]/g,"").replace(/,$/,"");return EMW.has(x)||NUMW.test(x)};
let capHtml="",capJs="",wid=0;
if(CFG.captions!==false)for(let i=0;i<words.length;){let j=i,cnt=0;while(j<words.length&&cnt<CAPN){cnt++;j++;if(/[.!?,:;]["”']?$/.test(words[j-1].w))break}
 const ch=words.slice(i,j),cs=ch[0].t-.04,ce=(j<words.length?Math.min(words[j].t-.04,ch[ch.length-1].e+.7):ch[ch.length-1].e+.6),cid="cp"+i;
 if(SEGW&&(ce<SEGW[0]-1||cs>SEGW[1]+1)){wid+=ch.length;i=j;continue}
 capHtml+=`<div id="${cid}" class="cap clip" data-start="${cs.toFixed(3)}" data-duration="${Math.max(.3,ce-cs).toFixed(3)}" data-track-index="5">${ch.map((c,k)=>`<span id="w${wid+k}"${EMPH(c.w)?` class="em"`:""}>${c.w.replace(/["“”‘]/g,"").toUpperCase()}</span>`).join(" ")}</div>\n`;
 capJs+=`tl.fromTo("#${cid}",{scale:.86,opacity:0,y:14},{scale:1,opacity:1,y:0,duration:.12,ease:"back.out(2.2)",immediateRender:false},${cs.toFixed(3)});\n`;
 ch.forEach((c,k)=>{const em=EMPH(c.w);capJs+=`tl.fromTo("#w${wid+k}",{color:"#ffffff",scale:1},{color:"${em?"#ff3b3b":"#ffd23f"}",scale:${em?1.16:1.1},duration:${em?.1:.06},ease:"${em?"back.out(3)":"power2.out"}",immediateRender:false},${c.t.toFixed(3)});\n`});wid+=ch.length;i=j}

// ---------- page ----------
const lib=fs.readFileSync(path.join(ENGINE,"core/lib.js"),"utf8")+"\n"+fs.readFileSync(path.join(ENGINE,"core/rig.js"),"utf8");
const WH=FMT==="vertical"?1080:1920;
const TR={whip:(p)=>`tl.fromTo("#sh${p.id}",{x:${W},filter:"blur(16px)"},{x:0,filter:"blur(0px)",duration:${OV},ease:"power3.out",immediateRender:false},${RN(p.t0)});`,
 zoom:(p)=>`tl.fromTo("#sh${p.id}",{scale:1.6,opacity:0,filter:"blur(10px)"},{scale:1,opacity:1,filter:"blur(0px)",duration:${OV},ease:"power3.out",immediateRender:false},${RN(p.t0)});`,
 push:(p)=>`tl.fromTo("#sh${p.id}",{y:${H}},{y:0,duration:${OV+.1},ease:"power3.inOut",immediateRender:false},${RN(p.t0)});`,
 dip:(p)=>`tl.fromTo("#dip",{opacity:0},{opacity:1,duration:${RN(OV*.5)},ease:"power1.in",immediateRender:false},${RN(p.t0-OV*.5)});tl.fromTo("#dip",{opacity:1},{opacity:0,duration:${RN(OV*1.2)},ease:"power1.out",immediateRender:false},${RN(p.t0+OV*.1)});`,
 cut:(p)=>`tl.fromTo("#sh${p.id}",{opacity:0},{opacity:1,duration:.04,ease:"none",immediateRender:false},${RN(p.t0)});`,none:()=>""};
const outs=plan.map((p,n)=>{const nx=plan[n+1];if(!nx)return "";if(nx.tr==="whip")return `tl.fromTo("#sh${p.id}",{x:0,filter:"blur(0px)"},{x:${-Math.round(W*.6)},filter:"blur(12px)",duration:${OV},ease:"power3.in",immediateRender:false},${RN(nx.t0)});`;if(nx.tr==="push")return `tl.fromTo("#sh${p.id}",{y:0},{y:${-Math.round(H*.5)},duration:${OV+.1},ease:"power3.inOut",immediateRender:false},${RN(nx.t0)});`;return ""}).join("\n");
const V=FMT==="vertical";
const capCss=V?`left:60px;width:880px;top:${CFG.captionTop||1320}px;font-size:92px;-webkit-text-stroke:16px #000`:`left:160px;width:1600px;top:${CFG.captionTop||952}px;font-size:66px;-webkit-text-stroke:12px #000`;
const hookCss=V?`left:40px;width:1000px;top:${CFG.hookTop||300}px;font-size:116px`:`left:360px;width:1200px;top:300px;font-size:124px`;
const HOOKD=CFG.hookDur||(V?2.6:3.2);
if(CFG.hook){EV.riser.push(0);EV.boom.push(.08)}
// storybook look: warm ink instead of black, boiling lines, heavier paper grain
const SB=CFG.look==="storybook";
const page=`<!DOCTYPE html><html><head><meta charset="utf-8"><script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script><style>
html,body{margin:0;padding:0;background:#111}
#root{position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#111}
.shot{position:absolute;left:0;top:0;width:${W}px;height:${H}px;overflow:hidden}
.shot svg{display:block}
#vig{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 46%,rgba(0,0,0,0) 58%,rgba(0,0,0,.34) 100%);pointer-events:none;z-index:500}
#world{position:absolute;inset:0;transform-origin:50% 50%}
#grain{position:absolute;inset:-128px;background:url(assets/grain.png);opacity:${SB?.13:.07};mix-blend-mode:overlay;pointer-events:none;z-index:499}
#leak{position:absolute;inset:0;background:linear-gradient(115deg,rgba(255,170,60,0) 20%,rgba(255,190,90,.55) 45%,rgba(255,120,60,.35) 60%,rgba(255,170,60,0) 80%);opacity:0;mix-blend-mode:screen;pointer-events:none;z-index:498}
.call{position:absolute;left:0;right:0;margin:0 auto;width:fit-content;max-width:${V?860:1500}px;text-align:center;top:${V?CFG.calloutTop||480:150}px;font-family:'Oswald',sans-serif;font-weight:700;font-size:${V?104:92}px;line-height:1;color:#fff;padding:18px 34px;border:10px solid #000;border-radius:18px;white-space:normal;-webkit-text-stroke:3px #000;paint-order:stroke fill;box-shadow:0 14px 0 rgba(0,0,0,.35);z-index:650}
#flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;z-index:501}
#dip{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;z-index:502}
.cap{position:absolute;${capCss};text-align:center;font-family:'Oswald',sans-serif;font-weight:700;line-height:1.08;color:#fff;paint-order:stroke fill;letter-spacing:2px;z-index:600}
.cap span{display:inline-block;color:#fff;margin:0 .2em}
.cap span.em{margin:0 .34em}
#hook{position:absolute;${hookCss};text-align:center;font-family:'Oswald',sans-serif;font-weight:700;line-height:1.02;color:#131313;background:#ffd23f;padding:24px 20px;border:12px solid #000;border-radius:28px;box-sizing:border-box;z-index:700}
</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${total.toFixed(3)}" data-width="${W}" data-height="${H}"${CFG.motionBlur===false?"":` data-motion-blur="on" data-motion-blur-shutter="180"`}>
<svg width="0" height="0" style="position:absolute"><defs><filter id="dof" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="${V?5:6}"/></filter><radialGradient id="cshadow"><stop offset="0" stop-color="rgba(0,0,0,.34)"/><stop offset=".6" stop-color="rgba(0,0,0,.16)"/><stop offset="1" stop-color="rgba(0,0,0,0)"/></radialGradient><filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="28"/></filter>${SB?[2,9,17].map((sd,i)=>`<filter id="boil${i}" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="2" seed="${sd}"/><feDisplacementMap in="SourceGraphic" scale="${V?4:3.5}"/></filter>`).join(""):""}${typeof COATDEF!=="undefined"?COATDEF:""}</defs></svg>
<div id="world">
${html}
</div>
${CFG.grain===false?"":`<div id="grain"></div>`}<div id="leak"></div>
${CALLS.map(c=>`<div id="${c.id}" class="call clip" data-start="${c.t.toFixed(3)}" data-duration="${c.d.toFixed(3)}" data-track-index="7" style="background:${c.col}${c.y!=null?`;top:${c.y}px`:""}">${c.txt}</div>`).join("\n")}
<div id="vig"></div><div id="flash"></div><div id="dip"></div>
${CFG.hook?`<div id="hook" class="clip" data-start="0" data-duration="${HOOKD}" data-track-index="6">${CFG.hook}</div>`:""}
${capHtml}
<audio id="mix" src="assets/mix.wav" data-start="0" data-duration="${total.toFixed(3)}" data-track-index="2" data-volume="1"></audio>
</div>
<script>
${lib}
RIGIDS.length=0;RIGIDS.push(...${JSON.stringify(RIGIDS)});
initRigs();
const PLAN=${JSON.stringify(plan.map(p=>({id:p.id,t0:p.t0,d:p.d,cam:p.cam,ks:p.ks,talk:p.talk,talks:p.talks,camk:p.camk})))};
const tl=gsap.timeline({paused:true});
PLAN.forEach(p=>{const c=p.cam,o=c.ox+" "+c.oy,E="power1.inOut";
 if(p.camk){// keyframed camera in scene coordinates: {cx,cy} is the point at frame centre, s the zoom; the far layer lags for depth
  const C=Object.assign({},p.camk[0][1]),c0=Object.assign({},C),cam=document.getElementById("cam"+p.id),bgl=document.getElementById("bgl"+p.id),fgl=document.getElementById("fgl"+p.id);
  const ap=()=>{cam.setAttribute("transform","translate("+(${W}/2-C.s*C.cx).toFixed(2)+" "+(${H}/2-C.s*C.cy).toFixed(2)+") scale("+C.s.toFixed(4)+")");bgl.setAttribute("transform","translate("+((C.cx-c0.cx)*.38).toFixed(2)+" "+((C.cy-c0.cy)*.2).toFixed(2)+")");fgl.setAttribute("transform","translate("+(-(C.cx-c0.cx)*.25).toFixed(2)+" 0)")};
  ap();tl.fromTo(C,Object.assign({},c0),Object.assign({},c0,{duration:.01,immediateRender:false,onUpdate:ap}),p.t0);
  for(let i=1;i<p.camk.length;i++){const [t,v,e]=p.camk[i],pv=p.camk[i-1];const from=Object.assign({},c0,...p.camk.slice(0,i).map(q=>q[1]));tl.fromTo(C,from,Object.assign({},from,v,{duration:Math.max(.05,t-pv[0]),ease:e,immediateRender:false,onUpdate:ap}),pv[0])}
 }else{
 tl.fromTo("#cam"+p.id,{scale:c.s0,x:c.x0,y:c.y0,svgOrigin:o},{scale:c.s1,x:c.x1,y:c.y1,svgOrigin:o,duration:p.d,ease:E,immediateRender:false},p.t0);
 // parallax: the far layer moves and zooms less than the camera, the near layer more
 tl.fromTo("#bgl"+p.id,{scale:1,x:-c.x0*.45,y:-c.y0*.45,svgOrigin:o},{scale:Math.pow(c.s0/c.s1,.42),x:-c.x1*.45,y:-c.y1*.45,svgOrigin:o,duration:p.d,ease:E,immediateRender:false},p.t0);
 tl.fromTo("#fgl"+p.id,{scale:1,x:c.x0*.3,svgOrigin:o},{scale:Math.pow(c.s1/c.s0,.35),x:c.x1*.3,svgOrigin:o,duration:p.d,ease:E,immediateRender:false},p.t0);}
 p.ks.forEach(a=>{const k=a.k;if(Object.keys(a.p0).length)startPose(k,a.p0);
  if(a.seq){runSeq(tl,k,p.t0,p.d,a)}else if(a.kf){kf(tl,k,p.t0+.05,a.kf);base(tl,k,p.t0,p.d,.6)}else{const f=ACT[a.act]||ACT.idle;f(tl,k,p.t0,p.d,a.dx,[0,0,0,a.x,a.y,0,0,a.dir,a.s]);}});
 if(p.talk)talk(tl,p.talk.k,p.talk.w,p.t0,p.t0+p.d);
 (p.talks||[]).forEach(q=>talk(tl,q.k,q.w,p.t0,p.t0+p.d));
});
${plan.map(p=>TR[p.tr](p)).join("\n")}
${outs}
${plan.map(p=>p.fx).join("\n")}
${CFG.hook?`tl.fromTo("#hook",{scale:.3,rotation:-6,opacity:0},{scale:1,rotation:-2,opacity:1,duration:.28,ease:"back.out(3)",immediateRender:false},0.05);
tl.to("#hook",{scale:1.04,duration:.45,yoyo:true,repeat:3,ease:"sine.inOut"},.4);
tl.to("#hook",{scale:.6,opacity:0,y:-80,duration:.18,ease:"power3.in"},${RN(HOOKD-.2)});
tl.fromTo("#flash",{opacity:.7},{opacity:0,duration:.3,ease:"none",immediateRender:false},0.05);`:""}
${capJs}
${CALLS.map(c=>`tl.fromTo("#${c.id}",{scale:2.4,rotation:-14,opacity:0},{scale:1,rotation:-4,opacity:1,duration:.22,ease:"back.out(2.5)",immediateRender:false},${c.t});tl.to("#${c.id}",{scale:.7,opacity:0,y:-40,duration:.16,ease:"power2.in"},${RN(c.t+c.d-.17)});`).join("\n")}
${[...new Set([...EV.boom,...EV.hit,...EV.thunder])].filter(t=>t>.3).map(t=>`tl.fromTo("#world",{scale:1},{scale:1.045,duration:.06,ease:"power2.out",immediateRender:false},${RN(t)});tl.to("#world",{scale:1,duration:.32,ease:"power2.out"},${RN(t+.06)});`).join("\n")}
${plan.filter(p=>p.tr==="whip"||p.tr==="zoom").map(p=>`tl.fromTo("#leak",{opacity:0,x:${-W*.3}},{opacity:1,x:0,duration:.12,ease:"power1.out",immediateRender:false},${RN(p.t0-.04)});tl.to("#leak",{opacity:0,x:${W*.3},duration:.35,ease:"power1.in"},${RN(p.t0+.08)});`).join("\n")}
${CFG.grain===false?"":`{const g=gsap.timeline({repeat:${Math.ceil(total)}});${[...Array(12)].map((_,i)=>`g.set("#grain",{x:${-((i*53)%128)},y:${-((i*89)%128)}},${(i/12).toFixed(4)});`).join("")}g.set({},{},1);tl.add(g,0);}`}
${SB?`{const b=gsap.timeline({repeat:${Math.ceil(total/.25)}});[0,1,2].forEach(i=>b.set(".ink",{attr:{filter:"url(#boil"+i+")"}},i/12));b.set({},{},.25);tl.add(b,0);}`:""}
tl.to({},{duration:0.01},${total.toFixed(3)});
window.__timelines=window.__timelines||{};window.__timelines["main"]=tl;
</script></body></html>`;
fs.mkdirSync(path.join(OUT,"assets"),{recursive:true});
fs.writeFileSync(path.join(OUT,"index.html"),SB?page.replace(/#131313/g,"#2b1d16"):page);
if(!SEGW)fs.writeFileSync(path.join(OUT,"events.json"),JSON.stringify(Object.assign({total,lead:LEAD,amb:AMBSEG},EV)));
console.log(`composed ${sid} shots, ${total.toFixed(1)}s, ${W}x${H}, ${words.length} words${fs.existsSync(WJ)?" (aligned)":" (estimated)"}`);
