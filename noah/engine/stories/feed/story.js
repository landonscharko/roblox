// Jesus Feeds the 5000 (John 6:1-14), vertical short, toon style
const LOAVES=(x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})">${[[-60,0],[0,-14],[60,0],[-30,-34],[30,-34]].map(([a,b])=>`<ellipse cx="${a}" cy="${b}" rx="38" ry="22" fill="#d9a05b" stroke="#2a1c14" stroke-width="5"/><path d="M${a-18} ${b-6} q18 -10 36 0" fill="none" stroke="#8c5a3c" stroke-width="4"/>`).join("")}</g>`;
const FISH2=(x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})">${[0,1].map(i=>`<g transform="translate(0,${i*44})"><path d="M-60 0 Q0 -32 60 0 Q0 32 -60 0Z M60 0 L92 -22 L92 22Z" fill="#7fb3c8" stroke="#2a1c14" stroke-width="5"/><circle cx="-34" cy="-4" r="5" fill="#131313"/></g>`).join("")}</g>`;
const BASKETS=(n,y)=>Array.from({length:n},(_,i)=>`<g id="bkx${i}">${BASKET(120+(i%6)*168,y+Math.floor(i/6)*150,.55,1)}${LOAVES(120+(i%6)*168,y-30+Math.floor(i/6)*150,.45)}</g>`).join("");
const TY={J:{col:"#f4efe2",col2:"#c0392b",sash:1,beard:1,hair:"#4a2c17",robe:1},PH:{col:"#5b7fa6",beard:1,hair:"#2b1d14",robe:1,belt:1},
 AN:{col:"#8c6f3c",beard:1,hair:"#3a2618",robe:1,belt:1},BY:{col:"#d98b3a",hair:"#3a2618",belt:1,skin:"#c98a5c"},M1:{col:"#7a8c5a",hood:"#b5651d"},M2:{col:"#9c6a8a",hair:"#1e1712"}};
const T=(t,x,o={})=>Object.assign({t,x,y:1620,s:1.4},o);
let CRN=0;const CROWD=(y,s)=>MOB("cr"+(CRN++),-40,1120,y,13,s||1);
// 0 hook
add(0,0,1,{bg:"hills",ex:id=>CROWD(1350,.8)+`<g id="lf${id}">${LOAVES(360,1180,1.7)}${FISH2(740,1150,1.4)}</g>`,cam:{s0:1.25,s1:1.05,oy:1500},call:{t:"5,000 PEOPLE",at:.15,c:"#e63946"},fx:(id,t0,d)=>pop(`#lf${id}`,t0+.5,.4)});
// 1 crowd follows up the mountain
add(1,0,.5,{bg:"hills",tr:"whip",ex:id=>CROWD(1420,.9),c:[T("J",780,{s:1.4,y:1560,flip:1,act:"walk",dx:-140,o:{mood:"smile"}})],cam:{s0:1.02,s1:1.12}});
add(1,.5,1,{bg:"hills",tr:"cut",ex:id=>CROWD(1500,1),c:[T("J",540,{s:1.6,y:1520,act:"spread",talk:1,o:{mood:"smile"}})],cam:{s0:1.05,s1:1.15,oy:1300},light:"holy"});
// 2 where shall we buy bread
add(2,0,1,{bg:"hills",tr:"zoom",c:[T("J",330,{s:1.55,act:"point",dir:1,talk:1,o:{mood:"n"}}),T("PH",760,{s:1.5,flip:1,o:{mood:"wow"}})],cam:{s0:1.05,s1:1.15}});
// 3 Philip: half a year's wages
add(3,0,1,{bg:"hills",tr:"cut",c:[T("PH",540,{s:1.75,y:1760,act:"spread",talk:1,o:{mood:"wow"}})],cam:{s0:1.1,s1:1.22,oy:1250},call:{t:"NOT ENOUGH!",at:.55,c:"#e63946"}});
// 4 Andrew and the boy
add(4,0,.5,{bg:"field",tr:"whip",c:[T("AN",380,{s:1.5,act:"point",dir:1,talk:1,o:{mood:"n"}}),T("BY",720,{s:1.0,y:1640,flip:1,o:{mood:"smile",itemL:LOAVES(0,0,.4)}})],cam:{s0:1.05,s1:1.15}});
add(4,.5,1,{bg:"field",tr:"cut",ex:id=>`<g id="lf${id}">${LOAVES(400,1300,1.4)}${FISH2(720,1270,1.1)}</g>`,c:[T("BY",540,{s:1.3,y:1820,o:{mood:"smile"}})],cam:{s0:1.1,s1:1.2,oy:1350},call:{t:"5 LOAVES + 2 FISH",at:.2,c:"#ff9f1c"},fx:(id,t0,d)=>pop(`#lf${id}`,t0+.1,.4)});
// 5 how far will they go
add(5,0,1,{bg:"hills",tr:"zoom",ex:id=>CROWD(1360,.75),c:[T("AN",540,{s:1.6,y:1760,act:"spread",talk:1,o:{mood:"sad"}})],cam:{s0:1.12,s1:1.02,oy:1300}});
// 6 have the people sit down
add(6,0,1,{bg:"hills",tr:"whip",ex:id=>CROWD(1420,.9),c:[T("J",540,{s:1.55,y:1560,act:"raise",talk:1,o:{mood:"smile"}})],cam:{s0:1.04,s1:1.14}});
// 7 gave thanks and handed out
add(7,0,.5,{bg:"hills",tr:"cut",light:"holy",c:[T("J",540,{s:1.8,y:1780,act:"raise",o:{mood:"smile",itemL:LOAVES(0,0,.4)}})],cam:{s0:1.1,s1:1.22,oy:1250},fx:(id,t0,d)=>(EV.ding.push(RN(t0+.3)),"")});
add(7,.5,1,{bg:"hills",tr:"cut",ex:id=>CROWD(1440,.95),c:[T("PH",260,{s:1.3,act:"walk",dx:200,o:{mood:"smile",itemL:LOAVES(0,0,.35)}}),T("AN",820,{s:1.3,flip:1,act:"walk",dx:-200,o:{mood:"smile",itemL:FISH2(0,0,.35)}})],cam:{s0:1.02,s1:1.1}});
// 8 everyone ate
add(8,0,1,{bg:"hills",tr:"whip",ex:id=>CROWD(1500,1.05),c:[T("M1",320,{s:1.3,act:"cheer",o:{mood:"smile"}}),T("M2",760,{s:1.3,flip:1,act:"cheer",o:{mood:"smile"}})],cam:{s0:1.05,s1:1.15},call:{t:"EVERYONE ATE!",at:.4,c:"#2a9d8f"}});
// 9 twelve baskets
add(9,0,1,{bg:"field",tr:"zoom",ex:id=>`<g id="bks${id}">${BASKETS(12,1380)}</g>`,cam:{s0:1.12,s1:1.02,oy:1450},call:{t:"12 BASKETS LEFT OVER!",at:.45,c:"#ff9f1c"},fx:(id,t0,d)=>{let o="";for(let i=0;i<12;i++)o+=`tl.from("#bks${id} #bkx${i}",{y:-120,opacity:0,duration:.25,ease:"back.out(2)",immediateRender:false},${RN(t0+.15+i*.12)});`;EV.ding.push(RN(t0+.2),RN(t0+1.5));return o}});
// 10 lesson
add(10,0,.45,{bg:"field",tr:"cut",c:[T("BY",540,{s:1.35,y:1800,act:"cheer",o:{mood:"smile"}})],cam:{s0:1.05,s1:1.15},light:"holy"});
add(10,.45,1,{bg:"burst",bgA:["#ffd23f","#ffb03b"],amb:"none",light:"none",ex:id=>`<g id="end${id}">${TX(540,740,"IN HIS HANDS",120,"#131313")}${TX(540,890,"IT IS ENOUGH",120,"#131313")}${TX(540,1020,"JOHN 6:1-14",64,"#7a3b00")}</g>`,cam:W_(1.06),fx:(id,t0,d)=>pop(`#end${id}`,t0+.15,.4)});
