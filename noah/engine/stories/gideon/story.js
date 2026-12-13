// Gideon's 300 (Judges 6:15; 7:1-22), vertical short, toon style
const TY={GD:{col:"#6f7544",col2:"#c98d3a",sash:1,hair:"#3a2618",beard:1,belt:1,robe:1,skin:"#c58353"},
 S1:{col:"#2a7a5a",hair:"#1e1712",beard:1,belt:1},S2:{col:"#8c5a3c",hair:"#2b1d14",belt:1,skin:"#d99a6c"},S3:{col:"#3a5a8a",hair:"#1e1712",beard:1,belt:1,skin:"#a86b42"},
 MD:{col:"#5a2a6a",col2:"#d4a017",sash:1,hood:"#3a1a4a",beard:1}};
const T=(t,x,o={})=>Object.assign({t,x,y:1620,s:1.4},o);
let MN=0;const ARMY=(y,s,n=14,x0=-40,x1=1120)=>MOB("ar"+(MN++),x0,x1,y,n,s);
const HOST=(y0,rows,s0)=>[...Array(rows)].map((_,r)=>ARMY(y0+r*90,s0*(1+r*.18),14+r)).join("");
const TENTS=(y,s)=>[0,1,2,3,4].map(i=>TENT(80+i*230,y+(i%2)*30,s,["#b5651d","#8c5a3c","#a0522d","#6b4a2a","#c98d3a"][i])).join("");
const JAR=(x,y,s=1,id="")=>`<g ${id?`id="${id}"`:""} transform="translate(${x},${y}) scale(${s})"><path d="M-46 -60 Q-74 0 -46 60 L46 60 Q74 0 46 -60Z" fill="#c9784a" ${S6(5)}/><rect x="-28" y="-84" width="56" height="28" rx="8" fill="#a85f38" ${S6(4)}/><path d="M-50 -10 L50 -10" stroke="#8a4a2a" stroke-width="6"/></g>`;
const HORN=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M-90 30 Q-40 -10 20 -30 Q70 -50 90 -110 L120 -96 Q100 -20 30 10 Q-30 30 -80 56Z" fill="#e8d2a6" ${S6(5)}/><path d="M90 -110 L120 -96" stroke="#2a1c14" stroke-width="8"/></g>`;
const TORCHI=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-10" y="-20" width="20" height="110" fill="#6b4a2a" ${S6(4)}/><g class="fl"><path d="M0 -110 Q34 -60 18 -20 L-18 -20 Q-34 -60 0 -110Z" fill="#ff9f1c" ${S6(4)}/><path d="M0 -70 Q12 -44 6 -20 L-6 -20 Q-12 -44 0 -70Z" fill="#ffe066"/></g>${glow(0,-60,170,"#ffb347",.45)}</g>`;
const NUM=(id,t,c,y=760,sz=240)=>`<g id="nm${id}">${TX(540,y,t,sz,c)}</g>`;
const POPN=(id,t0)=>`tl.fromTo("#nm${id}",{scale:2.6,opacity:0,transformOrigin:"50% 50%"},{scale:1,opacity:1,duration:.25,ease:"back.out(2)",immediateRender:false},${RN(t0)});`;
const RING=(id,y,n,lit)=>[...Array(n)].map((_,i)=>{const a=Math.PI*(1.05+i/(n-1)*.9),x=540+Math.cos(a)*560,yy=y+Math.sin(a)*-160;return `<g class="rg${id}"><g transform="translate(${x.toFixed(0)},${yy.toFixed(0)})">${lit?TORCHI(0,0,.7):`<g transform="scale(1.6)"><circle cx="0" cy="-30" r="17" fill="#0d0d18" stroke="#9aa8e0" stroke-width="4"/><rect x="-14" y="-12" width="28" height="54" rx="10" fill="#0d0d18" stroke="#9aa8e0" stroke-width="4"/></g>`}</g></g>`}).join("");
const ENEMY=x=>`<g style="filter:saturate(.35) brightness(.7) sepia(.5) hue-rotate(225deg) saturate(2.2)">${x}</g>`;
const VALLEYNIGHT=`<path d="M-500 1080 Q100 980 540 1100 T1600 1040 L1600 2500 L-500 2500Z" fill="#26304a" ${S6(8)}/>`;

// 0 32,000 soldiers / God said: too many
add(0,0,.5,{bg:"hills",ex:id=>HOST(1180,5,.45),fg:id=>NUM(id,"32,000","#1d4f91",820,220),cam:{s0:1.25,s1:1.05,oy:1400},fx:(id,t0,d)=>(EV.crowd.push(RN(t0)),POPN(id,t0+.2))});
add(0,.5,1,{bg:"hills",tr:"cut",ex:id=>HOST(1180,5,.45),fg:id=>NUM(id,"TOO MANY","#e63946",820,170),cam:{s0:1.05,s1:1.1,oy:1400},fx:(id,t0,d)=>(EV.hit.push(RN(t0+.3)),POPN(id,t0+.3)+sh(id,t0+.3,4,10))});
// 1 Gideon: the least
add(1,0,1,{bg:"field",tr:"whip",c:[T("GD",540,{s:2.1,y:1950,act:"headhold",o:{mood:"wow"}})],cam:{s0:1.1,s1:1.22,oy:1120},call:{t:"THE LEAST",at:.3,c:"#7b2cbf"}});
// 2 enemy like locusts
add(2,0,1,{bg:"desert",light:"dusk",tr:"cut",ex:id=>TENTS(1060,.55)+CAMEL(160,1200,.6)+CAMEL(900,1220,.6,1)+ENEMY([0,1,2,3].map(r=>MOB("en"+r,-60,1140,1260+r*95,15+r,.42*(1+r*.2))).join("")),cam:{s0:1.0,s1:1.18,oy:1350},call:{t:"LIKE LOCUSTS",at:.35,c:"#5a2a6a"},fx:(id,t0,d)=>(EV.crowd.push(RN(t0)),"")});
// 3 whoever is afraid go home / 22,000 walked away
add(3,0,.45,{bg:"hills",tr:"cut",c:[T("GD",540,{s:2,y:1900,act:"spread",talk:1,o:{mood:"n"}})],cam:{s0:1.1,s1:1.2,oy:1150}});
add(3,.45,1,{bg:"hills",tr:"cut",ex:id=>`<g id="lv${id}">${HOST(1200,3,.5)}</g>`+ARMY(1520,.62,8,300,780),fg:id=>NUM(id,"-22,000","#e63946",760,200),cam:{s0:1.05,s1:1.05,oy:1400},fx:(id,t0,d)=>mv(`#lv${id}`,t0,d,0,-1500,0,0,"power1.in")+POPN(id,t0+.4)+(EV.whoosh.push(RN(t0+.2)),"")});
// 4 ten thousand left / still too many
add(4,0,.45,{bg:"hills",tr:"cut",ex:id=>ARMY(1300,.55,12)+ARMY(1420,.62,11),fg:id=>NUM(id,"10,000","#1d4f91",760,220),cam:{s0:1.05,s1:1.12,oy:1400},fx:(id,t0,d)=>POPN(id,t0+.1)});
add(4,.45,1,{bg:"hills",tr:"cut",ex:id=>ARMY(1300,.55,12)+ARMY(1420,.62,11),fg:id=>`<g id="nm${id}">${TX(540,740,"STILL",130,"#e63946")}${TX(540,880,"TOO MANY",130,"#e63946")}</g>`,cam:{s0:1.12,s1:1.2,oy:1400},fx:(id,t0,d)=>(EV.hit.push(RN(t0+.1)),POPN(id,t0+.1)+sh(id,t0+.1,4,8))});
// 5 the water test / only 300
add(5,0,.5,{bg:"field",tr:"whip",ex:id=>`<path d="M-500 1500 Q200 1440 600 1520 T1600 1480 L1600 1640 Q900 1600 500 1660 T-500 1640Z" fill="#3a86ff" ${S6(6)}/>`,c:[T("S1",260,{s:1.3,y:1560,act:"kneel"}),T("S2",560,{s:1.3,y:1570,act:"kneel"}),T("S3",840,{s:1.3,y:1560,act:"kneel",flip:1})],cam:{s0:1.05,s1:1.15,oy:1350},fx:(id,t0,d)=>(EV.splash.push(RN(t0+.3)),ripple(id,t0,d))});
add(5,.5,1,{bg:"field",tr:"cut",ex:id=>ARMY(1420,.7,9,260,820),fg:id=>NUM(id,"300","#2a9d8f",760,300),cam:{s0:1.25,s1:1.15,oy:1400},fx:(id,t0,d)=>(EV.ding.push(RN(t0+.1)),POPN(id,t0+.1))});
// 6 300 vs the locusts
add(6,0,1,{bg:"desert",light:"dusk",tr:"cut",ex:id=>TENTS(1000,.45)+ENEMY([0,1,2].map(r=>MOB("ev"+r,280,1140,1150+r*80,14,.35*(1+r*.2))).join(""))+ARMY(1560,.7,5,40,300),fg:id=>NUM(id,"300 VS ???","#131313",700,150),cam:{s0:1.15,s1:1.0,oy:1350},fx:(id,t0,d)=>POPN(id,t0+.3)});
// 7 trumpets, jars, torches
add(7,0,1,{bg:"burst",bgA:["#ffe1a8","#ffcf6b"],amb:"none",light:"none",tr:"whip",ex:id=>`<g id="i1${id}">${HORN(540,760,1.6)}</g><g id="i2${id}">${JAR(540,1160,1.5)}</g><g id="i3${id}">${TORCHI(540,1560,1.3)}</g>`,cam:W_(1.04),fx:(id,t0,d)=>(EV.pop.push(RN(t0+d*.22),RN(t0+d*.45),RN(t0+d*.68)),pop(`#i1${id}`,t0+d*.22)+pop(`#i2${id}`,t0+d*.45)+pop(`#i3${id}`,t0+d*.68)+flick(id,t0,d))});
// 8 midnight, surrounding the camp
add(8,0,1,{bg:"night",light:"none",tr:"dip",ex:id=>MOON(860,300,70)+VALLEYNIGHT+TENTS(1180,.45)+RING(id,1300,11,0),cam:{s0:1.25,s1:1.05,oy:1250},fx:(id,t0,d)=>`tl.fromTo(".rg${id}",{opacity:0,y:40},{opacity:1,y:0,duration:.5,stagger:.12,ease:"power2.out",immediateRender:false},${RN(t0+.3)});`});
// 9 signal / smash jars / blow trumpets
add(9,0,.33,{bg:"night",light:"none",tr:"cut",ex:id=>MOON(860,300,70),c:[T("GD",540,{s:2.1,y:1950,act:"raise",o:{mood:"n"}})],cam:{s0:1.15,s1:1.25,oy:1150},fx:(id,t0,d)=>(EV.riser.push(RN(t0)),"")});
add(9,.33,.66,{bg:"night",light:"none",tr:"cut",ex:id=>JAR(380,1300,1.4,"ja"+id)+JAR(700,1320,1.4,"jb"+id)+[...Array(10)].map((_,i)=>`<path class="sd${id}" d="M0 0 l30 -8 l-6 30z" transform="translate(${380+(i%2)*320},1300)" fill="#c9784a" stroke="#2a1c14" stroke-width="4"/>`).join("")+`<g id="lt${id}" opacity="0">${TORCHI(380,1380,1.2)}${TORCHI(700,1400,1.2)}</g>`,cam:{s0:1.3,s1:1.38,oy:1300},fx:(id,t0,d)=>(EV.hit.push(RN(t0+.15)),EV.boom.push(RN(t0+.15)),flash(t0+.15,.7)+sh(id,t0+.15,6,14)+`tl.to("#ja${id},#jb${id}",{opacity:0,duration:.05},${RN(t0+.15)});tl.fromTo(".sd${id}",{x:0,y:0,rotation:0,opacity:1},{x:(i)=>(i%2?1:-1)*(120+i*20),y:(i)=>-200+i*30,rotation:200,opacity:0,duration:.7,ease:"power2.out",immediateRender:false},${RN(t0+.15)});tl.to("#lt${id}",{opacity:1,duration:.1},${RN(t0+.17)});`+flick(id,t0,d))});
add(9,.66,1,{bg:"night",light:"none",tr:"cut",ex:id=>HORN(380,1200,1.5)+HORN(720,1180,1.5)+`<g class="sw${id}">${[0,1,2].map(i=>`<path d="M${880+i*40} ${1020-i*30} q40 -30 0 -70" fill="none" stroke="#ffe066" stroke-width="10" stroke-linecap="round"/>`).join("")}</g>`,cam:{s0:1.2,s1:1.3,oy:1250},fx:(id,t0,d)=>(EV.boom.push(RN(t0+.1)),EV.riser.push(RN(t0)),sh(id,t0+.1,6,10)+`tl.fromTo(".sw${id}",{opacity:0,scale:.5,transformOrigin:"0% 50%"},{opacity:1,scale:1.3,duration:.3,yoyo:true,repeat:5,immediateRender:false},${RN(t0+.1)});`)});
// 10 the shout: ring of torches
add(10,0,1,{bg:"night",light:"none",tr:"cut",ex:id=>MOON(860,300,70)+VALLEYNIGHT+TENTS(1180,.45)+RING(id,1300,11,1),cam:{s0:1.05,s1:1.2,oy:1250},call:{t:"A SWORD FOR THE LORD!",at:.05,c:"#e85d04"},fx:(id,t0,d)=>(EV.boom.push(RN(t0)),EV.crowd.push(RN(t0)),flash(t0,.8)+sh(id,t0,10,16)+flick(id,t0,d)+`tl.fromTo(".rg${id}",{scale:.4,opacity:0,transformOrigin:"50% 100%"},{scale:1,opacity:1,duration:.25,stagger:.04,ease:"back.out(2)",immediateRender:false},${RN(t0)});`)});
// 11 the enemy panics and runs
add(11,0,.5,{bg:"night",light:"none",tr:"cut",ex:id=>VALLEYNIGHT+TENTS(1180,.45),c:[T("MD",300,{s:1.4,y:1700,act:"cower",o:{mood:"wow"}}),T("MD",760,{s:1.4,y:1710,flip:1,act:"headhold",o:{mood:"wow"}})],cam:{s0:1.1,s1:1.2,oy:1300},fx:(id,t0,d)=>(EV.crowd.push(RN(t0)),sh(id,t0,6,10))});
add(11,.5,1,{bg:"night",light:"none",tr:"whip",ex:id=>VALLEYNIGHT+`<g id="rn${id}">${ENEMY([0,1,2].map(r=>MOB("rn"+r,-200,1300,1250+r*100,12,.45*(1+r*.2))).join(""))}${CAMEL(200,1250,.55,1)}</g>`+RING(id,1300,9,1),cam:{s0:1.05,s1:1.1,oy:1300},fx:(id,t0,d)=>(EV.whoosh.push(RN(t0)),flick(id,t0,d)+mv(`#rn${id}`,t0,d,0,-1600,0,0,"power2.in")+`tl.fromTo("#sh${id} .mb",{y:0},{y:-16,duration:.12,yoyo:true,repeat:${RP(d,.12)},ease:"none",immediateRender:false},${RN(t0)});`)});
// 12 the lesson + end card
add(12,0,.55,{bg:"dawn",light:"holy",tr:"dip",ex:id=>ARMY(1500,.62,7,180,900),c:[T("GD",540,{s:1.8,y:1850,act:"lookup",o:{mood:"smile"}})],cam:{s0:1.1,s1:1.2,oy:1300}});
add(12,.55,1,{bg:"burst",bgA:["#ffd23f","#ffb03b"],amb:"none",light:"none",tr:"cut",ex:id=>`<g id="end${id}">${TX(540,700,"300 WHO",130,"#131313")}${TX(540,850,"TRUSTED",140,"#131313")}${TX(540,980,"JUDGES 7",64,"#7a3b00")}</g>`,cam:W_(1.06),fx:(id,t0,d)=>pop(`#end${id}`,t0+.1,.4)});
