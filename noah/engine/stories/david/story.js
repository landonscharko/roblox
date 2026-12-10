// David and Goliath (1 Samuel 17), vertical short, toon style
const SLING=`<path d="M0 0 Q16 30 0 64" fill="none" stroke="#6b4a2a" stroke-width="6"/><ellipse cx="0" cy="68" rx="12" ry="10" fill="#8a8a86" stroke="#2a1c14" stroke-width="3"/>`;
const SPEAR=`<path d="M0 -260 L0 120" stroke="#6b4a2a" stroke-width="12" stroke-linecap="round"/><path d="M-16 -250 L0 -310 L16 -250Z" fill="#b8b8b8" stroke="#2a1c14" stroke-width="4"/>`;
const TY={DV:{col:"#a0763e",hair:"#7a4a22",robe:1,belt:1,skin:"#d99a6c",itemR:SLING},DS:{col:"#a0763e",hair:"#7a4a22",robe:1,belt:1,skin:"#d99a6c"},
 GO:{col:"#5b4a3a",armor:1,helmet:1,beard:1,hair:"#1e1712",belt:1,skin:"#a86b42",itemR:SPEAR},SA:{col:"#6a2c91",col2:"#f1c40f",sash:1,beard:1,hair:"#3a2618",robe:1,crown:1},
 S1:{col:"#8c5a3c",helmet:1,belt:1},S2:{col:"#6f7544",helmet:1,belt:1}};
const T=(t,x,o={})=>Object.assign({t,x,y:1620,s:1.4},o);
const SHEEPS=()=>SHEEP(150,1500,.8)+SHEEP(820,1480,.7,1)+SHEEP(950,1560,.85,1);
const STREAM=`<path d="M-500 1500 Q200 1440 600 1520 T1600 1480 L1600 1640 Q700 1600 300 1660 T-500 1640Z" fill="#4aa3e0" stroke="#2a1c14" stroke-width="6"/>`+[0,1,2,3,4,5].map(i=>`<ellipse cx="${180+i*130}" cy="${1560+(i%2)*30}" rx="26" ry="16" fill="#9a958c" stroke="#2a1c14" stroke-width="4"/>`).join("");
const SPIN=(id,j,t,d)=>`tl.fromTo(RIG["m${id}x${j}"].P,{iR:0},{iR:360,duration:.22,repeat:${Math.max(1,Math.floor(d/.22))},ease:"none",immediateRender:false,onUpdate:()=>draw("m${id}x${j}")},${RN(t)});`;
// 0 hook: the giant
add(0,0,.55,{bg:"hills",c:[T("GO",540,{s:2.7,y:1900,flip:1,o:{mood:"n"}})],cam:{s0:1.3,s1:1.05,ox:540,oy:1500},fx:(id,t0,d)=>(EV.boom.push(RN(t0+.1)),sh(id,t0+.1,4,8))});
add(0,.55,1,{bg:"hills",tr:"cut",c:[T("S1",330,{s:1.4,act:"cower",o:{mood:"wow"}}),T("S2",740,{s:1.4,flip:1,act:"cower",o:{mood:"wow"}})],cam:{s0:1.05,s1:1.15}});
// 1 forty days mocking
add(1,0,1,{bg:"hills",tr:"whip",c:[T("S1",150,{s:.9,y:1450,act:"cower",o:{mood:"wow"}}),T("GO",700,{s:2.1,y:1750,flip:1,act:"point",talk:1,o:{mood:"smile"}})],cam:{s0:1.05,s1:1.15,ox:700},call:{t:"40 DAYS",at:.35,c:"#e63946"}});
// 2 Saul terrified
add(2,0,1,{bg:"hills",tr:"zoom",c:[T("S1",250,{s:1.3,act:"cower",o:{mood:"wow"}}),T("SA",540,{s:1.55,y:1660,act:"sway",o:{mood:"sad"}}),T("S2",830,{s:1.3,flip:1,act:"cower",o:{mood:"wow"}})],cam:{s0:1.05,s1:1.15}});
// 3 David brings food
add(3,0,.55,{bg:"field",tr:"whip",ex:id=>SHEEPS(),c:[T("DS",260,{s:1.3,act:"walk",dx:380,o:{mood:"smile",itemL:SACK(0,0,.5)}})],cam:{s0:1.05,s1:1.12}});
add(3,.55,1,{bg:"hills",tr:"cut",c:[T("DS",540,{s:1.6,y:1700,o:{mood:"smile"}})],cam:{s0:1.1,s1:1.2,oy:1250}});
// 4 I will fight him
add(4,0,1,{bg:"hills",tr:"zoom",c:[T("DS",540,{s:1.75,y:1760,act:"point",talk:1,o:{mood:"n"}})],cam:{s0:1.1,s1:1.22,oy:1250},call:{t:"I WILL FIGHT HIM",at:.45,c:"#2a9d8f"}});
// 5 Saul: only a boy
add(5,0,1,{bg:"palace",tr:"whip",c:[T("SA",700,{s:1.6,y:1700,flip:1,act:"spread",talk:1,o:{mood:"sad"}}),T("DS",300,{s:1.15,y:1700,o:{mood:"n"}})],cam:{s0:1.05,s1:1.15,ox:600}});
// 6 lion and bear
add(6,0,.5,{bg:"palace",tr:"cut",c:[T("DS",540,{s:1.75,y:1760,act:"spread",talk:1,o:{mood:"smile"}})],cam:{s0:1.1,s1:1.2,oy:1250},call:{t:"LION + BEAR",at:.6,c:"#ff9f1c"}});
add(6,.5,1,{bg:"field",tr:"cut",ex:id=>SHEEPS(),c:[T("DS",540,{s:1.45,act:"raise",o:{mood:"smile"}})],cam:{s0:1.05,s1:1.15},light:"holy"});
// 7 five stones
add(7,0,.55,{bg:"field",tr:"whip",ex:id=>STREAM,c:[T("DS",540,{s:1.4,y:1700,act:"kneel",o:{mood:"n"}})],cam:{s0:1.1,s1:1.22,oy:1450},call:{t:"5 SMOOTH STONES",at:.3,c:"#6c757d"}});
add(7,.55,1,{bg:"field",tr:"cut",c:[T("DV",540,{s:1.6,y:1720,act:"raise",o:{mood:"smile"}})],cam:{s0:1.05,s1:1.15}});
// 8 Goliath laughed / in the name of the Lord
add(8,0,.4,{bg:"hills",tr:"zoom",c:[T("GO",540,{s:2.5,y:1950,flip:1,act:"spread",o:{mood:"smile"}})],cam:{s0:1.15,s1:1.25,oy:1150},fx:(id,t0,d)=>(EV.boom.push(RN(t0+.1)),"")});
add(8,.4,1,{bg:"hills",tr:"cut",c:[T("DV",540,{s:1.8,y:1780,act:"point",talk:1,o:{mood:"n"}})],cam:{s0:1.1,s1:1.22,oy:1250},call:{t:"IN THE NAME OF THE LORD",at:.55,c:"#1d6fe0"}});
// 9 ran, sling, stone strikes
add(9,0,.4,{bg:"hills",tr:"whip",c:[T("DV",150,{s:1.25,act:"run",dx:420,o:{mood:"n"}})],cam:{s0:1.05,s1:1.12}});
add(9,.4,.72,{bg:"hills",tr:"cut",c:[T("DV",540,{s:1.7,y:1760,kf:[[.18,{aR:175,eR:-10}]],o:{mood:"n"}})],cam:{s0:1.12,s1:1.25,oy:1250},fx:(id,t0,d)=>(EV.whoosh.push(RN(t0+.2),RN(t0+.5)),SPIN(id,0,t0+.2,d-.2))});
add(9,.72,1,{bg:"hills",tr:"cut",ex:id=>`<g id="ps${id}"><circle cx="0" cy="0" r="16" fill="#8a8a86" stroke="#2a1c14" stroke-width="5"/><path d="M-20 0 L-90 0 M-20 -10 L-70 -14 M-20 10 L-70 14" stroke="#fff" stroke-width="5" opacity=".8"/></g>`,c:[T("GO",760,{s:2.2,y:1880,flip:1,o:{mood:"smile"}})],cam:{s0:1.05,s1:1.1},fx:(id,t0,d)=>{const hit=RN(t0+.42);EV.hit.push(hit);return `tl.fromTo("#ps${id}",{x:-80,y:1300},{x:760,y:1880-304*2.2-20,duration:.42,ease:"none",immediateRender:false},${RN(t0)});tl.to("#ps${id}",{opacity:0,duration:.05},${hit});`+flash(hit,.7)+sh(id,hit,12,16)}});
// 10 the giant fell
add(10,0,.6,{bg:"hills",tr:"cut",c:[T("GO",860,{s:1.7,y:1700,flip:1,o:{mood:"wow"}})],cam:{s0:1.1,s1:1.02},fx:(id,t0,d)=>{const k=`m${id}x0`,tf=RN(t0+.25);EV.boom.push(RN(t0+1.0));return `tl.fromTo(RIG["${k}"].P,{rot:0,hd:0},{rot:-84,hd:-12,duration:.8,ease:"power3.in",immediateRender:false,onUpdate:()=>draw("${k}")},${tf});`+sh(id,t0+1.05,14,18)+`tl.fromTo("#du${id}",{opacity:0,scale:.4,svgOrigin:"400 1700"},{opacity:.85,scale:1.3,duration:.6,ease:"power2.out",immediateRender:false},${RN(t0+1.05)});`},fgx:1,ex:id=>`<g id="du${id}" opacity="0">${[0,1,2,3,4].map(i=>`<circle cx="${180+i*140}" cy="${1700-(i%2)*40}" r="${70+(i%3)*25}" fill="#e8d6b0"/>`).join("")}</g>`});
add(10,.6,1,{bg:"hills",tr:"cut",c:[T("DV",540,{s:1.6,y:1720,act:"cheer",o:{mood:"smile"}})],cam:{s0:1.05,s1:1.15},light:"holy"});
// 11 lesson
add(11,0,1,{bg:"burst",bgA:["#ffd23f","#ffb03b"],amb:"none",light:"none",ex:id=>`<g id="end${id}">${TX(540,740,"YOUR GOD",130,"#131313")}${TX(540,890,"IS BIGGER",130,"#131313")}${TX(540,1020,"1 SAMUEL 17",64,"#7a3b00")}</g>`,cam:W_(1.06),fx:(id,t0,d)=>pop(`#end${id}`,t0+.15,.4)});
