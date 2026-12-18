// The Walls of Jericho (Joshua 6), vertical short, toon style
const KJ="#131313";
// city wall: k pieces so it can fall; gy = ground line, top = wall top
const WALL=(id,gy=1400,top=760,gate=1,rahab=0)=>{let s=`<g id="wl${id}">`;const n=6,x0=-260,x1=1340,w=(x1-x0)/n;
 for(let k=0;k<n;k++){const a=x0+k*w,tw=(k===1||k===4),tt=tw?top-120:top;
  s+=`<g class="wp" id="wp${id}_${k}"><path d="M${a} ${gy} L${a} ${tt} ${[0,1,2,3].map(c=>`L${a+c*w/4} ${tt} L${a+c*w/4} ${tt-34} L${a+c*w/4+w/8} ${tt-34} L${a+c*w/4+w/8} ${tt}`).join(" ")} L${a+w} ${tt} L${a+w} ${gy}Z" fill="${tw?"#d4a96a":"#e2bd80"}" stroke="${KJ}" stroke-width="8" stroke-linejoin="round"/>`;
  for(let r=tt+70;r<gy-10;r+=70)s+=`<path d="M${a+6} ${r} L${a+w-6} ${r}" stroke="#a87b45" stroke-width="5"/>`+[0,1,2].map(c=>`<path d="M${a+((c+(r/70)%2*.5)*w/3)|0} ${r} L${a+((c+(r/70)%2*.5)*w/3)|0} ${r+70}" stroke="#a87b45" stroke-width="4"/>`).join("");
  if(tw)s+=`<rect x="${a+w/2-22}" y="${tt+60}" width="44" height="70" rx="20" fill="#3a2414" stroke="${KJ}" stroke-width="5"/>`;
  if(gate&&k===2)s+=`<path d="M${a+w-70} ${gy} L${a+w-70} ${gy-260} Q${a+w} ${gy-340} ${a+w+70} ${gy-260} L${a+w+70} ${gy}Z" fill="#6b3f1f" stroke="${KJ}" stroke-width="8"/>`+[0,1,2,3].map(c=>`<path d="M${a+w-70+c*35+18} ${gy-290+(c===0||c===3?30:0)} L${a+w-70+c*35+18} ${gy}" stroke="#3a2010" stroke-width="5"/>`).join("")+`<path d="M${a+w-70} ${gy-140} L${a+w+70} ${gy-140}" stroke="#2a1608" stroke-width="10"/>`;
  if(rahab&&k===4)s+=`<rect x="${a+40}" y="${top+90}" width="120" height="110" fill="#c98f55" stroke="${KJ}" stroke-width="6"/><rect x="${a+72}" y="${top+115}" width="56" height="50" fill="#2a1a10" stroke="${KJ}" stroke-width="5"/><path d="M${a+100} ${top+165} Q${a+112} ${top+300} ${a+96} ${top+420}" stroke="#e63946" stroke-width="10" fill="none" stroke-linecap="round"/>`;
  s+=`</g>`}
 return s+`</g>`};
const ARK=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-150 10 L150 10" stroke="#6b4a2a" stroke-width="14" stroke-linecap="round"/><rect x="-80" y="-60" width="160" height="80" rx="6" fill="#f2c14e" stroke="${KJ}" stroke-width="7"/><rect x="-80" y="-60" width="160" height="16" fill="#e0a92e" stroke="${KJ}" stroke-width="5"/><path d="M-70 -62 Q-60 -120 -10 -100 L-6 -62Z M70 -62 Q60 -120 10 -100 L6 -62Z" fill="#ffd86b" stroke="${KJ}" stroke-width="5"/><path d="M-60 -20 L60 -20" stroke="#c48a1e" stroke-width="4"/></g>`;
const HORN=(x,y,s=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-60 10 Q-40 -50 20 -40 Q60 -34 70 -70 L90 -60 Q80 -10 30 -12 Q-20 -18 -40 20Z" fill="#e9d3a8" stroke="${KJ}" stroke-width="6" stroke-linejoin="round"/><path d="M-10 -30 L-4 -8 M14 -36 L18 -14 M36 -40 L42 -20" stroke="#b89a6a" stroke-width="4"/></g>`;
const TY={JO:{col:"#2f5d8a",col2:"#c9a227",sash:1,beard:1,hair:"#4a2e1a",belt:1,skin:"#c98a5a"},
 PR:{col:"#efe7d6",col2:"#3a86ff",sash:1,beard:1,hair:"#5a3a22",robe:1},PH:{col:"#efe7d6",col2:"#3a86ff",sash:1,hair:"#2b1a10",robe:1,itemR:HORN(10,0,.6,-20)},
 S1:{col:"#8c5a3c",helmet:1,belt:1},S2:{col:"#6f7544",helmet:1,belt:1},
 RA:{col:"#c0392b",col2:"#f1c40f",hair:"#2b1a10",robe:1,bun:1,skin:"#c98a5a"},F1:{col:"#3a86ff",hair:"#5a3a22",robe:1},F2:{col:"#2a9d8f",hair:"#1e1712",beard:1,robe:1}};
const T=(t,x,o={})=>Object.assign({t,x,y:1620,s:1.4},o);
const DUST=(id,gy)=>`<g id="du${id}" opacity="0">${[0,1,2,3,4,5,6].map(i=>`<circle cx="${-40+i*190}" cy="${gy-60-(i%2)*70}" r="${110+(i%3)*40}" fill="#ecd9b4"/>`).join("")}</g>`;
const MARCH=(id,t0,d,dx)=>mv(`#mob${id}`,t0,d,0,dx)+bob(id,t0,d);
// 0 hook: the wall towers over Joshua
add(0,0,.55,{bg:"desert",ex:id=>WALL(id,1450,640),c:[T("JO",540,{s:1.75,y:1830,o:{mood:"n"}})],cam:{s0:1.25,s1:1.02,ox:540,oy:700},fx:(id,t0,d)=>(EV.boom.push(RN(t0+.1)),"")});
add(0,.55,1,{bg:"desert",tr:"cut",ex:id=>WALL(id,1300,760)+MOB(id,-260,560,1560,8,.85,{happy:0}),cam:{s0:1.05,s1:1.12},fx:(id,t0,d)=>MARCH(id,t0,d,320)});
// 1 shut up tight
add(1,0,1,{bg:"desert",tr:"whip",ex:id=>WALL(id,1450,760)+MOB(id,80,1000,720,7,.42,{scared:0}),c:[T("S1",300,{s:1.2,y:1720,act:"cower",o:{mood:"wow"}}),T("S2",780,{s:1.2,y:1720,flip:1,act:"cower",o:{mood:"wow"}})],cam:{s0:1.02,s1:1.12,oy:1200},call:{t:"NO ONE IN. NO ONE OUT.",at:.3,c:"#e63946"},fx:(id,t0,d)=>(EV.boom.push(RN(t0+.25)),sh(id,t0+.25,5,10))});
// 2 the Lord speaks to Joshua
add(2,0,1,{bg:"hills",tr:"zoom",c:[T("JO",540,{s:1.7,y:1760,act:"kneelpray",o:{mood:"n"}})],cam:{s0:1.08,s1:1.22,oy:1250},light:"holy",call:{t:"I HAVE GIVEN YOU JERICHO",at:.4,c:"#1d6fe0"}});
// 3 instructions: priests, ark, seven trumpets
add(3,0,.55,{bg:"hills",tr:"whip",ex:id=>`<g id="ak${id}">${ARK(270,1290,1.15)}</g>`,c:[T("PR",120,{s:1.35,act:"walk",dx:300,o:{mood:"n"}}),T("PR",420,{s:1.35,act:"walk",dx:300,o:{mood:"n"}})],cam:{s0:1.02,s1:1.1},fx:(id,t0,d)=>mv(`#ak${id}`,t0,d,0,300)});
add(3,.55,1,{bg:"hills",tr:"cut",ex:id=>`<g id="hn${id}">${[0,1,2,3,4,5,6].map(i=>`<g class="hh">${HORN(150+i*130,1000+(i%2)*90,.9,(i%2?8:-8))}</g>`).join("")}</g>`,cam:{s0:1.05,s1:1.12},call:{t:"7 TRUMPETS",at:.1,c:"#ff9f1c"},fx:(id,t0,d)=>`tl.fromTo("#hn${id} .hh",{scale:0,opacity:0,transformOrigin:"50% 50%"},{scale:1,opacity:1,duration:.25,stagger:.09,ease:"back.out(3)",immediateRender:false},${RN(t0+.1)});`+[0,1,2,3,4,5,6].map(i=>(EV.pop.push(RN(t0+.1+i*.09)),"")).join("")});
// 4 marched in silence
add(4,0,1,{bg:"desert",tr:"zoom",ex:id=>WALL(id,1250,760,1)+`<g id="ak${id}">${ARK(-120,1430,.9)}</g>`+MOB(id,-700,-150,1560,8,.8),cam:{s0:1.04,s1:1.1},call:{t:"IN SILENCE",at:.45,c:"#6c757d"},fx:(id,t0,d)=>MARCH(id,t0,d,900)+mv(`#ak${id}`,t0,d,0,900)});
// 5 day 1 ... day 6 counter
add(5,0,1,{bg:"desert",tr:"whip",ex:id=>WALL(id,1250,760,1)+MOB(id,-500,300,1560,8,.8)+`<g id="dc${id}">${[1,2,3,4,5,6].map(n=>`<g class="dn" opacity="0">${TX(540,560,"DAY "+n,170,"#131313")}</g>`).join("")}</g>`,cam:{s0:1.04,s1:1.08},fx:(id,t0,d)=>{let s=MARCH(id,t0,d,700);const st=d/6;for(let i=0;i<6;i++){const t=RN(t0+i*st);EV.tick.push(t);s+=`tl.fromTo("#dc${id} .dn:nth-child(${i+1})",{opacity:0,scale:.6,transformOrigin:"540px 520px"},{opacity:1,scale:1,duration:.15,ease:"back.out(3)",immediateRender:false},${t});`+(i<5?`tl.to("#dc${id} .dn:nth-child(${i+1})",{opacity:0,duration:.05},${RN(t0+(i+1)*st-.03)});`:"")}return s}});
// 6 seventh day, seven times
add(6,0,1,{bg:"desert",light:"warm",tr:"zoom",ex:id=>WALL(id,1250,760,1)+`<g id="ak${id}">${ARK(-150,1430,.9)}</g>`+MOB(id,-900,-150,1560,10,.8),cam:{s0:1.02,s1:1.14},call:{t:"7 TIMES",at:.25,c:"#e63946"},fx:(id,t0,d)=>MARCH(id,t0,d,1400)+mv(`#ak${id}`,t0,d,0,1400)});
// 7 trumpets + shout
add(7,0,.45,{bg:"desert",tr:"whip",ex:id=>WALL(id,1250,760,1),c:[T("PH",300,{s:1.5,y:1700,act:"raise",o:{mood:"n"}}),T("PH",760,{s:1.5,y:1700,flip:1,act:"raise",o:{mood:"n"}})],cam:{s0:1.05,s1:1.18,oy:1200},fx:(id,t0,d)=>(EV.riser.push(RN(t0)),sh(id,t0+.2,6,6))});
add(7,.45,1,{bg:"desert",tr:"cut",c:[T("JO",540,{s:1.8,y:1790,act:"shout",talk:1,o:{mood:"wow"}})],cam:{s0:1.12,s1:1.28,oy:1200},call:{t:"SHOUT!",at:.45,c:"#e63946"},fx:(id,t0,d)=>(EV.boom.push(RN(t0+d*.45)),sh(id,t0+d*.45,6,10))});
// 8 the walls fell flat
add(8,0,.62,{bg:"desert",tr:"cut",ex:id=>WALL(id,1350,700,1)+DUST(id,1350),cam:{s0:1.06,s1:1.0},fx:(id,t0,d)=>{const tf=RN(t0+.25);EV.boom.push(tf);EV.boom.push(RN(tf+.5));let s=sh(id,tf,16,18);for(let k=0;k<6;k++)s+=`tl.to("#wp${id}_${k}",{y:${700+k*15},rotation:${(k%2?14:-14)},transformOrigin:"50% 100%",duration:${.7+(k%3)*.12},ease:"power3.in",immediateRender:false},${RN(tf+(k%3)*.08)});`;return s+`tl.fromTo("#du${id}",{opacity:0,scale:.5,svgOrigin:"540 1300"},{opacity:.95,scale:1.35,duration:.8,ease:"power2.out",immediateRender:false},${RN(tf+.45)});`},call:{t:"FELL DOWN FLAT",at:.5,c:"#e63946"}});
add(8,.62,1,{bg:"desert",tr:"cut",ex:id=>MOB(id,-60,1140,1560,9,.85,{happy:1}),c:[T("S1",300,{s:1.45,y:1760,act:"cheer",o:{mood:"smile"}}),T("JO",560,{s:1.6,y:1800,act:"cheer",o:{mood:"smile"}}),T("S2",820,{s:1.45,y:1760,flip:1,act:"cheer",o:{mood:"smile"}})],cam:{s0:1.04,s1:1.12},fx:(id,t0,d)=>(EV.crowd.push(RN(t0)),bob(id,t0,d))});
// 9 Rahab kept safe
add(9,0,.45,{bg:"desert",tr:"whip",ex:id=>WALL(id,1350,760,0,1),cam:{s0:1.25,s1:1.4,ox:820,oy:1050}});
add(9,.45,1,{bg:"hills",tr:"cut",c:[T("F1",270,{s:1.3,y:1700,o:{mood:"smile"}}),T("RA",540,{s:1.55,y:1740,act:"spread",o:{mood:"smile"}}),T("F2",810,{s:1.35,y:1700,flip:1,o:{mood:"smile"}})],cam:{s0:1.05,s1:1.15},light:"holy",call:{t:"KEPT SAFE",at:.3,c:"#2a9d8f"}});
// 10 lesson
add(10,0,1,{bg:"burst",bgA:["#ffd23f","#ffb03b"],amb:"none",light:"none",ex:id=>`<g id="end${id}">${TX(540,700,"OBEY GOD",130,"#131313")}${TX(540,840,"EVEN WHEN IT",92,"#131313")}${TX(540,945,"DOESN'T MAKE SENSE",92,"#131313")}${TX(540,1070,"JOSHUA 6",64,"#7a3b00")}</g>`,cam:W_(1.06),fx:(id,t0,d)=>pop(`#end${id}`,t0+.15,.4)});
