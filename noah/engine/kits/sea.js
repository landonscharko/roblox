// --- sea kit
const WAVEP=(y,amp,len,off=0)=>{let d=`M-700 2600 L-700 ${y}`;for(let x=-700;x<=1800;x+=len)d+=` Q${x+len/4} ${y-amp} ${x+len/2} ${y} T${x+len} ${y}`;return d+` L1800 2600Z`};
const SEA=(id,y,c1,c2,calm)=>`<g class="wv${id}"><path d="${WAVEP(y,calm?14:60,calm?300:260)}" fill="${c1}" stroke="#131313" stroke-width="7"/></g>`;
const SEAFG=(id,y,c,calm)=>`<g class="wf${id}"><path d="${WAVEP(y,calm?12:46,calm?260:200)}" fill="${c}" stroke="#131313" stroke-width="7"/>${calm?"":[0,1,2,3,4,5].map(i=>`<path d="M${-100+i*230} ${y+2} q30 -36 70 -10" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`).join("")}</g>`;
const BOAT=(x,y,s,id,inner="",ns)=>`<g id="bt${id}" transform="translate(${x},${y}) scale(${s})">${ns?"":`<path d="M0 -40 L0 -560" stroke="#131313" stroke-width="16"/><path d="M14 -540 L260 -120 L14 -120Z" fill="#fff3d6" ${S6(7)}/>`}${inner}<path d="M-330 -60 L330 -60 L250 70 L-250 70Z" fill="#a0602c" ${S6(8)}/><path d="M-300 -20 L300 -20" stroke="#6b3d1a" stroke-width="8"/></g>`;
const RAIN=()=>{let o="";for(let i=0;i<60;i++)o+=`<line class="rn" x1="${-100+i*22}" y1="${(i*97)%1900-200}" x2="${-120+i*22}" y2="${(i*97)%1900-140}" stroke="#cfe6ff" stroke-opacity=".7" stroke-width="5" stroke-linecap="round"/>`;return o};
const rain=(id,t0,d)=>`tl.fromTo("#sh${id} .rn",{y:-60,x:0},{y:120,x:-30,duration:.18,repeat:${Math.ceil((d+OV)/.18)},ease:"none",immediateRender:false},${RN(t0)});`;
const waves=(id,t0,d,amp=60)=>`tl.fromTo("#sh${id} .wv${id}",{x:0,y:0},{x:-130,y:${amp*.3},duration:.9,yoyo:true,repeat:${Math.ceil((d+OV)/.9)},ease:"sine.inOut",immediateRender:false},${RN(t0)});tl.fromTo("#sh${id} .wf${id}",{x:-100,y:0},{x:0,y:${-amp*.25},duration:.7,yoyo:true,repeat:${Math.ceil((d+OV)/.7)},ease:"sine.inOut",immediateRender:false},${RN(t0)});`;
const rock=(id,t0,d,o)=>`tl.fromTo("#bt${id}",{rotation:-5,svgOrigin:"${o}"},{rotation:5,duration:.8,yoyo:true,repeat:${Math.ceil((d+OV)/.8)},ease:"sine.inOut",immediateRender:false},${RN(t0)});`;
const bolt=(id,t,x=780)=>(EV.boom.push(RN(t)),`tl.fromTo("#bo${id}",{opacity:1},{opacity:0,duration:.35,ease:"steps(3)",immediateRender:false},${RN(t)});tl.fromTo("#flash",{opacity:.7},{opacity:0,duration:.3,ease:"none",immediateRender:false},${RN(t)});`);
const BOLT=(id,x)=>`<path id="bo${id}" opacity="0" d="M${x} -100 L${x-60} 300 L${x+10} 300 L${x-70} 700 L${x+90} 200 L${x+10} 200 L${x+70} -100Z" fill="#fff36b" ${S6(6)}/>`;
const PB={
storm:(id)=>`<rect ${BIG} fill="${grad("#0b1d4a","#2a5d8f")}"/>`+`<circle cx="820" cy="320" r="80" fill="#e8f0ff" opacity=".85"/>`+[[200,260,1.3],[700,380,1.1],[1000,180,1]].map(([x,y,s])=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M-160 40 Q-170 -30 -90 -30 Q-70 -110 20 -90 Q90 -140 140 -50 Q220 -50 200 40Z" fill="#41506e" ${S6(6)}/></g>`).join(""),
dawn:(id)=>`<rect ${BIG} fill="${grad("#ff9a5a","#ffe1a8")}"/>`+SUN(540,900,150)+CLOUD(200,400,.8)+CLOUD(860,300,.7),
};
const STORMBG=(id,seaY=1300)=>SEA(id,seaY,"#1f6f8b")+BOLT(id,800);
const HALOJ=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${rad("#fff8c6","rgba(255,248,198,0)")}" opacity=".85"/>`;
