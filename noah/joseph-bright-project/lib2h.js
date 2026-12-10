// ===== RIG v2: slim jointed stick figures (forward kinematics, deterministic) =====
const RIG={},RIGIDS=[],D2R=Math.PI/180;
const BASEP={x:0,rot:0,lean:0,hd:0,ey:0,aL:-8,eL:-6,aR:8,eR:6,hL:0,kL:0,hR:0,kR:0,br:0,hs:0,asw:0,ph:0,walk:0,blink:0,tw:0,iL:0,iR:0};
function head2(k,o){
  if(o.robot)return `<g id="${k}-hd"><g transform="translate(0,-304)"><path d="M0 -52 L0 -86" stroke="${K.ink}" stroke-width="6"/><circle cx="0" cy="-92" r="11" fill="#ff4f6d" ${st(5)}/><rect x="-64" y="-54" width="128" height="108" rx="28" fill="#e6edf5" ${st(6)}/><rect x="-48" y="-34" width="96" height="56" rx="16" fill="#1b2740"/><g id="${k}-fc"><ellipse id="${k}-eL" cx="-20" cy="-6" rx="9" ry="9.5" fill="#46f0ff"/><ellipse id="${k}-eR" cx="20" cy="-6" rx="9" ry="9.5" fill="#46f0ff"/><path d="M-14 34 L14 34" stroke="#46f0ff" stroke-width="0"/></g></g></g>`;
  const hair=o.hair||"#2a2a2a",mood=o.mood||"n",strokes=o.gray?"#8a8a86":hair;
  let hs=`<path d="M-42 -32 Q-32 -70 5 -60" fill="none" stroke="${strokes}" stroke-width="5" stroke-linecap="round"/><path d="M-18 -52 Q9 -78 36 -48" fill="none" stroke="${strokes}" stroke-width="5" stroke-linecap="round"/><path d="M7 -57 Q38 -60 47 -28" fill="none" stroke="${strokes}" stroke-width="5" stroke-linecap="round"/><path d="M-34 -48 Q-45 -58 -54 -42" fill="none" stroke="${strokes}" stroke-width="4" stroke-linecap="round"/>`;
  if(o.beard)hs+=`<path d="M-28 28 Q-28 54 0 62 Q28 54 28 28" fill="none" stroke="#8a8a86" stroke-width="5" stroke-linecap="round"/><path d="M-16 40 Q0 52 16 40" fill="none" stroke="#8a8a86" stroke-width="4" stroke-linecap="round"/>`;
  const mouth={n:"M-13 26 Q0 28 13 24",sad:"M-13 30 Q0 22 13 30",smile:"M-15 22 Q0 35 15 22"}[mood];
  const m=mood==="wow"?`<ellipse cx="0" cy="28" rx="7.5" ry="10.5" fill="${K.ink}"/>`:`<path d="${mouth}" fill="none" stroke="${K.ink}" stroke-width="4.5" stroke-linecap="round"/>`;
  const brow=mood==="sad"?["M-32 -19 Q-21 -25 -9 -32","M9 -32 Q21 -25 32 -19"]:["M-32 -27 Q-21 -34 -8 -29","M8 -29 Q21 -34 32 -27"];
  const face=o.back?`<path d="M-54 -6 Q0 -84 54 -6 Q41 -28 0 -32 Q-41 -28 -54 -6Z" fill="${strokes}" opacity=".7" ${st(4)}/>`:
   `<g id="${k}-fc"><ellipse id="${k}-eL" cx="-20" cy="-2" rx="5.2" ry="9.5" fill="${K.ink}"/><ellipse id="${k}-eR" cx="20" cy="-2" rx="5.2" ry="9.5" fill="${K.ink}"/><path d="${brow[0]}" fill="none" stroke="${K.ink}" stroke-width="3.5" stroke-linecap="round"/><path d="${brow[1]}" fill="none" stroke="${K.ink}" stroke-width="3.5" stroke-linecap="round"/>${m}</g>`;
  return `<g id="${k}-hd"><g transform="translate(0,-304)">${o.bun?`<circle cx="0" cy="-64" r="26" fill="${o.hair}" ${st(5)}/><path d="M-50 -20 Q-70 40 -46 70" fill="none" stroke="${o.hair}" stroke-width="14" stroke-linecap="round"/>`:""}<circle r="58" fill="${o.back&&o.gray?"#cfcdc4":K.white}" ${st(6)}/>${o.back?"":hs}${o.helmet?`<path d="M-60 -6 Q-62 -78 0 -80 Q62 -78 60 -6 L52 -2 Q0 -26 -52 -2Z" fill="#8a6a3a" ${st(6)}/><path d="M-6 -80 L-6 -20 L6 -20 L6 -80Z" fill="#a37f47" ${st(4)}/><path d="M0 -92 Q-22 -104 -10 -80 L10 -80 Q22 -104 0 -92Z" fill="${K.brick}" ${st(4)}/>`:""}${o.cap?`<g transform="translate(0,-18)"><path d="M-62 -14 Q-66 -84 2 -86 Q66 -84 64 -18 Q0 -34 -62 -14Z" fill="${o.cap}" ${st(6)}/><path d="M-40 -66 L40 -66 M-52 -44 L52 -44" stroke="rgba(0,0,0,.25)" stroke-width="5"/><circle cx="0" cy="-86" r="8" fill="${o.cap}" ${st(4)}/><path d="M-66 -16 Q0 4 66 -18 Q30 -2 0 -1 Q-34 -2 -66 -16Z" fill="#3a2b20" ${st(5)}/></g>`:""}${o.nemes?`<path d="M-66 14 Q-76 -84 0 -88 Q76 -84 66 14 L88 96 L46 96 L46 4 Q0 -34 -46 4 L-46 96 L-88 96Z" fill="#f1c40f" ${st(6)}/><path d="M-60 -40 Q0 -72 60 -40 M-66 -10 Q0 -50 66 -10 M60 30 L76 90 M-60 30 L-76 90" fill="none" stroke="#2f5fd0" stroke-width="9"/><path d="M-8 -86 Q0 -104 8 -86" fill="#2f5fd0" ${st(4)}/>`:""}${face}</g></g>`;
}
function man(k,o){
  const col=o.col||K.navy,s=o.s||1,fl=o.flip?-1:1,x=o.x||0,y=o.y||0,robe=!o.nor&&!(o.pose==="sit")&&(o.robe||(o.col2&&o.sash)||o.beard);
  const hem=robe?-48:-108,hw=robe?33:23;
  RIGIDS.push([k,x,y,o.pose||""]);
  const torso=P(`M-26 -222 Q-26 -238 -12 -238 L12 -238 Q26 -238 26 -222 L${hw} ${hem} L${-hw} ${hem}Z`,col,6)+(o.belt?L(-hw+2,-150,hw-2,-150,5):"")+(o.armor?`<path d="M-24 -214 L24 -214 M-25 -192 L25 -192 M-24 -170 L24 -170 M-23 -148 L23 -148" fill="none" stroke="${K.ink}" stroke-width="4"/>`:"")+(o.sash?P("M-26 -224 L-8 -238 L24 -130 L12 -124Z",o.col2||K.gold,4):"");
  const item=(sd)=>o["item"+sd]?`<g id="${k}-I${sd}">${o["item"+sd].replace(/§/g,k)}</g>`:"";
  const arm=(sd)=>`<path id="${k}-A${sd}i" fill="none" stroke="${K.ink}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><path id="${k}-A${sd}c" fill="none" stroke="${col}" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/><circle id="${k}-H${sd}" r="9.5" fill="${K.white}" ${st(4)}/>`;
  return `<g id="${k}-w" data-x0="${x}" data-y0="${y}"><g id="${k}" transform="translate(${x},${y}) scale(${s*fl},${s})"><ellipse cx="0" cy="3" rx="${o.sit?90:58}" ry="9" fill="rgba(0,0,0,.18)"/><g id="${k}-g"><path id="${k}-LL" fill="none" stroke="${K.ink}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path id="${k}-LR" fill="none" stroke="${K.ink}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><g id="${k}-up">${arm("L")}${item("L")}${torso}${arm("R")}${item("R")}${head2(k,o)}</g></g></g></g>`;
}
function initRigs(){RIGIDS.forEach(([k,x,y,pose])=>{RIG[k]={P:Object.assign({},BASEP),e:{},x0:x,y0:y};if(pose==="sit"){Object.assign(RIG[k].P,{hL:90,hR:90,kL:90,kR:90})}draw(k)})}
function draw(k){
  const R=RIG[k],P=R.P,e=R.e,g=n=>e[n]||(e[n]=document.getElementById(k+"-"+n));
  const S=Math.sin,Co=Math.cos,w=P.walk,ph=P.ph;
  const lA=P.hL+w*30*S(ph),rA=P.hR-w*30*S(ph),lK=P.kL+w*44*Math.max(0,Co(ph)),rK=P.kR+w*44*Math.max(0,-Co(ph));
  const T1=62,T2=62;
  const ext=(a,kk)=>T1*Co(a*D2R)+T2*Co((a-kk)*D2R);
  const H=-(Math.max(ext(lA,lK),ext(rA,rK))+6);
  const leg=(n,hx,a,kk)=>{const hy=H;const kx=hx+T1*S(a*D2R),ky=hy+T1*Co(a*D2R);const b=(a-kk)*D2R;const ax=kx+T2*S(b),ay=ky+T2*Co(b);g(n).setAttribute("d",`M${hx} ${hy} L${kx.toFixed(1)} ${ky.toFixed(1)} L${ax.toFixed(1)} ${ay.toFixed(1)} L${(ax+17).toFixed(1)} ${(ay+0).toFixed(1)}`)};
  leg("LL",-9,lA,lK);leg("LR",9,rA,rK);
  g("up").setAttribute("transform",`translate(0,${(H+124).toFixed(1)}) rotate(${P.lean.toFixed(2)} 0 -124)`);
  const sy=-228-P.br*1.6,L1=46,L2=54;
  const armf=(sd,sx,a,el)=>{const a1=(a+P.asw*(sd==="L"?-1:1))*D2R,a2=(a+P.asw*(sd==="L"?-1:1)+el)*D2R;const ex=sx+L1*S(a1),ey=sy+L1*Co(a1),hx=ex+L2*S(a2),hy=ey+L2*Co(a2);const d=`M${sx} ${sy.toFixed(1)} L${ex.toFixed(1)} ${ey.toFixed(1)} L${hx.toFixed(1)} ${hy.toFixed(1)}`;g("A"+sd+"i").setAttribute("d",d);g("A"+sd+"c").setAttribute("d",d);const h=g("H"+sd);h.setAttribute("cx",hx.toFixed(1));h.setAttribute("cy",hy.toFixed(1));const it=g("I"+sd);if(it)it.setAttribute("transform",`translate(${hx.toFixed(1)} ${hy.toFixed(1)}) rotate(${(-(a+P.asw*(sd==="L"?-1:1)+el)+P["i"+sd]).toFixed(1)})`)};
  armf("L",-22,P.aL-w*24*S(ph),P.eL+w*14);armf("R",22,P.aR+w*24*S(ph),P.eR+w*14);
  g("hd").setAttribute("transform",`translate(0,${(-P.br*1.4).toFixed(1)}) rotate(${(P.hd+P.hs*2.2+w*1.5*S(ph*2)).toFixed(2)} 0 -246)`);
  const fc=g("fc");if(fc)fc.setAttribute("transform",`translate(0,${P.ey})`);
  const be=g("eL");if(be){const ry=(9.5*(1-.92*P.blink)).toFixed(2);be.setAttribute("ry",ry);g("eR").setAttribute("ry",ry)}
  g("w").setAttribute("transform",`translate(${P.x.toFixed(1)},0) rotate(${P.rot.toFixed(2)} ${R.x0+0} ${R.y0})`);
}
// ----- animation helpers -----
function kf(tl,k,t0,frames){const R=RIG[k];let cur=Object.assign({},R.P0||BASEP),t=t0;frames.forEach(([dt,pr,ease])=>{const to=Object.assign({},cur,pr),f={},tt={};Object.keys(pr).forEach(n=>{f[n]=cur[n];tt[n]=to[n]});tt.duration=dt;tt.ease=ease||"power2.inOut";tt.immediateRender=false;tt.onUpdate=()=>draw(k);tl.fromTo(R.P,f,tt,t);cur=to;t+=dt});return cur}
function loop(tl,k,t0,d,prop,a,b,per,ease){tl.fromTo(RIG[k].P,{[prop]:a},{[prop]:b,duration:per,ease:ease||"sine.inOut",yoyo:true,repeat:Math.ceil(d/per),immediateRender:false,onUpdate:()=>draw(k)},t0)}
function blinks(tl,k,t0,d){for(let t=1.1+(k.length%3)*.5;t<d-.2;t+=2.3+(k.length%4)*.35)tl.fromTo(RIG[k].P,{blink:0},{blink:1,duration:.07,yoyo:true,repeat:1,immediateRender:false,onUpdate:()=>draw(k)},t0+t)}
function base(tl,k,t0,d,amp=1){loop(tl,k,t0,d,"br",0,amp,1.4);loop(tl,k,t0,d,"hs",-1,1,2.6);loop(tl,k,t0,d,"asw",-2,2,1.9);blinks(tl,k,t0,d)}
function setPose(k,pr){Object.assign(RIG[k].P,pr);draw(k)}
// poses are applied as the character's resting state via P0 so keyframes interpolate from it
const POSES={
 idle:{},
 think:{aR:30,eR:163,aL:-6,eL:-5,hd:6,lean:2},
 raise:{aL:-150,eL:-8,aR:150,eR:8},
 spread:{aL:-78,eL:-8,aR:78,eR:8},
 point:{aR:88,eR:0,aL:-5,eL:-4},
 bow:{lean:30,hd:14,aL:-14,eL:-10,aR:14,eR:10},
 lookup:{hd:-9,ey:-8,aL:-8,aR:8},
};
function startPose(k,pr){const R=RIG[k];R.P0=Object.assign({},BASEP,R.P0||{},pr);Object.assign(R.P,R.P0);draw(k)}
for(const n of Object.keys(ACT))delete ACT[n];
function actHold(name){return (tl,k,t0,d,dx,a)=>{const R=RIG[k];const pr=POSES[name]||{};const from=Object.assign({},BASEP,R.P0||{});
  const lead=.35;const tgt=Object.assign({},from,pr);
  const f={},t={};Object.keys(pr).forEach(n=>{f[n]=from[n];t[n]=tgt[n]});
  if(Object.keys(pr).length){t.duration=lead+.2;t.ease="back.out(1.4)";t.immediateRender=false;t.onUpdate=()=>draw(k);tl.fromTo(R.P,f,t,t0+.1)}
  base(tl,k,t0,d)}}
["idle","think","raise","spread","point","bow","lookup"].forEach(n=>ACT[n]=actHold(n));
ACT.sway=(tl,k,t0,d)=>{base(tl,k,t0,d);loop(tl,k,t0,d,"lean",-3,3,1.8)};
ACT.still=(tl,k,t0,d)=>{base(tl,k,t0,d,.5)};
ACT.walk=(tl,k,t0,d,dx)=>{const R=RIG[k];const n=Math.max(1,Math.round(d/.95));
  tl.fromTo(R.P,{ph:0,x:0,walk:0},{ph:n*2*Math.PI,x:dx,walk:1,duration:d,ease:"none",immediateRender:false,onUpdate:()=>draw(k)},t0);
  tl.fromTo(R.P,{lean:0},{lean:4,duration:.4,immediateRender:false,onUpdate:()=>draw(k)},t0);
  loop(tl,k,t0,d,"hs",-1,1,.5);blinks(tl,k,t0,d)};
ACT.fall=(tl,k,t0,d,dx,a)=>{const R=RIG[k];base(tl,k,t0,d*.45);const t1=t0+d*.45;
  tl.fromTo(R.P,{aL:-8,aR:8,eL:-6,eR:6,rot:0,hd:0},{aL:-120,aR:120,eL:-20,eR:20,rot:a[7],hd:-20,duration:.75,ease:"power3.in",immediateRender:false,onUpdate:()=>draw(k)},t1);
  const id=k.match(/m(\d+)x/)[1];tl.fromTo("#sh"+id,{x:0},{x:16,duration:.045,repeat:9,yoyo:true,ease:"none",immediateRender:false},t1+.75)};
ACT.lie=(tl,k,t0,d,dx,a)=>{const R=RIG[k];tl.set(R.P,{rot:a[7],aL:-100,aR:100,eL:-15,eR:15},t0);tl.call(()=>draw(k),null,t0+.001);blinks(tl,k,t0,d)};
