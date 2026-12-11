// ===== RIG v3: jointed characters with secondary motion, lip-sync, squash/stretch (deterministic) =====
const RIG={},RIGIDS=[],D2R=Math.PI/180;
const BASEP={x:0,rot:0,lean:0,hd:0,ey:0,aL:-8,eL:-6,aR:8,eR:6,hL:0,kL:0,hR:0,kR:0,br:0,hs:0,asw:0,ph:0,walk:0,blink:0,tw:0,iL:0,iR:0,mo:0,ex:0,wx:0,cs:0,jy:0,sq:0,bb:0,fc:1,sm:0,bw:0};
function head2(k,o){
  if(o.robot)return `<g id="${k}-hd"><g transform="translate(0,-304)"><path d="M0 -52 L0 -86" stroke="${K.ink}" stroke-width="6"/><circle cx="0" cy="-92" r="11" fill="#ff4f6d" ${st(5)}/><rect x="-64" y="-54" width="128" height="108" rx="28" fill="#e6edf5" ${st(6)}/><rect x="-48" y="-34" width="96" height="56" rx="16" fill="#1b2740"/><g id="${k}-fc"><ellipse id="${k}-eL" cx="-20" cy="-6" rx="9" ry="9.5" fill="#46f0ff"/><ellipse id="${k}-eR" cx="20" cy="-6" rx="9" ry="9.5" fill="#46f0ff"/><path d="M-14 34 L14 34" stroke="#46f0ff" stroke-width="0"/></g></g></g>`;
  const hair=o.hair||"#2a2a2a",mood=o.mood||"n",strokes=o.gray?"#8a8a86":hair;
  let hs=`<path d="M-42 -32 Q-32 -70 5 -60" fill="none" stroke="${strokes}" stroke-width="5" stroke-linecap="round"/><path d="M-18 -52 Q9 -78 36 -48" fill="none" stroke="${strokes}" stroke-width="5" stroke-linecap="round"/><path d="M7 -57 Q38 -60 47 -28" fill="none" stroke="${strokes}" stroke-width="5" stroke-linecap="round"/><path d="M-34 -48 Q-45 -58 -54 -42" fill="none" stroke="${strokes}" stroke-width="4" stroke-linecap="round"/>`;
  if(o.beard)hs+=`<path d="M-28 28 Q-28 54 0 62 Q28 54 28 28" fill="none" stroke="#8a8a86" stroke-width="5" stroke-linecap="round"/><path d="M-16 40 Q0 52 16 40" fill="none" stroke="#8a8a86" stroke-width="4" stroke-linecap="round"/>`;
  const mouth={n:"M-13 26 Q0 28 13 24",sad:"M-13 30 Q0 22 13 30",smile:"M-15 22 Q0 35 15 22"}[mood];
  const m=mood==="wow"?`<ellipse cx="0" cy="28" rx="7.5" ry="10.5" fill="${K.ink}"/>`:`<path id="${k}-mo" data-d="${mouth}" d="${mouth}" fill="none" stroke="${K.ink}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  const brow=mood==="sad"?["M-32 -19 Q-21 -25 -9 -32","M9 -32 Q21 -25 32 -19"]:["M-32 -27 Q-21 -34 -8 -29","M8 -29 Q21 -34 32 -27"];
  const face=o.back?`<path d="M-54 -6 Q0 -84 54 -6 Q41 -28 0 -32 Q-41 -28 -54 -6Z" fill="${strokes}" opacity=".7" ${st(4)}/>`:
   `<g id="${k}-fc"><ellipse id="${k}-eL" cx="-20" cy="-2" rx="5.2" ry="9.5" fill="${K.ink}"/><ellipse id="${k}-eR" cx="20" cy="-2" rx="5.2" ry="9.5" fill="${K.ink}"/><path d="${brow[0]}" fill="none" stroke="${K.ink}" stroke-width="3.5" stroke-linecap="round"/><path d="${brow[1]}" fill="none" stroke="${K.ink}" stroke-width="3.5" stroke-linecap="round"/>${m}</g>`;
  return `<g id="${k}-hd"><g transform="translate(0,-304)">${o.bun?`<circle cx="0" cy="-64" r="26" fill="${o.hair}" ${st(5)}/><path d="M-50 -20 Q-70 40 -46 70" fill="none" stroke="${o.hair}" stroke-width="14" stroke-linecap="round"/>`:""}<circle r="58" fill="${o.back&&o.gray?"#cfcdc4":K.white}" ${st(6)}/>${o.back?"":hs}${o.helmet?`<path d="M-60 -6 Q-62 -78 0 -80 Q62 -78 60 -6 L52 -2 Q0 -26 -52 -2Z" fill="#8a6a3a" ${st(6)}/><path d="M-6 -80 L-6 -20 L6 -20 L6 -80Z" fill="#a37f47" ${st(4)}/><path d="M0 -92 Q-22 -104 -10 -80 L10 -80 Q22 -104 0 -92Z" fill="${K.brick}" ${st(4)}/>`:""}${o.cap?`<g transform="translate(0,-18)"><path d="M-62 -14 Q-66 -84 2 -86 Q66 -84 64 -18 Q0 -34 -62 -14Z" fill="${o.cap}" ${st(6)}/><path d="M-40 -66 L40 -66 M-52 -44 L52 -44" stroke="rgba(0,0,0,.25)" stroke-width="5"/><circle cx="0" cy="-86" r="8" fill="${o.cap}" ${st(4)}/><path d="M-66 -16 Q0 4 66 -18 Q30 -2 0 -1 Q-34 -2 -66 -16Z" fill="#3a2b20" ${st(5)}/></g>`:""}${o.nemes?`<path d="M-66 14 Q-76 -84 0 -88 Q76 -84 66 14 L88 96 L46 96 L46 4 Q0 -34 -46 4 L-46 96 L-88 96Z" fill="#f1c40f" ${st(6)}/><path d="M-60 -40 Q0 -72 60 -40 M-66 -10 Q0 -50 66 -10 M60 30 L76 90 M-60 30 L-76 90" fill="none" stroke="#2f5fd0" stroke-width="9"/><path d="M-8 -86 Q0 -104 8 -86" fill="#2f5fd0" ${st(4)}/>`:""}${face}</g></g>`;
}
function man(k,o){
  if((typeof TOON!=="undefined"&&TOON)||o.toon)return toonMan(k,o);
  const col=o.col||K.navy,s=o.s||1,fl=o.flip?-1:1,x=o.x||0,y=o.y||0,robe=!o.nor&&!(o.pose==="sit")&&(o.robe||(o.col2&&o.sash)||o.beard);
  const hem=robe?-48:-108,hw=robe?33:23;
  RIGIDS.push([k,x,y,o.pose||"",s,fl]);
  const torso=`<g id="${k}-tor">`+P(`M-26 -222 Q-26 -238 -12 -238 L12 -238 Q26 -238 26 -222 L${hw} ${hem} L${-hw} ${hem}Z`,col,6)+(o.belt?L(-hw+2,-150,hw-2,-150,5):"")+(o.armor?`<path d="M-24 -214 L24 -214 M-25 -192 L25 -192 M-24 -170 L24 -170 M-23 -148 L23 -148" fill="none" stroke="${K.ink}" stroke-width="4"/>`:"")+(o.sash?P("M-26 -224 L-8 -238 L24 -130 L12 -124Z",o.col2||K.gold,4):"")+`</g>`;
  const item=(sd)=>o["item"+sd]?`<g id="${k}-I${sd}">${o["item"+sd].replace(/§/g,k)}</g>`:"";
  const arm=(sd)=>`<path id="${k}-A${sd}i" fill="none" stroke="${K.ink}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><path id="${k}-A${sd}c" fill="none" stroke="${col}" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/><circle id="${k}-H${sd}" r="9.5" fill="${K.white}" ${st(4)}/>`;
  // angels: feathered wings behind the shoulders (class "wg", flapped by compose), a golden halo and a soft aura
  const WING=`<path d="M-14 -222 C-80 -312 -200 -318 -246 -246 C-226 -232 -210 -224 -194 -222 C-214 -200 -208 -182 -186 -176 C-198 -154 -184 -138 -162 -138 C-164 -116 -144 -104 -122 -108 C-112 -96 -92 -96 -78 -108 C-56 -132 -30 -164 -14 -192Z" fill="#ffffff" ${st(6)}/>`+
    `<path d="M-40 -232 C-90 -270 -160 -276 -210 -240 M-46 -206 C-96 -232 -150 -224 -186 -196 M-50 -178 C-92 -190 -130 -176 -160 -150 M-50 -152 C-80 -150 -104 -136 -120 -118" fill="none" stroke="#e2c66a" stroke-width="5" stroke-linecap="round"/>`;
  const wings=o.wings?`<g class="wg">${WING}</g><g transform="scale(-1,1)"><g class="wg">${WING}</g></g>`:"";
  const aura=o.wings&&typeof rad==="function"?`<circle cx="0" cy="-200" r="300" fill="${rad("#fff6c8","rgba(255,246,200,0)")}" opacity=".75"/>`:"";
  const halo=o.halo?`<ellipse cx="0" cy="-386" rx="52" ry="13" fill="none" stroke="#fff3a0" stroke-width="16" opacity=".5"/><ellipse cx="0" cy="-386" rx="48" ry="11" fill="none" stroke="#ffc928" stroke-width="8"/>`:"";
  return `<g id="${k}-w" data-x0="${x}" data-y0="${y}"><g id="${k}" transform="translate(${x},${y}) scale(${s*fl},${s})"><ellipse id="${k}-sh" cx="0" cy="4" rx="${o.sit?100:70}" ry="13" fill="url(#cshadow)"/>${aura}<g id="${k}-g"><path id="${k}-LL" fill="none" stroke="${K.ink}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path id="${k}-LR" fill="none" stroke="${K.ink}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><g id="${k}-up">${wings}${arm("L")}${item("L")}${torso}${arm("R")}${item("R")}${head2(k,o)}${halo}</g></g></g></g>`;
}
function initRigs(){RIGIDS.forEach(([k,x,y,pose,s,fl])=>{RIG[k]={P:Object.assign({},BASEP),e:{},x0:x,y0:y,s:s||1,fl:fl||1};if(pose==="sit"){Object.assign(RIG[k].P,{hL:90,hR:90,kL:90,kR:90})}draw(k)})}
function draw(k){
  const R=RIG[k],P=R.P,e=R.e,g=n=>e[n]||(e[n]=document.getElementById(k+"-"+n));
  const S=Math.sin,Co=Math.cos,w=P.walk,ph=P.ph;
  const lA=P.hL+w*30*S(ph),rA=P.hR-w*30*S(ph),lK=P.kL+Math.min(1,w)*40*Math.max(0,Co(ph)),rK=P.kR+Math.min(1,w)*40*Math.max(0,-Co(ph));
  const T1=62,T2=62,bob=w*4.5*Math.abs(Math.sin(ph))+P.bb;
  const ext=(a,kk)=>T1*Co(a*D2R)+T2*Co((a-kk)*D2R);
  const H=-(Math.max(ext(lA,lK),ext(rA,rK))+6);
  const leg=(n,hx,a,kk)=>{const hy=H;const kx=hx+T1*S(a*D2R),ky=hy+T1*Co(a*D2R);const b=(a-kk)*D2R;const ax=kx+T2*S(b),ay=ky+T2*Co(b);g(n).setAttribute("d",`M${hx} ${hy} L${kx.toFixed(1)} ${ky.toFixed(1)} L${ax.toFixed(1)} ${ay.toFixed(1)} L${(ax+17).toFixed(1)} ${(ay+0).toFixed(1)}`)};
  leg("LL",-9,lA,lK);leg("LR",9,rA,rK);
  g("up").setAttribute("transform",`translate(0,${(H+124-bob*.35).toFixed(1)}) rotate(${P.lean.toFixed(2)} 0 -124)`);
  const tor=g("tor");if(tor)tor.setAttribute("transform",`translate(0,-238) skewX(${(w*2.2*S(ph+.6)+P.cs).toFixed(2)}) translate(0,238)`);
  const gg=g("g");const sqx=1+P.sq*.12,sqy=1-P.sq*.16;gg.setAttribute("transform",`translate(0,${(-P.jy-bob*.65).toFixed(1)}) scale(${sqx.toFixed(3)},${sqy.toFixed(3)})`);
  const shd=g("sh");if(shd){const k2=Math.max(.35,1-P.jy/420);shd.setAttribute("transform",`scale(${k2.toFixed(3)},${k2.toFixed(3)})`);shd.setAttribute("opacity",k2.toFixed(2))}
  const sy=-228-P.br*1.6,L1=46,L2=54;
  const armf=(sd,sx,a,el)=>{const a1=(a+P.asw*(sd==="L"?-1:1))*D2R,a2=(a+P.asw*(sd==="L"?-1:1)+el)*D2R;const ex=sx+L1*S(a1),ey=sy+L1*Co(a1),hx=ex+L2*S(a2),hy=ey+L2*Co(a2);const d=`M${sx} ${sy.toFixed(1)} L${ex.toFixed(1)} ${ey.toFixed(1)} L${hx.toFixed(1)} ${hy.toFixed(1)}`;g("A"+sd+"i").setAttribute("d",d);g("A"+sd+"c").setAttribute("d",d);const h=g("H"+sd);h.setAttribute("cx",hx.toFixed(1));h.setAttribute("cy",hy.toFixed(1));const it=g("I"+sd);if(it)it.setAttribute("transform",`translate(${hx.toFixed(1)} ${hy.toFixed(1)}) rotate(${(-(a+P.asw*(sd==="L"?-1:1)+el)+P["i"+sd]).toFixed(1)})`)};
  const aw=Math.min(1,w*1.15);armf("L",-22,P.aL-aw*20*S(ph),P.eL+aw*12);armf("R",22,P.aR+aw*20*S(ph),P.eR+aw*12);
  g("hd").setAttribute("transform",`translate(0,${(-P.br*1.4).toFixed(1)}) rotate(${(P.hd+P.hs*2.2+w*1.5*S(ph*2)).toFixed(2)} 0 -246)`);
  const fc=g("fc");if(fc)fc.setAttribute("transform",`translate(${P.ex.toFixed(1)},${P.ey})`);
  const mo=g("mo");if(mo){const my=+(mo.dataset.y||25),sm=P.sm;if(P.mo>.04){const o2=4+P.mo*15,w=12+sm*3;mo.setAttribute("d",`M${-w} ${(my-sm*3).toFixed(1)} Q0 ${(my+o2+sm*3).toFixed(1)} ${w} ${(my-sm*3).toFixed(1)} Q0 ${(my-4-sm*2).toFixed(1)} ${-w} ${(my-sm*3).toFixed(1)}Z`);mo.setAttribute("fill",mo.dataset.f||K.ink)}else if(Math.abs(sm)>.04){mo.setAttribute("d",`M-15 ${(my-sm*6).toFixed(1)} Q0 ${(my+2+sm*11).toFixed(1)} 15 ${(my-sm*6).toFixed(1)}`);mo.setAttribute("fill","none")}else if(mo.getAttribute("d")!==mo.dataset.d||mo.getAttribute("fill")!=="none"){mo.setAttribute("d",mo.dataset.d);mo.setAttribute("fill","none")}}
  const bL=g("bL");if(bL){const tb=`translate(0,${(-P.bw*8).toFixed(1)})`;bL.setAttribute("transform",tb+` rotate(${(-P.bw*6).toFixed(1)} -22 -30)`);g("bR").setAttribute("transform",tb+` rotate(${(P.bw*6).toFixed(1)} 22 -30)`)}
  if(P.fc!==1||R.turned){R.turned=1;const rt=e.rt||(e.rt=document.getElementById(k));const f=P.fc>=0?Math.max(.24,P.fc):Math.min(-.24,P.fc);rt.setAttribute("transform",`translate(${R.x0},${R.y0}) scale(${(R.s*R.fl*f).toFixed(4)},${R.s})`)}
  const be=g("eL");if(be){const ry=(9.5*(1-.92*P.blink)).toFixed(2);be.setAttribute("ry",ry);g("eR").setAttribute("ry",ry)}
  g("w").setAttribute("transform",`translate(${(P.x+P.wx).toFixed(1)},0) rotate(${P.rot.toFixed(2)} ${R.x0+0} ${R.y0})`);
}
// ----- animation helpers -----
function kf(tl,k,t0,frames){const R=RIG[k];let cur=Object.assign({},R.P0||BASEP),t=t0;frames.forEach(([dt,pr,ease])=>{const to=Object.assign({},cur,pr),f={},tt={};Object.keys(pr).forEach(n=>{f[n]=cur[n];tt[n]=to[n]});tt.duration=dt;tt.ease=ease||"power2.inOut";tt.immediateRender=false;tt.onUpdate=()=>draw(k);tl.fromTo(R.P,f,tt,t);cur=to;t+=dt});return cur}
function loop(tl,k,t0,d,prop,a,b,per,ease){tl.fromTo(RIG[k].P,{[prop]:a},{[prop]:b,duration:per,ease:ease||"sine.inOut",yoyo:true,repeat:Math.ceil(d/per),immediateRender:false,onUpdate:()=>draw(k)},t0)}
function blinks(tl,k,t0,d){for(let t=1.1+(k.length%3)*.5;t<d-.2;t+=2.3+(k.length%4)*.35)tl.fromTo(RIG[k].P,{blink:0},{blink:1,duration:.07,yoyo:true,repeat:1,immediateRender:false,onUpdate:()=>draw(k)},t0+t)}
function kh(k){let h=0;for(const c of k)h=(h*31+c.charCodeAt(0))>>>0;return (h%1000)/1000}
function glances(tl,k,t0,d){const h=kh(k);for(let t=.8+h*1.2,i=0;t<d-.4;t+=1.7+((i*7+h*10)%5)*.35,i++){const v=[-5,4,0,6,-3][(i+Math.floor(h*5))%5];tl.to(RIG[k].P,{ex:v,duration:.12,ease:"power2.out",onUpdate:()=>draw(k)},t0+t)}}
function base(tl,k,t0,d,amp=1){const h=kh(k),dl=-h*1.2;loop(tl,k,t0+dl,d-dl,"br",0,amp,1.25+h*.4);loop(tl,k,t0+dl*.7,d-dl*.7,"hs",-1,1,2.3+h*.8);loop(tl,k,t0+dl*.5,d-dl*.5,"asw",-2,2,1.7+h*.5);loop(tl,k,t0+dl*.3,d-dl*.3,"wx",-2.5*amp,2.5*amp,2.8+h);loop(tl,k,t0+dl*.9,d-dl*.9,"cs",-2,2,1.6+h*.6);blinks(tl,k,t0,d);glances(tl,k,t0,d)}
function setPose(k,pr){Object.assign(RIG[k].P,pr);draw(k)}
// poses are applied as the character's resting state via P0 so keyframes interpolate from it
const POSES={
 idle:{},
 think:{aR:30,eR:163,aL:-6,eL:-5,hd:6,lean:2},
 raise:{aL:-150,eL:-8,aR:150,eR:8},
 spread:{aL:-78,eL:-8,aR:78,eR:8},
 point:{aR:88,eR:0,aL:-5,eL:-4},
 bow:{lean:13,hd:20,aL:-14,eL:-10,aR:14,eR:10},
 lookup:{hd:-9,ey:-8,aL:-8,aR:8},
 pray:{aL:-25,eL:165,aR:25,eR:195,hd:10,lean:3},
 kneelpray:{aL:-25,eL:165,aR:25,eR:195,hd:12,lean:5,kL:95,hL:-10,kR:10,hR:80},
 kneel:{kL:95,hL:-10,kR:10,hR:80,lean:6},
 headhold:{aL:-130,eL:-57,aR:130,eR:57,hd:8,lean:2},
 shout:{hd:-7,aL:-34,eL:-70,aR:34,eR:70,lean:-3},
 wave:{aR:150,eR:30},
 hold:{aR:70,eR:75},
 lift:{aR:165,eR:8,aL:-150,eL:-8,hd:-6},
 reach:{aR:110,eR:-10,aL:-40,eL:-20,lean:6},
};
function startPose(k,pr){const R=RIG[k];R.P0=Object.assign({},BASEP,R.P0||{},pr);Object.assign(R.P,R.P0);draw(k)}
for(const n of Object.keys(ACT))delete ACT[n];
function actHold(name){return (tl,k,t0,d,dx,a)=>{const R=RIG[k];const pr=POSES[name]||{};const from=Object.assign({},BASEP,R.P0||{});
  const lead=.35;const tgt=Object.assign({},from,pr);
  const f={},t={};Object.keys(pr).forEach(n=>{f[n]=from[n];t[n]=tgt[n]});
  const HK=["hd","ey"],hf={},ht={},bf={},bt={};Object.keys(f).forEach(n=>{if(HK.includes(n)){hf[n]=f[n];ht[n]=t[n]}else{bf[n]=f[n];bt[n]=t[n]}});
  if(Object.keys(ht).length)tl.fromTo(R.P,hf,Object.assign(ht,{duration:.38,ease:"power3.out",immediateRender:false,onUpdate:()=>draw(k)}),t0+.04);
  if(Object.keys(bt).length){tl.fromTo(R.P,{sq:0},{sq:.12,duration:.1,ease:"power2.out",yoyo:true,repeat:1,immediateRender:false,onUpdate:()=>draw(k)},t0+.06);tl.fromTo(R.P,bf,Object.assign(bt,{duration:lead+.25,ease:"back.out(1.2)",immediateRender:false,onUpdate:()=>draw(k)}),t0+.14)}
  base(tl,k,t0,d)}}
["idle","think","raise","spread","point","bow","lookup"].forEach(n=>ACT[n]=actHold(n));
ACT.sway=(tl,k,t0,d)=>{base(tl,k,t0,d);loop(tl,k,t0,d,"lean",-1.5,1.5,2.2)};
ACT.still=(tl,k,t0,d)=>{base(tl,k,t0,d,.5)};
function gait(d,dx,s,base){const v=Math.abs(dx)/Math.max(.3,d)/(s||1),T=Math.max(base*.85,Math.min(base*1.7,base*Math.sqrt(260/Math.max(40,v))));const n=Math.max(1,Math.round(d/T));
  const stride=Math.abs(dx)/(s||1)/n/2,A=Math.asin(Math.min(.6,stride/4/124))/D2R;return {n,w:Math.max(.22,Math.min(1.25,A/30))}}
ACT.walk=(tl,k,t0,d,dx,a)=>{const R=RIG[k];const g=gait(d,dx,a&&a[8],1.05);
  tl.fromTo(R.P,{ph:0,x:0,walk:0},{ph:g.n*2*Math.PI,x:dx,walk:g.w,duration:d,ease:"none",immediateRender:false,onUpdate:()=>draw(k)},t0);
  tl.fromTo(R.P,{lean:0},{lean:1.5,duration:.4,immediateRender:false,onUpdate:()=>draw(k)},t0);
  loop(tl,k,t0,d,"hs",-1,1,.5);blinks(tl,k,t0,d)};
ACT.fall=(tl,k,t0,d,dx,a)=>{const R=RIG[k];base(tl,k,t0,d*.45);const t1=t0+d*.45;
  tl.fromTo(R.P,{aL:-8,aR:8,eL:-6,eR:6,rot:0,hd:0},{aL:-120,aR:120,eL:-20,eR:20,rot:a[7],hd:-20,duration:.75,ease:"power3.in",immediateRender:false,onUpdate:()=>draw(k)},t1);
  const id=k.match(/m(\d+)x/)[1];tl.fromTo("#sh"+id,{x:0},{x:16,duration:.045,repeat:9,yoyo:true,ease:"none",immediateRender:false},t1+.75)};
ACT.lie=(tl,k,t0,d,dx,a)=>{const R=RIG[k];tl.set(R.P,{rot:a[7],aL:-100,aR:100,eL:-15,eR:15},t0);tl.call(()=>draw(k),null,t0+.001);blinks(tl,k,t0,d)};

// ----- v3 actions -----
ACT.run=(tl,k,t0,d,dx,a)=>{const R=RIG[k];const g=gait(d,dx,a&&a[8],.62),n=g.n;
  tl.fromTo(R.P,{ph:0,x:0,walk:0,bb:0},{ph:n*2*Math.PI,x:dx,walk:Math.max(.9,g.w*1.1),bb:3,duration:d,ease:"none",immediateRender:false,onUpdate:()=>draw(k)},t0);
  tl.fromTo(R.P,{lean:0,eL:-6,eR:6},{lean:6,eL:-70,eR:70,duration:.3,ease:"power2.out",immediateRender:false,onUpdate:()=>draw(k)},t0);loop(tl,k,t0,d,"cs",-2,2,.31);blinks(tl,k,t0,d)};
ACT.jump=(tl,k,t0,d,dx)=>{const R=RIG[k];base(tl,k,t0,d,.6);const t1=t0+Math.min(.5,d*.25);
  kf(tl,k,t1,[[.18,{sq:1,kL:40,kR:40,hL:20,hR:-20,aL:20,aR:-20},"power2.in"],[.06,{sq:-.6,kL:0,kR:0,hL:0,hR:0,aL:-160,aR:160},"power2.out"],[.5,{kL:30,kR:30,sq:0},"sine.inOut"],[.16,{sq:.8,kL:35,kR:35},"power2.in"],[.3,{sq:0,kL:0,kR:0,aL:-8,aR:8},"back.out(2)"]]);
  tl.fromTo(R.P,{jy:0},{jy:170,duration:.33,ease:"power2.out",yoyo:true,repeat:1,immediateRender:false,onUpdate:()=>draw(k)},t1+.22)};
ACT.kneel=(tl,k,t0,d)=>{kf(tl,k,t0+.05,[[.5,{kL:95,hL:-10,kR:10,hR:80,lean:8,hd:10,aL:-40,eL:-120,aR:40,eR:120},"power2.inOut"]]);base(tl,k,t0+.6,d-.6,.5)};
ACT.cheer=(tl,k,t0,d)=>{const R=RIG[k];base(tl,k,t0,d);tl.fromTo(R.P,{aL:-8,aR:8},{aL:-150,aR:150,duration:.3,ease:"back.out(2)",immediateRender:false,onUpdate:()=>draw(k)},t0+.1);
  tl.fromTo(R.P,{jy:0},{jy:38,duration:.22,ease:"power2.out",yoyo:true,repeat:Math.max(1,Math.floor((d-.4)/.22)),immediateRender:false,onUpdate:()=>draw(k)},t0+.2+kh(k)*.2)};
ACT.strike=(tl,k,t0,d)=>{base(tl,k,t0,d,.6);kf(tl,k,t0+.15,[[.32,{aR:-160,eR:-40,lean:-8,hd:-4},"power2.out"],[.1,{aR:110,eR:10,lean:7,hd:6},"power4.in"],[.5,{aR:60,eR:20,lean:2,hd:0},"power2.out"]])};
ACT.cower=(tl,k,t0,d)=>{kf(tl,k,t0+.05,[[.3,{lean:-5,aL:-140,eL:-120,aR:140,eR:120,hd:12,sq:.15},"power2.out"]]);loop(tl,k,t0+.3,d-.3,"wx",-3,3,.09)};
// lip-sync: mouth flaps on each spoken word, head nods on stressed words, hands gesture on long phrases
function talk(tl,k,words,t0,t1){let n=0;words.forEach(w=>{if(w.t<t0-.05||w.t>t1)return;const dur=Math.max(.09,Math.min(.4,w.e-w.t));const R=RIG[k];
  tl.fromTo(R.P,{mo:0},{mo:.55+((n*37)%40)/100,duration:dur*.45,ease:"power1.out",yoyo:true,repeat:1,immediateRender:false,onUpdate:()=>draw(k)},w.t);
  if(w.w.length>5&&n%3===0)tl.to(R.P,{hd:n%2?"+=3":"-=3",duration:.16,ease:"sine.inOut",yoyo:true,repeat:1,onUpdate:()=>draw(k)},w.t);n++})}
// asleep: eyes shut, head tilted, slow breathing
ACT.sleep=(tl,k,t0,d)=>{const R=RIG[k];startPose(k,{blink:1,hd:16,lean:-3,aL:-20,eL:-40,aR:20,eR:40});tl.fromTo(R.P,{blink:1,hd:16},{blink:1,hd:16,duration:.01,immediateRender:false,onUpdate:()=>draw(k)},t0);loop(tl,k,t0,d,"br",0,1.6,1.8)};

// ===== continuous acting: one character, many actions in one shot =====
// c.seq=[[t,act,{d,dx,p,hide}],...]  t = seconds from shot start. acts: walk, run, turn, look, pick, any POSES name,
// "nod", "shake", "roar". Position, pose and facing carry over from one action to the next.
const NEUT={aL:-8,eL:-6,aR:8,eR:6,lean:0,hd:0,kL:0,kR:0,hL:0,hR:0,ex:0,ey:0};
function runSeq(tl,k,t0,D,a){const R=RIG[k];const cur=Object.assign({},BASEP,R.P0||{});let x=0,fc=1;
  const up=()=>draw(k);
  const to=(t,pr,d,ease)=>{const f={},tt={};Object.keys(pr).forEach(n=>{f[n]=cur[n]??BASEP[n]??0;tt[n]=pr[n]});Object.assign(tt,{duration:d,ease:ease||"power2.inOut",immediateRender:false,onUpdate:up});tl.fromTo(R.P,f,tt,t);Object.assign(cur,pr)};
  base(tl,k,t0,D,.8);blinks(tl,k,t0,D);
  const turn=(t)=>{to(t,{ex:-6},.12,"power2.out");tl.fromTo(R.P,{fc:fc},{fc:-fc,duration:.3,ease:"power2.inOut",immediateRender:false,onUpdate:up},t+.06);fc=-fc;cur.fc=fc;to(t+.3,{ex:0},.18)};
  if(a.seq.some(s=>s[1]==="pick"))tl.set("#"+k+"-IR",{opacity:0},t0);
  a.seq.forEach(([ts,act,o])=>{o=o||{};const t=t0+ts,d=o.d||(act==="walk"||act==="run"?1.5:.5);
    if(act==="walk"||act==="run"){const dx=o.dx||0,want=dx<0?-1:1;let tw=t;
      if(R.fl*fc!==want&&dx){turn(t);tw=t+.22}
      const run=act==="run",g=gait(d,dx,a.s,run?.62:1.05),amp=run?Math.max(.9,g.w*1.1):g.w,ramp=Math.min(.3,d*.25);
      to(tw,Object.assign({},NEUT,{lean:run?6:1.5,eL:run?-70:-6,eR:run?70:6},o.p||{}),.3);
      tl.fromTo(R.P,{ph:0},{ph:g.n*2*Math.PI,duration:d,ease:"none",immediateRender:false,onUpdate:up},tw);
      tl.fromTo(R.P,{walk:0},{walk:amp,duration:ramp,ease:"power1.out",immediateRender:false,onUpdate:up},tw);
      tl.fromTo(R.P,{walk:amp},{walk:0,duration:ramp,ease:"power1.in",immediateRender:false,onUpdate:up},tw+d-ramp);
      tl.fromTo(R.P,{x:x},{x:x+dx,duration:d,ease:"power1.inOut",immediateRender:false,onUpdate:up},tw);
      if(run){tl.fromTo(R.P,{bb:0},{bb:3,duration:ramp,immediateRender:false,onUpdate:up},tw);tl.to(R.P,{bb:0,duration:ramp,onUpdate:up},tw+d-ramp)}
      x+=dx;to(tw+d-.05,{lean:0,eL:-6,eR:6},.3,"power2.out");
      // weight settles onto the feet when the walk stops
      tl.fromTo(R.P,{sq:0},{sq:.1,duration:.1,ease:"power2.out",yoyo:true,repeat:1,immediateRender:false,onUpdate:up},tw+d-.04);return}
    if(act==="turn"){turn(t);return}
    if(act==="look"){to(t,{ex:(o.dir||1)*9,hd:(o.hd??0)},o.d||.3,"power2.out");return}
    if(act==="nod"){tl.fromTo(R.P,{hd:cur.hd},{hd:cur.hd+9,duration:.16,ease:"sine.inOut",yoyo:true,repeat:3,immediateRender:false,onUpdate:up},t);return}
    if(act==="shake"){tl.fromTo(R.P,{ex:cur.ex-7},{ex:cur.ex+7,duration:.15,ease:"sine.inOut",yoyo:true,repeat:3,immediateRender:false,onUpdate:up},t);return}
    if(act==="face"){to(t,o.p||{},o.d||.35,"power2.out");return}
    if(act==="pick"){to(t,{lean:24,hd:12,aR:35,eR:12,kL:26,kR:26,hL:-8,hR:-8},.42,"power2.inOut");
      if(o.hide)tl.set(o.hide,{opacity:0},t+.42);tl.set("#"+k+"-IR",{opacity:1},t+.42);
      to(t+.5,Object.assign({lean:0,hd:-2,kL:0,kR:0,hL:0,hR:0},POSES.hold,o.p||{}),.45,"back.out(1.4)");return}
    if(act==="cheer"){to(t,Object.assign({},NEUT,POSES.raise,o.p||{}),.3,"back.out(2)");tl.fromTo(R.P,{jy:0},{jy:40,duration:.22,ease:"power2.out",yoyo:true,repeat:Math.max(1,Math.floor((d-.3)/.22)),immediateRender:false,onUpdate:up},t+.15);return}
    if(act==="pace"){return}
    const pose=Object.assign({},NEUT,POSES[act]||{},o.p||{});
    tl.fromTo(R.P,{sq:0},{sq:.08,duration:.1,ease:"power2.out",yoyo:true,repeat:1,immediateRender:false,onUpdate:up},t);
    const near={},far={},rest={};Object.keys(pose).forEach(n=>{(n==='aR'||n==='eR'?near:n==='aL'||n==='eL'?far:rest)[n]=pose[n]});
    to(t+.04,rest,d,o.ease||"back.out(1.25)");to(t+.04,near,d,o.ease||"back.out(1.25)");to(t+.09,far,d*1.08,o.ease||"back.out(1.25)");
    if(act==="wave")tl.fromTo(R.P,{eR:10},{eR:55,duration:.22,ease:"sine.inOut",yoyo:true,repeat:Math.max(1,Math.floor((o.hold||1.2)/.22)),immediateRender:false,onUpdate:up},t+d);
  })}
