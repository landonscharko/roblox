// Daniel in the Lions' Den (Daniel 6). Vertical TikTok, toon style, continuous scenes:
// each shot runs across several narration beats with characters acting in sequence and a keyframed camera.
const TY={DA:{col:"#2f6db5",col2:"#f1c40f",sash:1,beard:1,hair:"#3a2618",robe:1,skin:"#c58353"},
 KG:{col:"#6a2c91",col2:"#f1c40f",sash:1,beard:1,hair:"#1e1712",robe:1,crown:1,skin:"#d99a6c"},
 O1:{col:"#2a7a5a",hair:"#1e1712",beard:1,robe:1,belt:1,skin:"#a86b42"},
 O2:{col:"#9a3b2b",hair:"#2b1d14",beard:1,robe:1,belt:1,skin:"#d99a6c"},
 SG:{col:"#7a5a3a",helmet:1,belt:1,armor:1}};
const T=(t,x,o={})=>Object.assign({t,x,y:1640,s:1.35},o);
const at=(i,f)=>ST(i)+(EN(i)-ST(i))*f;
// SC(i0,f0,i1,f1, r=>shot): one continuous shot from beat i0 (fraction f0) to beat i1 (fraction f1);
// r(i,f) gives the time of beat i fraction f in seconds from the shot's start.
const SC=(i0,f0,i1,f1,fn)=>{const s=at(i0,f0),r=(i,f)=>RN(Math.max(0,at(i,f)-s));SH.push([i0,f0,1,Object.assign({to:[i1,f1]},fn(r))])};
const WIDE=`x="-1500" y="-800" width="4100" height="3800"`;
const SCROLL=`<rect x="-12" y="-56" width="24" height="112" rx="10" fill="#f3e2b3" stroke="#2a1c14" stroke-width="4"/><rect x="-16" y="-62" width="32" height="12" rx="5" fill="#8c5a3c"/><rect x="-16" y="50" width="32" height="12" rx="5" fill="#8c5a3c"/>`;
const TORCH=(x,y)=>`<rect x="${x-9}" y="${y}" width="18" height="70" fill="#6b4a2a" ${S6(4)}/><g class="fl"><path d="M${x} ${y-70} Q${x+30} ${y-30} ${x+16} ${y} L${x-16} ${y} Q${x-30} ${y-30} ${x} ${y-70}Z" fill="#ff9f1c" ${S6(4)}/><path d="M${x} ${y-40} Q${x+12} ${y-18} ${x+6} ${y} L${x-6} ${y} Q${x-12} ${y-18} ${x} ${y-40}Z" fill="#ffe066"/></g>${glow(x,y-30,170,"#ffb347",.45)}`;
// --- original cartoon lion: body breathes, tail swishes, head turns, jaw opens to roar ---
let LN=0;
const LION=(x,y,s,fl,o={})=>{const n=++LN,f=fl?-1:1,cl=o.calm;
 return `<g transform="translate(${x},${y}) scale(${s*f},${s})"><ellipse cx="0" cy="6" rx="190" ry="22" fill="url(#cshadow)"/>
 <g id="lt${n}"><path d="M-150 -90 Q-240 -110 -250 -190" fill="none" stroke="#2a1c14" stroke-width="20" stroke-linecap="round"/><path d="M-150 -90 Q-240 -110 -250 -190" fill="none" stroke="#d9a04f" stroke-width="11" stroke-linecap="round"/><ellipse cx="-252" cy="-200" rx="20" ry="26" fill="#8a4b1c" ${S6(4)}/></g>
 <g class="lb">${cl?`<ellipse cx="-10" cy="-60" rx="175" ry="62" fill="#e0a959" ${S6(6)}/><ellipse cx="90" cy="-14" rx="70" ry="22" fill="#d9a04f" ${S6(5)}/><ellipse cx="-110" cy="-14" rx="64" ry="22" fill="#d9a04f" ${S6(5)}/>`:
 `<path d="M-120 -20 L-126 -2 L-92 -2 L-90 -40 M80 -20 L78 -2 L112 -2 L110 -40" fill="#d9a04f" ${S6(6)}/><ellipse cx="-10" cy="-100" rx="165" ry="72" fill="#e0a959" ${S6(6)}/><path d="M-120 -60 L-124 -2 L-88 -2 L-84 -60 M70 -60 L68 -2 L104 -2 L106 -60" fill="#e0a959" ${S6(6)}/>`}
 <path d="M-120 -120 Q-10 -150 100 -120" fill="none" stroke="#f2c27a" stroke-width="12" opacity=".6"/></g>
 <g id="lh${n}" transform="translate(${cl?150:150},${cl?-80:-150})"><g id="lhi${n}">
 ${[...Array(14)].map((_,i)=>{const a=i/14*Math.PI*2;return `<circle cx="${(Math.cos(a)*78).toFixed(1)}" cy="${(Math.sin(a)*82).toFixed(1)}" r="38" fill="#a8551e" ${S6(5)}/>`}).join("")}
 <circle r="86" fill="#a8551e"/><ellipse cx="-50" cy="-62" rx="18" ry="16" fill="#e0a959" ${S6(5)}/><ellipse cx="50" cy="-62" rx="18" ry="16" fill="#e0a959" ${S6(5)}/>
 <ellipse cx="6" cy="0" rx="60" ry="66" fill="#e8b468" ${S6(5)}/>
 ${cl?`<path d="M-26 -14 Q-16 -8 -6 -14 M14 -14 Q24 -8 34 -14" fill="none" stroke="#2a1c14" stroke-width="5" stroke-linecap="round"/>`:`<ellipse cx="-16" cy="-16" rx="7" ry="9" fill="#1d1410"/><ellipse cx="26" cy="-16" rx="7" ry="9" fill="#1d1410"/><path d="M-30 -32 L-4 -26 M40 -32 L14 -26" stroke="#5a2a10" stroke-width="6" stroke-linecap="round"/>`}
 <ellipse cx="10" cy="26" rx="34" ry="24" fill="#f6dcae" ${S6(4)}/><path d="M0 12 L20 12 L10 24Z" fill="#3a1d10"/>
 <g id="lm${n}" transform="translate(10,40)"><path d="M-22 0 Q0 ${cl?6:30} 22 0 Q0 ${cl?4:12} -22 0Z" fill="#5a1e1a" ${S6(4)}/>${cl?"":`<path d="M-14 2 L-10 12 L-6 3 M6 3 L10 12 L14 2" fill="#fff"/>`}</g></g></g></g>`};
const LIONJS=(n,t0,d,o={})=>{let s=`tl.fromTo("#lt${n}",{rotation:-8,transformOrigin:"100% 100%"},{rotation:10,duration:${(1.1+n*.13).toFixed(2)},ease:"sine.inOut",yoyo:true,repeat:${Math.ceil(d/1.1)+1},immediateRender:false},${RN(t0)});`;
 s+=`tl.fromTo("#lhi${n}",{rotation:-3,y:0,transformOrigin:"50% 60%"},{rotation:3,y:4,duration:${(1.7+n*.2).toFixed(2)},ease:"sine.inOut",yoyo:true,repeat:${Math.ceil(d/1.7)+1},immediateRender:false},${RN(t0)});`;
 (o.roar||[]).forEach(t=>{EV.boom.push(RN(t0+t));s+=`tl.fromTo("#lm${n}",{scaleY:1,scaleX:1,transformOrigin:"50% 0%"},{scaleY:2.6,scaleX:1.35,duration:.18,ease:"power2.out",immediateRender:false},${RN(t0+t)});tl.to("#lm${n}",{scaleY:1,scaleX:1,duration:.5,ease:"power2.inOut"},${RN(t0+t+.7)});tl.fromTo("#lh${n}",{x:"+=0"},{x:"+=14",duration:.08,yoyo:true,repeat:5,ease:"none",immediateRender:false},${RN(t0+t+.1)});`});return s};
const LIFE=(id,t0,d)=>flick(id,t0,d)+`tl.fromTo("#sh${id} .ban",{rotation:-2.5,transformOrigin:"50% 0%"},{rotation:2.5,duration:1.9,ease:"sine.inOut",yoyo:true,repeat:${Math.ceil(d/1.9)+1},stagger:.3,immediateRender:false},${RN(t0)});`;
const HIDE=(sel,t)=>`tl.set("${sel}",{opacity:0},${RN(t)});`,SHOW=(sel,t,d=.3)=>`tl.fromTo("${sel}",{opacity:0},{opacity:1,duration:${d},immediateRender:false},${RN(t)});`;
// --- wide sets (drawn wider than the frame so the camera can travel) ---
JB.dpal=id=>`<rect ${WIDE} fill="${grad("#ffcf7a","#f29a5c")}"/>`+[-4,-3,-2,-1,0,1,2,3,4,5].map(i=>{const x=i*340;return `<rect x="${x-55}" y="360" width="110" height="1320" fill="#fff0d0" ${S6(7)}/><path d="M${x-30} 400 L${x-30} 1650" stroke="#e8d4a8" stroke-width="12"/><rect x="${x-80}" y="330" width="160" height="50" fill="#d4a24c" ${S6(6)}/><rect x="${x-80}" y="1650" width="160" height="40" fill="#d4a24c" ${S6(6)}/>`+(i%2?`<g class="ban"><path d="M${x+110} 420 L${x+110} 900 L${x+170} 840 L${x+230} 900 L${x+230} 420Z" fill="#c0392b" ${S6(6)}/><circle cx="${x+170}" cy="600" r="26" fill="#f1c40f" ${S6(4)}/></g>`:TORCH(x+170,1050))}).join("")+
 `<rect x="-1500" y="1690" width="4100" height="1400" fill="#c98d5a"/>`+[...Array(14)].map((_,i)=>`<path d="M${-1500+i*300} 1690 L${-1700+i*300} 2600" stroke="#b07a48" stroke-width="5"/>`).join("")+`<path d="M-1500 1800 L2600 1800 M-1500 1960 L2600 1960" stroke="#b07a48" stroke-width="5"/><rect x="420" y="1690" width="1500" height="900" fill="#b02a3a" opacity=".9"/>`+
 `<g><rect x="1060" y="1120" width="260" height="560" rx="24" fill="#e2b13c" ${S6(7)}/><circle cx="1190" cy="1110" r="46" fill="#f1c40f" ${S6(6)}/><rect x="1030" y="1480" width="320" height="210" rx="16" fill="#c0392b" ${S6(7)}/></g>`;
JB.dhouse=id=>`<rect ${WIDE} fill="#e8cfa0"/><path d="M-1500 640 L2600 640" stroke="#cdb07c" stroke-width="10"/>`+[...Array(9)].map((_,i)=>`<path d="M${-1200+i*420} 700 l40 -20 M${-1000+i*420} 1300 l50 -14" stroke="#cdb07c" stroke-width="6"/>`).join("")+
 `<rect x="-560" y="760" width="380" height="940" fill="${grad("#9fd8ff","#ffe7b0")}" ${S6(8)}/><rect x="-560" y="1500" width="380" height="200" fill="#e9c46a"/><rect x="-600" y="720" width="460" height="60" fill="#8c5a3c" ${S6(6)}/>`+
 `<rect x="760" y="720" width="440" height="460" fill="${grad("#7ec8ff","#ffd59a")}" ${S6(8)}/><g opacity=".85"><circle cx="980" cy="1080" r="70" fill="#f6e3b4" ${S6(4)}/><rect x="850" y="1060" width="80" height="120" fill="#f1dcae" ${S6(4)}/><rect x="1030" y="1040" width="110" height="140" fill="#efd5a0" ${S6(4)}/><path d="M980 1010 L980 980" stroke="#2a1c14" stroke-width="4"/></g>`+
 `<g id="shL${id}"><rect x="760" y="720" width="220" height="460" fill="#8c5a3c" ${S6(6)}/><path d="M790 760 L950 760 M790 860 L950 860 M790 960 L950 960 M790 1060 L950 1060" stroke="#6b4a2a" stroke-width="8"/></g><g id="shR${id}"><rect x="980" y="720" width="220" height="460" fill="#8c5a3c" ${S6(6)}/><path d="M1010 760 L1170 760 M1010 860 L1170 860 M1010 960 L1170 960 M1010 1060 L1170 1060" stroke="#6b4a2a" stroke-width="8"/></g><rect x="740" y="1170" width="480" height="40" fill="#6b4a2a" ${S6(6)}/>`+
 `<rect x="-1500" y="1690" width="4100" height="1400" fill="#a87a4c"/><path d="M-1500 1700 L2600 1700" stroke="#7a5532" stroke-width="10"/><ellipse cx="700" cy="1780" rx="300" ry="40" fill="#c0392b" opacity=".85"/><rect x="200" y="1380" width="180" height="300" rx="20" fill="#d9a05b" ${S6(6)}/><ellipse cx="290" cy="1380" rx="90" ry="26" fill="#b07a48" ${S6(5)}/>`;
const DEN=(sky,dark)=>`<rect ${WIDE} fill="${sky}"/>`+`<path d="M-1500 980 L150 980 Q160 940 300 950 L780 950 Q920 940 930 980 L2600 980 L2600 3000 L-1500 3000Z" fill="#c49a68"/><path d="M-1500 1000 L120 1000 M960 1000 L2600 1000" stroke="#7fae4a" stroke-width="26"/>`+[...Array(8)].map((_,i)=>`<path d="M${i%2?-1500:960} ${1200+i*160} L${i%2?110:2600} ${1200+i*160}" stroke="#ab8456" stroke-width="10" opacity=".7"/>`).join("")+
 `<path d="M150 980 L80 2400 L1000 2400 L930 980Z" fill="${grad("#1e1610","#3a2c1e")}" ${S6(8)}/>`+[...Array(9)].map((_,i)=>`<ellipse cx="${180+(i*97)%700}" cy="${1150+i*130}" rx="${50+(i%3)*20}" ry="28" fill="#2c2117" ${S6(4)}/>`).join("")+
 `<rect x="-1500" y="2390" width="4100" height="600" fill="#6a5238"/>`+(dark?`<rect x="80" y="980" width="920" height="1420" fill="#0b0a1e" opacity="${dark}"/>`:"");
JB.dden=id=>DEN(grad("#ff9a62","#6a4c93"),.35);
JB.dnight=id=>`<rect ${WIDE} fill="#120f2e"/>`+DEN("#120f2e",.0).slice(`<rect ${WIDE} fill="#120f2e"/>`.length);
JB.ddawn=id=>DEN(grad("#ffd27a","#ff8f6b"),.12);
JB.dpit=id=>`<rect ${WIDE} fill="#3a2c1e"/>`+[...Array(16)].map((_,i)=>`<ellipse cx="${-300+(i*173)%1700}" cy="${300+(i*211)%1500}" rx="${70+(i%3)*30}" ry="40" fill="#4a3826" ${S6(4)}/>`).join("")+`<rect x="-1500" y="1680" width="4100" height="1400" fill="#5a4630"/><path d="M-1500 1680 L2600 1680" stroke="#2a1c14" stroke-width="8"/>`;
const NIGHT=`<rect x="-1500" y="-800" width="4100" height="3800" fill="#0a0f2e" opacity=".52"/>`;

// ===== 0. HOOK: a lion roars in your face, then the camera pulls back to a man calmly praying among lions =====
SC(0,0,0,1,r=>({bg:"dpit",amb:"motes",light:"none",
 ex:id=>`<g id="beam${id}">${glow(540,200,700,"#fff2c0",.5)}<path d="M380 -200 L700 -200 L900 1700 L180 1700Z" fill="#fff6d0" opacity=".18"/></g>`+LION(880,1720,1.1,1)+LION(170,1730,.95,0,{calm:1}),
 c:[T("DA",500,{s:1.3,y:1700,seq:[[0,"kneelpray",{d:.6}]],o:{mood:"n"}})],
 fx:(id,t0,d)=>LIONJS(LN-1,t0,d,{roar:[.15,2.7]})+LIONJS(LN,t0,d)+sh(id,t0+.2,6,10),
 camk:[[0,{cx:700,cy:1540,s:2.2}],[.9,{cx:690,cy:1520,s:2.05},"power1.out"],[r(0,.55),{cx:560,cy:1300,s:1.05},"power3.inOut"],[r(0,1),{cx:540,cy:1260,s:1.12}]]}));
// ===== 1-2. PALACE (one shot): Daniel walks in and bows to King Darius; camera drifts to two jealous officials who
// whisper, then march to the king with a scroll while Daniel leaves =====
SC(1,0,2,1,r=>({bg:"dpal",amb:"motes",light:"none",tr:"whip",
 c:[T("DA",-200,{s:1.25,seq:[[0,"walk",{dx:760,d:2.3}],[2.4,"bow",{d:.5}],[3.2,"idle"],[r(2,.1),"walk",{dx:900,d:2.2}]],talk:false}),
  T("KG",1190,{s:1.35,flip:1,seq:[[0,"idle"],[2.3,"face",{p:{sm:.8}}],[2.6,"nod"],[3.2,"spread",{p:{sm:.8}}],[r(2,.55),"idle",{p:{sm:0,bw:.4}}],[r(2,.82),"reach",{d:.4}]]}),
  T("O1",-760,{s:1.2,o:{itemR:SCROLL},seq:[[0,"idle"],[r(1,.6),"face",{p:{bw:-1,sm:-.5}}],[r(2,.08),"look",{dir:1}],[r(2,.18),"point",{p:{bw:-1}}],[r(2,.42),"walk",{dx:1420,d:2.4}],[r(2,.42)+2.5,"reach",{p:{bw:-.6,sm:.6}}]]}),
  T("O2",-520,{s:1.2,flip:1,seq:[[0,"idle"],[r(1,.6),"face",{p:{bw:-1,sm:-.4}}],[r(2,.15),"nod"],[r(2,.42),"walk",{dx:1340,d:2.4}],[r(2,.42)+2.5,"face",{p:{sm:.7,bw:-.8}}]]})],
 fx:(id,t0,d)=>LIFE(id,t0,d),
 camk:[[0,{cx:120,cy:1250,s:1.12}],[2.3,{cx:620,cy:1250,s:1.15}],[r(1,.95),{cx:880,cy:1230,s:1.2}],[r(2,.25),{cx:-560,cy:1250,s:1.3}],[r(2,.48),{cx:-560,cy:1250,s:1.32},"none"],[r(2,1),{cx:850,cy:1230,s:1.05}]]}));
// ===== 3. THE LAW: a sealed decree, close =====
SC(3,0,3,1,r=>({bg:"dpal",amb:"motes",light:"none",tr:"zoom",
 ex:id=>`<g id="dc${id}"><rect x="140" y="760" width="800" height="900" rx="20" fill="#f3e2b3" ${S6(8)}/><rect x="110" y="720" width="860" height="70" rx="30" fill="#c98d3a" ${S6(7)}/><rect x="110" y="1630" width="860" height="70" rx="30" fill="#c98d3a" ${S6(7)}/>`+TX(540,920,"BY ORDER",92,"#5a2a10")+TX(540,1030,"OF THE KING",92,"#5a2a10")+TX(540,1180,"30 DAYS",120,"#c0392b")+TX(540,1310,"PRAY ONLY",76,"#5a2a10")+TX(540,1400,"TO THE KING",76,"#5a2a10")+`<g id="seal${id}"><circle cx="760" cy="1540" r="78" fill="#c0392b" ${S6(6)}/><circle cx="760" cy="1540" r="48" fill="none" stroke="#8a1c24" stroke-width="8"/></g></g>`,
 fx:(id,t0,d)=>`tl.fromTo("#dc${id}",{scaleY:.05,transformOrigin:"50% 50%"},{scaleY:1,duration:.45,ease:"back.out(1.6)",immediateRender:false},${RN(t0+.05)});`+pop(`#seal${id}`,t0+r(3,.62)),
 call:{t:"THROWN TO THE LIONS",at:.72,c:"#e63946"},
 camk:[[0,{cx:540,cy:1200,s:1.0}],[r(3,1),{cx:560,cy:1250,s:1.14}]]}));
// ===== 4-5. DANIEL'S HOUSE (one shot): he walks home, opens the shutters, kneels and prays; the camera finds the
// officials watching from the doorway =====
SC(4,0,5,1,r=>({bg:"dhouse",amb:"motes",light:"none",tr:"whip",
 ex:id=>`<g id="beam${id}" opacity="0"><path d="M760 720 L1200 720 L700 1800 L120 1800Z" fill="#fff4c8" opacity=".35"/></g>`,
 c:[T("DA",-420,{s:1.3,seq:[[0,"walk",{dx:1000,d:2.4}],[r(4,.48),"reach",{d:.35}],[r(4,.62),"kneelpray",{d:.6}],[r(5,.5),"face",{p:{hd:14}}]]}),
  T("O1",-470,{s:1.15,y:1700,seq:[[0,"idle"],[r(5,0),"look",{dir:1}],[r(5,.25),"face",{p:{sm:.7,bw:-1}}]]}),
  T("O2",-300,{s:1.15,y:1710,seq:[[0,"idle"],[r(5,.1),"point",{p:{sm:.7,bw:-1}}]]})],
 fx:(id,t0,d)=>{const o=t0+r(4,.55);return `tl.fromTo("#shL${id}",{scaleX:1,transformOrigin:"0% 0%"},{scaleX:.12,transformOrigin:"0% 0%",duration:.4,ease:"power2.out",immediateRender:false},${RN(o)});tl.fromTo("#shR${id}",{scaleX:1,transformOrigin:"100% 0%"},{scaleX:.12,transformOrigin:"100% 0%",duration:.4,ease:"power2.out",immediateRender:false},${RN(o)});`+SHOW(`#beam${id}`,o+.2,.8)+HIDE(`#m${id}x1-w`,t0)+HIDE(`#m${id}x2-w`,t0)+SHOW(`#m${id}x1-w`,t0+r(5,0)-.05,.25)+SHOW(`#m${id}x2-w`,t0+r(5,0),.25)},
 camk:[[0,{cx:-120,cy:1230,s:1.12}],[2.4,{cx:600,cy:1250,s:1.15}],[r(4,.6),{cx:760,cy:1200,s:1.2}],[r(4,1),{cx:720,cy:1300,s:1.38},"power1.inOut"],[r(5,.3),{cx:-380,cy:1250,s:1.4},"power3.inOut"],[r(5,1),{cx:-330,cy:1260,s:1.5}]]}));
// ===== 6. The king, heartbroken =====
SC(6,0,6,1,r=>({bg:"dpal",amb:"motes",light:"none",tr:"zoom",fg:id=>NIGHT,
 c:[T("KG",600,{s:1.4,seq:[[0,"idle",{p:{bw:.9,sm:-.9}}],[r(6,.3),"headhold",{p:{bw:1,sm:-1}}],[r(6,.7),"shake"]],o:{mood:"sad"}})],
 fx:(id,t0,d)=>LIFE(id,t0,d),
 camk:[[0,{cx:600,cy:1200,s:1.2}],[r(6,1),{cx:600,cy:1150,s:1.5}]]}));
// ===== 7. INTO THE DEN: Daniel looks up as the stone seals the light; lions circle =====
SC(7,0,7,1,r=>({bg:"dnight",amb:"motes",light:"none",tr:"whip",
 ex:id=>`<g id="lt0${id}">${glow(540,950,420,"#ffcf8a",.55)}</g>`+LION(220,2380,.95,0)+LION(880,2370,.95,1)+`<g id="stn${id}"><ellipse cx="540" cy="950" rx="330" ry="70" fill="#8a8a86" ${S6(8)}/><path d="M300 940 Q540 900 780 940" fill="none" stroke="#6f6f6b" stroke-width="10"/></g>`,
 c:[T("DA",540,{s:1.15,y:2380,seq:[[0,"lookup",{p:{bw:.6}}],[r(7,.65),"kneelpray",{d:.6}]]})],
 fx:(id,t0,d)=>`tl.fromTo("#stn${id}",{x:-900},{x:0,duration:${RN(Math.max(.8,r(7,.55)))},ease:"power2.inOut",immediateRender:false},${RN(t0+.2)});tl.fromTo("#lt0${id}",{opacity:1},{opacity:.12,duration:.5,immediateRender:false},${RN(t0+.2+Math.max(.8,r(7,.55))-.3)});`+LIONJS(LN-1,t0,d,{roar:[r(7,.6)]})+LIONJS(LN,t0,d)+(EV.boom.push(RN(t0+.2+Math.max(.8,r(7,.55)))),"")+sh(id,t0+.2+Math.max(.8,r(7,.55)),5,10),
 camk:[[0,{cx:540,cy:1050,s:1.15}],[r(7,.5),{cx:540,cy:1150,s:1.05}],[r(7,1),{cx:540,cy:2000,s:1.05}]]}));
// ===== 8. THE KING CAN'T SLEEP: he paces his room at night =====
SC(8,0,8,1,r=>({bg:"dpal",amb:"stars",light:"none",tr:"cut",fg:id=>NIGHT,
 c:[T("KG",250,{s:1.3,o:{mood:"sad"},seq:[[0,"walk",{dx:520,d:1.5}],[1.55,"walk",{dx:-520,d:1.5}],[3.1,"headhold",{p:{bw:1}}]]})],
 fx:(id,t0,d)=>LIFE(id,t0,d)+`tl.fromTo("#mn${id}",{opacity:.7},{opacity:1,duration:1.2,yoyo:true,repeat:3,immediateRender:false},${RN(t0)});`,
 ex:id=>`<g id="mn${id}">${glow(900,600,260,"#bcd2ff",.6)}<circle cx="900" cy="600" r="70" fill="#f4f1d0" ${S6(5)}/></g>`,
 camk:[[0,{cx:300,cy:1250,s:1.2}],[1.5,{cx:720,cy:1250,s:1.2}],[3.0,{cx:300,cy:1250,s:1.2}],[r(8,1),{cx:330,cy:1200,s:1.4}]]}));
// ===== 9-10. DAWN (one shot): the king runs to the den and shouts; the camera cranes down into the pit where Daniel
// stands unharmed between sleeping lions, an angel's light above him =====
SC(9,0,10,1,r=>({bg:"ddawn",amb:"motes",light:"none",tr:"zoom",
 ex:id=>LION(230,2380,.95,0,{calm:1})+LION(860,2380,.95,1,{calm:1})+`<g id="ang${id}" opacity="0">${glow(540,1700,520,"#fffbe0",.9)}<ellipse cx="420" cy="1700" rx="120" ry="60" fill="#fffdf2" opacity=".85" transform="rotate(-25 420 1700)"/><ellipse cx="660" cy="1700" rx="120" ry="60" fill="#fffdf2" opacity=".85" transform="rotate(25 660 1700)"/><path d="M490 1660 L590 1660 L640 1900 L440 1900Z" fill="#fffef7" opacity=".9"/><circle cx="540" cy="1620" r="44" fill="#fffef7" opacity=".95"/></g>`+`<g id="stn${id}"><ellipse cx="540" cy="950" rx="330" ry="70" fill="#8a8a86" ${S6(8)}/></g>`,
 c:[T("KG",-650,{s:1.15,y:975,seq:[[0,"run",{dx:780,d:1.3}],[1.4,"shout",{p:{bw:1}}],[r(9,.95),"lookup"]],talk:[[r(9,.5),r(10,0)]]}),
  T("SG",-200,{s:1.05,y:975,seq:[[0,"idle"],[.9,"reach",{d:.4}]]}),
  T("DA",540,{s:1.15,y:2380,seq:[[0,"kneelpray"],[r(10,0)-.2,"idle",{p:{sm:.7}}],[r(10,.15),"spread",{p:{sm:.8}}]],talk:[[r(10,.2),r(10,1)+.3]]})],
 fx:(id,t0,d)=>`tl.fromTo("#stn${id}",{x:0},{x:780,duration:.9,ease:"power2.inOut",immediateRender:false},${RN(t0+1.0)});`+(EV.boom.push(RN(t0+1.1)),"")+SHOW(`#ang${id}`,t0+r(10,.05),.9)+`tl.fromTo("#ang${id}",{y:0},{y:-24,duration:1.2,yoyo:true,repeat:4,ease:"sine.inOut",immediateRender:false},${RN(t0+r(10,.05))});`+LIONJS(LN-1,t0,d)+LIONJS(LN,t0,d),
 camk:[[0,{cx:-450,cy:820,s:1.05}],[1.3,{cx:120,cy:800,s:1.15}],[r(9,.9),{cx:160,cy:780,s:1.25}],[r(10,.12),{cx:540,cy:1950,s:1.05},"power2.inOut"],[r(10,1),{cx:540,cy:2050,s:1.28}]]}));
// ===== 11. NOT A SCRATCH: Daniel climbs out to a rejoicing king =====
SC(11,0,11,1,r=>({bg:"ddawn",amb:"motes",light:"holy",tr:"whip",
 c:[T("DA",360,{s:1.25,y:975,o:{mood:"smile"},seq:[[0,"raise",{p:{sm:.6}}],[r(11,.5),"spread"]]}),
  T("KG",760,{s:1.25,y:975,flip:1,o:{mood:"smile"},seq:[[0,"cheer",{d:2.2}],[r(11,.7),"idle",{p:{sm:.8}}]]})],
 call:{t:"NOT A SCRATCH!",at:.3,c:"#2a9d8f"},
 camk:[[0,{cx:560,cy:800,s:1.15}],[r(11,1),{cx:560,cy:780,s:1.3}]]}));
// ===== 12. PAYOFF + LOOP: back at the open window, Daniel still prays =====
SC(12,0,12,1,r=>({bg:"dhouse",amb:"motes",light:"none",tr:"zoom",
 ex:id=>`<path d="M760 720 L1200 720 L700 1800 L120 1800Z" fill="#fff4c8" opacity=".35"/><g id="end${id}">${TX(540,600,"WILL YOU",120,"#131313")}${TX(540,730,"STILL PRAY?",120,"#c0392b")}${TX(540,820,"DANIEL 6",56,"#5a2a10")}</g>`,
 c:[T("DA",640,{s:1.3,seq:[[0,"kneelpray"],[r(12,.6),"face",{p:{hd:8,sm:.4}}]]})],
 fx:(id,t0,d)=>`tl.fromTo("#shL${id}",{scaleX:.12,transformOrigin:"0% 0%"},{scaleX:.12,duration:.01,immediateRender:false},${RN(t0)});tl.fromTo("#shR${id}",{scaleX:.12,transformOrigin:"100% 0%"},{scaleX:.12,duration:.01,immediateRender:false},${RN(t0)});`+pop(`#end${id}`,t0+r(12,.45),.4),
 camk:[[0,{cx:760,cy:1250,s:1.45}],[r(12,1)+1.4,{cx:600,cy:1120,s:1.0}]]}));
