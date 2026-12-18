// Jesus calms the storm (Mark 4:35-41), vertical short, toon style
const TY={JS:{col:"#f3ead6",col2:"#b03a2e",sash:1,hair:"#4a2e1a",beard:1,robe:1,skin:"#c58353"},PE:{col:"#2f5fa8",hair:"#2a1a10",beard:1,robe:1},D1:{col:"#9c3b36",hair:"#1e1712",robe:1},D2:{col:"#66703f",hair:"#3a2618",beard:1,robe:1},D3:{col:"#6d4a85",hair:"#1e1712",robe:1}};
const T=(t,x,o={})=>Object.assign({t,x,y:1500,s:1.4},o);
const BOATROCK=(id,o="540 1620")=>`tl.fromTo("#bt${id}f",{rotation:-4,svgOrigin:"${o}"},{rotation:4,duration:.65,yoyo:true,repeat:30,ease:"sine.inOut",immediateRender:false},0);`;
// 0 hook
add(0,0,.5,{bg:"storm",ex:id=>STORMBG(id,1250)+BOAT(540,1330,.9,id)+RAIN()+`<path class="big${id}" d="M-100 1500 Q200 700 600 760 Q800 800 900 1000 Q700 900 600 1020 Q700 1100 800 1500Z" fill="#1f6f8b" ${S6(8)}/>`,fg:id=>SEAFG(id,1360,"#2b86a8"),cam:{s0:1.05,s1:1.15},fx:(id,t0,d)=>(EV.thunder.push(RN(t0+.2)),rain(id,t0,d)+waves(id,t0,d)+rock(id,t0,d,"540 1330")+bolt(id,t0+.2)+`tl.fromTo("#sh${id} .big${id}",{y:400,scaleY:.5,transformOrigin:"50% 100%"},{y:0,scaleY:1,duration:${RN(d)},ease:"power2.out",immediateRender:false},${RN(t0)});`)});
add(0,.5,1,{bg:"storm",tr:"cut",ex:id=>STORMBG(id,1150)+RAIN(),c:[T("JS",540,{s:1.7,y:1720,act:"sleep"})],fg:id=>BOAT(540,1650,1.8,id+"f","",1),cam:{s0:1.12,s1:1.25,oy:1250},fx:(id,t0,d)=>rain(id,t0,d)+waves(id,t0,d)});
// 1 evening, let us go over
add(1,0,.55,{bg:"dawn",light:"dusk",ex:id=>SEA(id,1350,"#3a86ff",1),c:[T("JS",380,{s:1.5,y:1600,act:"point",o:{mood:"smile"}}),T("PE",700,{s:1.4,y:1600,flip:1,o:{mood:"smile"}})],fg:id=>SEAFG(id,1700,"#5aa0ff",1),cam:{s0:1.05,s1:1.12},fx:(id,t0,d)=>waves(id,t0,d,8)});
add(1,.55,1,{bg:"dawn",light:"dusk",tr:"whip",ex:id=>SEA(id,1300,"#3a86ff",1)+BOAT(540,1380,1,id),c:[T("PE",440,{s:.65,y:1330}),T("JS",640,{s:.7,y:1330})],fg:id=>SEAFG(id,1420,"#5aa0ff",1),cam:{s0:1.1,s1:1.0,oy:1250},fx:(id,t0,d)=>waves(id,t0,d,8)+mv(`#bt${id}`,t0,d,-80,80)});
// 2 storm came up
add(2,0,1,{bg:"storm",tr:"zoom",ex:id=>STORMBG(id,1250)+BOAT(540,1330,.9,id)+RAIN(),fg:id=>SEAFG(id,1360,"#2b86a8"),cam:{s0:1.1,s1:1},call:{t:"FURIOUS STORM",at:.2,c:"#1d4f91"},fx:(id,t0,d)=>(EV.thunder.push(RN(t0+.3)),rain(id,t0,d)+waves(id,t0,d)+rock(id,t0,d,"540 1330")+bolt(id,t0+.3)+sh(id,t0+.3,6,10))});
// 3 waves broke over
add(3,0,.5,{bg:"storm",tr:"cut",ex:id=>STORMBG(id,1100)+RAIN(),c:[T("D1",250,{s:1.3,y:1650,act:"cower",o:{mood:"wow"}}),T("PE",540,{s:1.4,y:1660,act:"sway",o:{mood:"wow"}}),T("D2",830,{s:1.3,y:1650,flip:1,act:"cower",o:{mood:"wow"}})],fg:id=>BOAT(540,1620,1.6,id+"f","",1),cam:{s0:1.05,s1:1.15},fx:(id,t0,d)=>(EV.splash.push(RN(t0+.3)),rain(id,t0,d)+waves(id,t0,d)+BOATROCK(id)+flash(t0+.3,.35))});
add(3,.5,1,{bg:"storm",tr:"cut",ex:id=>STORMBG(id,1250)+BOAT(540,1330,.9,id)+RAIN(),fg:id=>SEAFG(id,1300,"#2b86a8"),cam:{s0:1.15,s1:1.25},fx:(id,t0,d)=>rain(id,t0,d)+waves(id,t0,d,90)+rock(id,t0,d,"540 1330")+sh(id,t0+.2,8,12)});
// 4 Jesus asleep
add(4,0,1,{bg:"storm",tr:"zoom",ex:id=>STORMBG(id,1150)+RAIN()+`<ellipse cx="420" cy="1420" rx="90" ry="40" fill="#d9b27a" ${S6(5)}/>`,c:[T("JS",540,{s:1.8,y:1740,act:"sleep"})],fg:id=>BOAT(540,1650,1.9,id+"f","",1),cam:{s0:1.15,s1:1.3,oy:1250},call:{t:"ASLEEP?!",at:.35,c:"#7b2cbf"},fx:(id,t0,d)=>rain(id,t0,d)+waves(id,t0,d)+BOATROCK(id,"540 1650")});
// 5 woke him: don't you care
add(5,0,.5,{bg:"storm",tr:"whip",ex:id=>STORMBG(id,1100)+RAIN(),c:[T("PE",540,{s:1.7,y:1700,act:"spread",talk:1,o:{mood:"wow"}})],fg:id=>BOAT(540,1650,1.8,id+"f","",1),cam:{s0:1.1,s1:1.22,oy:1250},fx:(id,t0,d)=>rain(id,t0,d)+waves(id,t0,d)+BOATROCK(id,"540 1650")});
add(5,.5,1,{bg:"storm",tr:"cut",ex:id=>STORMBG(id,1100)+RAIN(),c:[T("D1",300,{s:1.4,y:1660,act:"point",o:{mood:"wow"}}),T("D3",780,{s:1.4,y:1660,act:"raise",flip:1,o:{mood:"wow"}})],fg:id=>BOAT(540,1620,1.6,id+"f","",1),cam:{s0:1.05,s1:1.15},fx:(id,t0,d)=>rain(id,t0,d)+waves(id,t0,d)+BOATROCK(id)});
// 6 rebuked the wind: quiet, be still
add(6,0,.45,{bg:"storm",tr:"zoom",ex:id=>STORMBG(id,1250)+RAIN()+HALOJ(540,1000,420),c:[T("JS",540,{s:2.1,y:1900,kf:[[.3,{aR:150,eR:5,aL:-30}]],o:{mood:"n"}})],fg:id=>SEAFG(id,1700,"#2b86a8"),cam:{s0:1.1,s1:1.2,oy:1100},fx:(id,t0,d)=>rain(id,t0,d)+waves(id,t0,d,50)});
add(6,.45,1,{bg:"storm",tr:"cut",ex:id=>SEA(id,1450,"#1f6f8b")+HALOJ(540,1000,520),c:[T("JS",540,{s:2.3,y:1980,act:"spread",talk:1,o:{mood:"n"}})],fg:id=>SEAFG(id,1780,"#2b86a8"),cam:{s0:1.15,s1:1.25,oy:1000},call:{t:"QUIET! BE STILL!",at:.15,c:"#e63946"},fx:(id,t0,d)=>(EV.boom.push(RN(t0+.15)),EV.ding.push(RN(t0+.2)),flash(t0+.15,.5)+waves(id,t0,d,20))});
// 7 completely calm
add(7,0,1,{bg:"dawn",tr:"dip",ex:id=>SEA(id,1300,"#3a86ff",1)+BOAT(540,1380,1,id),c:[T("PE",450,{s:.65,y:1330,o:{mood:"wow"}}),T("JS",640,{s:.7,y:1330,o:{mood:"smile"}})],fg:id=>SEAFG(id,1420,"#5aa0ff",1),cam:{s0:1.2,s1:1.05,oy:1250},call:{t:"COMPLETELY CALM",at:.3,c:"#2a9d8f"},fx:(id,t0,d)=>(EV.ding.push(RN(t0+.2)),waves(id,t0,d,6))});
// 8 why are you so afraid
add(8,0,1,{bg:"dawn",tr:"whip",ex:id=>SEA(id,1450,"#3a86ff",1),c:[T("JS",540,{s:2,y:1850,act:"spread",talk:1,o:{mood:"n"}})],fg:id=>SEAFG(id,1760,"#5aa0ff",1),cam:{s0:1.1,s1:1.2,oy:1100},fx:(id,t0,d)=>waves(id,t0,d,6)});
// 9 who is this
add(9,0,.5,{bg:"dawn",tr:"cut",ex:id=>SEA(id,1300,"#3a86ff",1),c:[T("D1",270,{s:1.35,y:1660,act:"lookup",o:{mood:"wow"}}),T("PE",540,{s:1.4,y:1665,act:"lookup",o:{mood:"wow"}}),T("D2",810,{s:1.35,y:1660,flip:1,act:"lookup",o:{mood:"wow"}})],fg:id=>BOAT(540,1620,1.6,id+"f","",1),cam:{s0:1.05,s1:1.15}});
add(9,.5,1,{bg:"dawn",tr:"cut",ex:id=>SEA(id,1300,"#3a86ff",1)+BOAT(540,1380,1,id),c:[T("D1",330,{s:.6,y:1330,act:"raise",o:{mood:"smile"}}),T("PE",460,{s:.65,y:1330,act:"raise",o:{mood:"smile"}}),T("JS",630,{s:.7,y:1330,o:{mood:"smile"}}),T("D2",780,{s:.6,y:1330,act:"raise",o:{mood:"smile"}})],fg:id=>SEAFG(id,1420,"#5aa0ff",1),cam:{s0:1.25,s1:1.05,oy:1250},fx:(id,t0,d)=>waves(id,t0,d,6)});
// 10 lesson
add(10,0,.5,{bg:"storm",tr:"zoom",ex:id=>STORMBG(id,1250)+BOAT(540,1330,.9,id,"",0)+RAIN()+HALOJ(540,1250,200),fg:id=>SEAFG(id,1360,"#2b86a8"),cam:{s0:1.05,s1:1.15},fx:(id,t0,d)=>rain(id,t0,d)+waves(id,t0,d)+rock(id,t0,d,"540 1330")});
add(10,.5,1,{bg:"burst",bgA:["#ffd23f","#ffb03b"],amb:"none",light:"none",ex:id=>`<g id="end${id}">${TX(540,760,"WHO IS IN",120,"#131313")}${TX(540,900,"YOUR BOAT?",130,"#131313")}${TX(540,1030,"MARK 4:35-41",64,"#7a3b00")}</g>`,cam:W_(1.06),fx:(id,t0,d)=>pop(`#end${id}`,t0+.15,.4)});
