// The Life of Jesus: a fly-over from birth to the cross, the tomb and the resurrection (landscape YouTube)
// Matthew 1-2, 26-28; Mark 1-16; Luke 1-2, 22-24; John 2, 11, 13-21; Acts 1
Object.assign(AMB_AUTO,{stableout:"stars",fields:"stars",bethlehem:"stars",desertnight:"stars",lakenight:"stars",garden:"stars",courtyard:"embers",tombnight:"stars",wilderness:"dust",storm:"rain",golgotha:"dust",golgothafar:"dust",dark:"none",heaven:"motes",skyup:"motes",tombopen:"motes",stable:"motes",mapnorth:"none",mapegypt:"none",mapgal:"none",mapjer:"none",nazareth:"motes",temple:"motes",templein:"motes",jordan:"motes",galilee:"motes",cana:"sparkle",hillside:"motes",town:"motes",house:"motes",tombrock:"dust",jerusalem:"motes",upper:"motes",pilate:"dust",tomb:"dust",tombopen:"sparkle",lockedroom:"motes",beach:"motes",mountain:"motes",herod:"motes"});
Object.assign(LIGHT_AUTO,{stableout:"night",fields:"night",bethlehem:"night",desertnight:"night",lakenight:"night",garden:"night",courtyard:"night",tombnight:"night",storm:"cool",golgotha:"dusk",golgothafar:"dusk",dark:"night",heaven:"holy",skyup:"holy",tombopen:"holy",stable:"warm",upper:"warm",lockedroom:"warm",wilderness:"warm",beach:"warm",tomb:"dusk",mapnorth:"none",mapegypt:"none",mapgal:"none",mapjer:"none"});

const TY={
 JS:{col:"#fdf6e3",col2:"#c0392b",sash:1,hair:"#5a3a22",beard:1,robe:1},
 JSB:{col:"#fdf6e3",col2:"#c0392b",sash:1,hair:"#5a3a22",robe:1},
 MA:{col:"#3a86ff",hair:"#3a2a1a",bun:1,robe:1},
 JO:{col:"#8c5a3c",hair:"#3a2a1a",beard:1,robe:1},
 GA:{col:"#ffffff",col2:"#ffd23f",sash:1,hair:"#e8c34a",robe:1,wings:1,halo:1},
 S1:{col:"#6f7544",hair:"#3a2a1a",beard:1,robe:1},S2:{col:"#b0413e",hair:"#222",robe:1},S3:{col:"#8c6a3a",beard:1,gray:1,robe:1},
 K1:{col:"#7b5cff",col2:"#ffd23f",sash:1,hair:"#222",beard:1},K2:{col:"#2a9d8f",col2:"#ffd23f",sash:1,hair:"#5a3a22",beard:1},K3:{col:"#e63946",col2:"#ffd23f",sash:1,beard:1,gray:1},
 HE:{col:"#7a0f22",col2:"#ffd23f",sash:1,hair:"#222",beard:1},
 JB:{col:"#8c6a3a",hair:"#222",beard:1,robe:1},
 PE:{col:"#2f6fd0",hair:"#3a2a1a",beard:1,robe:1},AN:{col:"#2a9d8f",hair:"#5a3a22",beard:1,robe:1},JN:{col:"#ff9f1c",hair:"#3a2a1a",robe:1},
 TH:{col:"#6f7544",hair:"#222",beard:1,robe:1},JA:{col:"#7b4a8a",hair:"#3a2a1a",beard:1,robe:1},JU:{col:"#3a5a3a",hair:"#111",beard:1,robe:1},
 LE:{col:"#cfc8b8",hair:"#5a5a5a",beard:1,robe:1},BOY:{col:"#ffd23f",hair:"#3a2a1a"},GIRL:{col:"#ff5fa8",hair:"#5a3a22",bun:1},
 LZ:{col:"#f6f2e6",hair:"#3a2a1a",beard:1,robe:1},MT:{col:"#e07a3a",hair:"#3a2a1a",bun:1,robe:1},MR:{col:"#7b5cff",hair:"#222",bun:1,robe:1},
 PR:{col:"#4a4a6a",col2:"#d4a017",sash:1,beard:1,gray:1},PR2:{col:"#5a3a6a",col2:"#d4a017",sash:1,hair:"#111",beard:1},
 RS:{col:"#b3122e",helmet:1,belt:1},PL:{col:"#fdf6e3",col2:"#7b5cff",sash:1,hair:"#111"},
 MM:{col:"#b0413e",hair:"#5a3a22",bun:1,robe:1},W2:{col:"#2a9d8f",hair:"#3a2a1a",bun:1,robe:1},CR:{col:"#8a7a6a",hair:"#3a2a1a",beard:1},
 MC:{col:"#d4a017",col2:"#7a0f22",sash:1,hair:"#222",beard:1},SV:{col:"#e8d9b5",hair:"#3a2a1a"},JAR:{col:"#5a3a22",hair:"#222",beard:1,robe:1},
};
const T=(t,x,o={})=>Object.assign({t,x,y:960,s:1.15},o);
const J=(x,o={})=>T("JS",x,o);
const GLOW=(x,y,r=240)=>HALO(x,y,r);
const CRW=(id,x0,x1,y,n,s=.8,happy=1)=>MOB(id,x0,x1,y,n,s,{happy});
const popIn=(id,t0)=>`tl.fromTo("#sh${id} .mb",{scale:0,transformOrigin:"50% 100%"},{scale:1,duration:.25,stagger:.04,ease:"back.out(2)",immediateRender:false},${RN(t0)});`;
const drift=(sel,t0,d,dx=0,dy=-20)=>mv(sel,t0,d,0,dx,0,dy,"sine.inOut");
const twinkle=(id,t0,d)=>`tl.fromTo("#sh${id} .tw",{opacity:.25},{opacity:1,duration:.6,yoyo:true,repeat:${RP(d,.6)},stagger:{each:.07,from:"random"},ease:"sine.inOut",immediateRender:false},${RN(t0)});`;
// drone map: the camera hangs over the land and the route draws itself
const route=(id,t0,d)=>`tl.fromTo("#rt${id}",{strokeDashoffset:900,opacity:0},{strokeDashoffset:0,opacity:1,duration:${RN(Math.min(2.6,d*.7))},ease:"power2.inOut",immediateRender:false},${RN(t0+.2)});`;
const ANGEL=(x,y=900,s=1.2,o={})=>T("GA",x,Object.assign({y,s,act:"raise",o:{mood:"smile"}},o));
const fly=(id,j,t0,d,dy=-40)=>`tl.fromTo("#m${id}x${j}-w",{y:0},{y:${dy},duration:1.4,yoyo:true,repeat:${RP(d,1.4)},ease:"sine.inOut",immediateRender:false},${RN(t0)});`;
const descend=(id,j,t0,from=-700,d=1.1)=>`tl.fromTo("#m${id}x${j}-w",{y:${from}},{y:0,duration:${d},ease:"power2.out",immediateRender:false},${RN(t0)});`;
const rise=(id,j,t0,d,dy=-900)=>`tl.fromTo("#m${id}x${j}-w",{y:0},{y:${dy},duration:${RN(d)},ease:"power1.in",immediateRender:false},${RN(t0)});`;
const fadeIn=(sel,t0,d=.6)=>`tl.fromTo("${sel}",{opacity:0},{opacity:1,duration:${d},ease:"power1.out",immediateRender:false},${RN(t0)});`;
const CROSSP=(id,x,y,s=.42,rot=-62)=>`<g id="cc${id}"><g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">${CROSS(0,250,1,"#7a4a22")}</g></g>`;
const SPICE=(x,y)=>`<g transform="translate(${x},${y})"><path d="M-30 0 Q-40 -50 -16 -60 L16 -60 Q40 -50 30 0Z" fill="#e8d9b5" ${S6(4)}/></g>`;

// ===================== OPENING: the fly-over =====================
B(0,[{bg:"tombnight",c:[T("RS",500,{act:"still"}),T("RS",1500,{flip:1,act:"still"})],cam:PU(1000,640,1.25),fx:(id,t0,d)=>twinkle(id,t0,d)+(EV.riser.push(RN(t0)),"")},
     {bg:"tombnight",w:.8,ex:id=>GLOW(1000,500,500),c:[T("RS",500,{act:"cower",o:{mood:"wow"}}),T("RS",1500,{flip:1,act:"fall",o:{mood:"wow"}})],cam:{s0:1.15,s1:1.3,ox:1000,oy:620},fx:(id,t0,d)=>sh(id,t0+.1,16,22)+flash(t0+.5,.9)+`tl.to("#stn${id}",{x:330,duration:.7,ease:"power3.out"},${RN(t0+.3)});`+(EV.boom.push(RN(t0+.1)),EV.thunder.push(RN(t0+.3)),"")},
     {bg:"tombopen",w:1.2,cam:{s0:1.05,s1:1.6,ox:1000,oy:700},fx:(id,t0,d)=>flash(t0,.7)+(EV.riser.push(RN(t0)),"")}]);
B(1,[{bg:"stable",ex:id=>MANGER(960,960,1.5),cam:CL(960,760,1.4),fx:(id,t0,d)=>flick(id,t0,d)},
     {bg:"golgothafar",w:.6,cam:PU(960,620,1.45),fx:(id,t0,d)=>(EV.whoosh.push(RN(t0)),"")},
     {bg:"mapnorth",w:1.4,cam:{s0:1.45,s1:1.05,ox:960,oy:520},fx:(id,t0,d)=>route(id,t0,d)+(EV.whoosh.push(RN(t0)),"")}]);

// ===================== BIRTH =====================
B(2,[{bg:"nazareth",c:[T("MA",760,{act:"walk",dx:260,o:{mood:"smile"}})],cam:PN(120)},
     {bg:"nazareth",c:[T("MA",960,{s:1.5,y:1100,act:"idle",o:{mood:"smile"}})],cam:CL(960,HY(1.5,1100)+60,1.6)}]);
B(3,[{bg:"house",ex:id=>GLOW(1300,560,380),c:[T("MA",620,{act:"cower",o:{mood:"wow"}}),ANGEL(1300,960,1.2)],cam:W_(1.1),fx:(id,t0,d)=>flash(t0+.15,.7)+fly(id,1,t0,d,-30)+(EV.riser.push(RN(t0)),"")},
     {bg:"house",ex:id=>GLOW(1100,500,420),c:[ANGEL(1100,980,1.45,{act:"spread",talk:true})],cam:CL(1100,HY(1.45,980)+80,1.5),fx:(id,t0,d)=>fly(id,0,t0,d,-20)},
     {bg:"house",c:[T("MA",960,{s:1.5,y:1100,act:"bow",o:{mood:"smile"}})],cam:CL(960,HY(1.5,1100)+80,1.55)}]);
B(4,[{bg:"nazareth",c:[T("JO",820,{o:{mood:"smile"}}),T("MA",1100,{flip:1,o:{mood:"smile"}})],cam:PU(960,640)},
     {bg:"mapnorth",cam:PO(960,560,1.15),fx:(id,t0,d)=>route(id,t0,d)},
     {bg:"road",ex:id=>DONKEY(560,880,.8,0,"dk"),c:[T("MA",545,{y:850,s:.9,o:{mood:"smile",pose:"sit"}}),T("JO",380,{act:"walk",dx:900,o:{mood:"n"}})],cam:W_(1.08),fx:(id,t0,d)=>mv("#sh"+id+" .dk",t0,d,0,900)+slide(id,0,t0,900,d+OV)}]);
B(5,[{bg:"bethlehem",ex:id=>CRW(id,200,1700,1000,14,.7,0),c:[T("JO",700,{act:"point",o:{mood:"sad"}}),T("MA",960,{o:{mood:"sad"}})],cam:PU(840,650),fx:(id,t0,d)=>twinkle(id,t0,d)}]);
B(6,[{bg:"stableout",cam:PU(960,700,1.35),fx:(id,t0,d)=>twinkle(id,t0,d)},
     {bg:"stable",ex:id=>MANGER(960,900,1.15),c:[T("MA",620,{act:"bow",o:{mood:"smile"}}),T("JO",1300,{flip:1,act:"bow",o:{mood:"smile"}})],cam:PU(960,700,1.22),fx:(id,t0,d)=>flick(id,t0,d)},
     {bg:"stable",ex:id=>MANGER(960,960,1.6),cam:CL(960,760,1.45),fx:(id,t0,d)=>flick(id,t0,d)+(EV.ding.push(RN(t0+.3)),"")}]);
B(7,[{bg:"fields",c:[T("S1",560,{act:"sway",o:{mood:"n"}}),T("S2",780,{s:1.05,o:{mood:"smile"}}),T("S3",1400,{flip:1,act:"think",o:{mood:"n"}})],cam:PN(130),fx:(id,t0,d)=>twinkle(id,t0,d)+flick(id,t0,d)}]);
B(8,[{bg:"fields",ex:id=>GLOW(960,380,700),c:[ANGEL(960,620,1.1),T("S1",420,{act:"cower",o:{mood:"wow"}}),T("S2",620,{act:"cower",o:{mood:"wow"}}),T("S3",1500,{flip:1,act:"cower",o:{mood:"wow"}})],cam:PO(960,560,1.35),light:"holy",fx:(id,t0,d)=>flash(t0+.05,.9)+descend(id,0,t0,-600,1.2)+(EV.boom.push(RN(t0+.1)),EV.riser.push(RN(t0)),"")}]);
B(9,[{bg:"fields",ex:id=>GLOW(960,420,520),c:[ANGEL(960,760,1.35,{act:"spread",talk:true})],cam:CL(960,HY(1.35,760)+90,1.5),light:"holy",fx:(id,t0,d)=>fly(id,0,t0,d,-24)},
     {bg:"fields",ex:id=>GLOW(960,300,500),c:[T("S1",700,{act:"lookup",o:{mood:"wow"}}),T("S2",960,{act:"lookup",o:{mood:"wow"}}),T("S3",1220,{flip:1,act:"lookup",o:{mood:"wow"}})],cam:PU(960,620),light:"holy"}]);
B(10,[{bg:"fields",ex:id=>GLOW(960,300,900),c:[ANGEL(360,460,.7),ANGEL(700,360,.75),ANGEL(1060,330,.8),ANGEL(1400,400,.75),ANGEL(1660,500,.7)],cam:PO(960,500,1.3),light:"holy",fx:(id,t0,d)=>[0,1,2,3,4].map(j=>descend(id,j,t0+j*.15,-500,1)+fly(id,j,t0+1.2,d,-30)).join("")+(EV.riser.push(RN(t0)),"")}]);
B(11,[{bg:"bethlehem",c:[T("S1",300,{act:"run",dx:700}),T("S2",120,{act:"run",dx:760}),T("S3",-60,{act:"run",dx:780})],cam:PN(160),fx:(id,t0,d)=>twinkle(id,t0,d)},
      {bg:"stable",ex:id=>MANGER(960,920,1.1),c:[T("S1",420,{act:"kneel",o:{mood:"smile"}}),T("S2",620,{act:"kneel",o:{mood:"smile"}}),T("MA",1280,{flip:1,o:{mood:"smile"}}),T("JO",1520,{flip:1,o:{mood:"smile"}})],cam:PU(960,680),fx:(id,t0,d)=>flick(id,t0,d)}]);
B(12,[{bg:"desertnight",ex:id=>`<g class="cml">${CAMEL(560,900,.9)+CAMEL(1000,920,.9)+CAMEL(1440,900,.9)}</g>`,c:[T("K1",400,{s:.9,act:"walk",dx:600}),T("K2",840,{s:.9,act:"walk",dx:600}),T("K3",1280,{s:.9,act:"walk",dx:600,o:{mood:"smile"}})],cam:PN(140),fx:(id,t0,d)=>mv("#sh"+id+" .cml",t0,d,0,600)+twinkle(id,t0,d)},
      {bg:"desertnight",c:[T("K3",960,{s:1.5,y:1110,act:"point",flip:1,o:{mood:"wow"}})],cam:CL(960,HY(1.5,1110)+60,1.5)}]);
B(13,[{bg:"stable",ex:id=>MANGER(1240,920,1.1)+GOLD(700,980),c:[T("K1",420,{act:"kneel",o:{mood:"smile"}}),T("K2",680,{act:"bow",o:{mood:"smile"}}),T("K3",900,{act:"bow",o:{mood:"smile"}}),T("MA",1560,{flip:1,o:{mood:"smile"}})],cam:PU(960,660),fx:(id,t0,d)=>flick(id,t0,d)},
      {bg:"stable",ex:id=>MANGER(960,960,1.5)+GOLD(560,990),cam:CL(900,760,1.4),fx:(id,t0,d)=>flick(id,t0,d)+(EV.ding.push(RN(t0+.2)),"")}]);
B(14,[{bg:"herod",c:[T("HE",1390,{s:1.25,y:930,act:"think",o:{mood:"n"}}),T("RS",500),T("RS",760)],cam:W_(1.1)},
      {bg:"herod",c:[T("HE",960,{s:1.4,act:"point",o:{mood:"sad"}})],cam:CL(960,HY(1.4,960)+70,1.6),fx:(id,t0,d)=>(EV.boom.push(RN(t0+.3)),"")}]);
B(15,[{bg:"stable",ex:id=>GLOW(1300,560,360),c:[T("JO",640,{act:"lie",o:{mood:"n"}}),ANGEL(1300,960,1.15)],cam:PU(960,700),light:"night",fx:(id,t0,d)=>fly(id,1,t0,d,-24)},
      {bg:"mapegypt",cam:PO(960,560,1.15),fx:(id,t0,d)=>route(id,t0,d)},
      {bg:"desertnight",ex:id=>DONKEY(900,880,.8,1,"dk"),c:[T("MA",915,{y:850,s:.9,flip:1,o:{pose:"sit"}}),T("JO",1120,{flip:1,act:"walk",dx:-700})],cam:W_(1.08),fx:(id,t0,d)=>mv("#sh"+id+" .dk",t0,d,0,-700)+slide(id,0,t0,-700,d+OV)+twinkle(id,t0,d)}]);
B(16,[{bg:"nazareth",c:[T("JO",620,{o:{mood:"smile"}}),T("JSB",900,{s:.75,act:"cheer",o:{mood:"smile"}}),T("MA",1160,{flip:1,o:{mood:"smile"}})],cam:PU(900,700)}]);
B(17,[{bg:"jerusalem",ex:id=>CRW(id,150,1750,1010,16,.65,1),c:[T("JO",700,{act:"walk",dx:260}),T("JSB",900,{s:.8,act:"walk",dx:260}),T("MA",1060,{act:"walk",dx:260})],cam:PO(960,600,1.3),fx:(id,t0,d)=>bob(id,t0,d)}]);
B(18,[{bg:"templein",c:[T("PR",420,{act:"think"}),T("PR2",680,{act:"lookup",o:{mood:"wow"}}),T("JSB",1000,{s:.85,act:"spread",talk:true,o:{mood:"smile"}}),T("PR",1320,{flip:1,o:{mood:"wow"}})],cam:PU(960,640)},
      {bg:"templein",c:[T("MA",420,{act:"run",dx:300,o:{mood:"wow"}}),T("JSB",1250,{s:.95,flip:1,act:"spread",talk:true,o:{mood:"smile"}})],cam:W_(1.12)},
      {bg:"templein",c:[T("JSB",960,{s:1.4,y:1110,act:"idle",talk:true,o:{mood:"smile"}})],cam:CL(960,HY(1.4,1110)+60,1.6)}]);
B(19,[{bg:"nazareth",ex:id=>`<rect x="700" y="880" width="520" height="40" fill="#c98d5a" ${S6(6)}/>`,c:[T("JO",520,{act:"strike",o:{mood:"smile"}}),J(1100,{act:"strike",o:{mood:"smile"}})],cam:PU(820,640),fx:(id,t0,d)=>(EV.hit.push(RN(t0+.5),RN(t0+1.6)),"")}]);

// ===================== BAPTISM AND THE WILDERNESS =====================
B(20,[{bg:"mapgal",cam:PO(960,560,1.15),fx:(id,t0,d)=>route(id,t0,d)},
      {bg:"jordan",c:[J(300,{act:"walk",dx:560,o:{mood:"smile"}})],cam:PN(130),fx:(id,t0,d)=>ripple(id,t0,d)}]);
B(21,[{bg:"jordan",ex:id=>CRW(id,1150,1800,880,7,.7,1),c:[T("JB",700,{act:"raise",talk:true,o:{mood:"smile"}}),T("S2",960,{act:"bow"})],cam:PU(800,640),fx:(id,t0,d)=>ripple(id,t0,d)}]);
B(22,[{bg:"jordan",c:[T("JB",760,{y:1000,act:"spread",o:{mood:"smile"}}),J(1000,{y:1010,act:"bow"})],cam:PU(880,680),fx:(id,t0,d)=>ripple(id,t0,d)+pull(id,1,t0+.4,90,.5)+`tl.to("#m${id}x1-w",{y:0,duration:.5,ease:"power2.out"},${RN(t0+1.2)});`+(EV.splash.push(RN(t0+.5),RN(t0+1.2)),"")},
      {bg:"jordan",ex:id=>`<rect x="-700" y="-700" width="3320" height="900" fill="${rad("#fffbe0","rgba(255,240,180,0)")}" opacity=".9"/>`+DOVE(960,180,1.1,id),c:[J(960,{s:1.4,y:1110,act:"lookup",o:{mood:"smile"}})],cam:PO(960,600,1.4),light:"holy",fx:(id,t0,d)=>`tl.fromTo("#dv${id}",{y:-400},{y:120,duration:${RN(d*.8)},ease:"sine.out",immediateRender:false},${RN(t0)});`+flash(t0,.5)+(EV.riser.push(RN(t0)),"")}]);
B(23,[{bg:"heaven",cam:PU(960,300,1.25),light:"holy",fx:(id,t0,d)=>(EV.boom.push(RN(t0+.1)),"")},
      {bg:"jordan",ex:id=>DOVE(960,300,.9,id),c:[J(960,{s:1.4,y:1110,act:"spread",o:{mood:"smile"}})],cam:CL(960,HY(1.4,1110)+60,1.5),light:"holy"}]);
B(24,[{bg:"wilderness",c:[J(400,{act:"walk",dx:700,o:{mood:"n"}})],cam:PN(150)},
      {bg:"wilderness",c:[J(960,{act:"still",p0:POSES.kneelpray,o:{mood:"n"}})],cam:PU(960,640,1.3),toNight:1}]);
B(25,[{bg:"wilderness",ex:id=>`<g id="dvl${id}"><ellipse cx="1360" cy="620" rx="160" ry="260" fill="#2a1a2a" opacity=".85"/><circle cx="1320" cy="480" r="10" fill="#e63946"/><circle cx="1400" cy="480" r="10" fill="#e63946"/></g>`,c:[J(760,{act:"point",talk:true,o:{mood:"n"}})],cam:PU(1000,600),light:"dusk",fx:(id,t0,d)=>fadeIn("#dvl"+id,t0,.8)+`tl.to("#dvl${id}",{opacity:0,duration:.8},${RN(t0+d-.6)});`}]);

// ===================== DISCIPLES AND MIRACLES =====================
B(26,[{bg:"mapgal",cam:PO(960,560,1.15),fx:(id,t0,d)=>route(id,t0,d)},
      {bg:"galilee",c:[J(200,{act:"walk",dx:500}),T("PE",1200,{flip:1,act:"strike"}),T("AN",1500,{flip:1,act:"strike"})],cam:PN(120),fx:(id,t0,d)=>ripple(id,t0,d)}]);
B(27,[{bg:"galilee",c:[J(760,{act:"spread",talk:true,o:{mood:"smile"}}),T("PE",1150,{flip:1,o:{mood:"wow"}}),T("AN",1400,{flip:1,o:{mood:"wow"}})],cam:PU(960,640)},
      {bg:"galilee",c:[J(500,{act:"walk",dx:-500}),T("PE",900,{act:"walk",dx:-500,flip:1}),T("AN",1150,{act:"walk",dx:-500,flip:1})],cam:PN(-130)}]);
B(28,[{bg:"road",c:[J(360,{act:"walk",dx:600,o:{mood:"smile"}}),...["PE","AN","JN","JA","TH","JU"].map((t,i)=>T(t,140-i*190,{s:1,act:"walk",dx:600}))],cam:PN(180)}]);
B(29,[{bg:"cana",ex:id=>JARS(1100,930,4,0),c:[J(600,{act:"point",o:{mood:"smile"}}),T("SV",880,{o:{mood:"wow"}})],cam:PU(900,660)},
      {bg:"cana",ex:id=>`<g id="wa${id}">${JARS(700,980,4,0)}</g><g id="wi${id}" opacity="0">${JARS(700,980,4,1)}</g>`,cam:CL(880,820,1.45),fx:(id,t0,d)=>`tl.to("#wi${id}",{opacity:1,duration:.5},${RN(t0+d*.35)});tl.to("#wa${id}",{opacity:0,duration:.5},${RN(t0+d*.35)});`+(EV.ding.push(RN(t0+d*.35)),"")},
      {bg:"cana",ex:id=>CRW(id,200,1700,1000,14,.75,1),cam:PO(960,600,1.3),fx:(id,t0,d)=>bob(id,t0,d)}]);
B(30,[{bg:"mapjer",cam:{s0:1.1,s1:1.25,ox:1000,oy:520},fx:(id,t0,d)=>route(id,t0,d)},
      {bg:"town",ex:id=>CRW(id,900,1750,1000,9,.75,1),c:[J(560,{act:"spread",talk:true,o:{mood:"smile"}})],cam:PU(800,640)}]);
B(31,[{bg:"hillside",ex:id=>CRW(id,-100,2000,1000,26,.62,1),c:[J(960,{y:720,s:.8,act:"walk",dx:120})],cam:PO(960,600,1.4),fx:(id,t0,d)=>popIn(id,t0)},
      {bg:"hillside",ex:id=>CRW(id,100,1800,1020,18,.7,1),c:[J(960,{y:760,s:.95,p0:{},act:"spread",talk:true,o:{mood:"smile"}})],cam:PU(960,560,1.2)}]);
B(32,[{bg:"hillside",c:[J(960,{s:1.45,y:1090,act:"spread",talk:true,o:{mood:"smile"}})],cam:CL(960,HY(1.45,1090)+70,1.55)},
      {bg:"hillside",ex:id=>CRW(id,100,1800,1020,18,.72,1),c:[J(960,{y:760,s:.95,act:"raise",talk:true,o:{mood:"smile"}})],cam:W_(1.1),fx:(id,t0,d)=>bob(id,t0,d)}]);
B(33,[{bg:"town",ex:id=>CRW(id,1150,1800,1000,7,.75,0),c:[J(560,{act:"walk",dx:200,o:{mood:"smile"}})],cam:PN(110)},
      {bg:"town",c:[T("LE",1100,{flip:1,act:"kneel",o:{mood:"sad"}}),J(700,{o:{mood:"n"}})],cam:PU(900,700)},
      {bg:"town",c:[T("LE",960,{s:1.4,y:1100,act:"lookup",talk:true,o:{mood:"sad"}})],cam:CL(960,HY(1.4,1100)+70,1.5)}]);
B(34,[{bg:"town",c:[J(760,{act:"reach",p0:POSES.reach,o:{mood:"smile"}}),T("LE",1120,{flip:1,act:"kneel",o:{mood:"sad"}})],cam:PU(940,700,1.35),light:"holy",fx:(id,t0,d)=>flash(t0+d*.6,.5)+(EV.ding.push(RN(t0+d*.6)),"")},
      {bg:"town",c:[T("LE",960,{col:"#fdf6e3",s:1.3,y:1080,act:"cheer",o:{mood:"smile",col:"#fdf6e3"}})],cam:PU(960,620,1.3),light:"holy",fx:(id,t0,d)=>(EV.pop.push(RN(t0+.1)),"")}]);
B(35,[{bg:"town",c:[T("CR",960,{s:1.3,y:1080,act:"lookup",o:{mood:"wow"}})],cam:CL(960,HY(1.3,1080)+60,1.6),light:"holy"},
      {bg:"town",c:[T("JA",360,{act:"walk",dx:900,o:{mood:"smile"}})],cam:PN(120)},
      {bg:"town",c:[T("GIRL",960,{s:1.1,act:"cheer",o:{mood:"smile"}}),T("BOY",700,{s:.9,act:"jump"})],cam:PU(860,620)}]);
B(36,[{bg:"lakenight",ex:id=>BOATL(960,760,.9,0,"bt")+`<g id="dsp${id}">`+[700,880,1060].map(x=>`<circle cx="${x}" cy="640" r="34" fill="#fdf6e3" ${S6(5)}/>`).join("")+`</g>`,cam:PN(120),fx:(id,t0,d)=>sway("#sh"+id+" .bt",t0,d,2,"960 760")+ripple(id,t0,d)+twinkle(id,t0,d)}]);
B(37,[{bg:"storm",ex:id=>BOATL(960,760,1,0,"bt"),cam:{s0:1.1,s1:1.25},fx:(id,t0,d)=>sway("#sh"+id+" .bt",t0,d,10,"960 760")+flash(t0+.2,.8)+sh(id,t0+.2,10,16)+(EV.thunder.push(RN(t0+.2)),EV.splash.push(RN(t0+.9)),"")},
      {bg:"storm",w:.6,c:[T("AN",960,{s:1.45,y:1110,act:"cower",o:{mood:"wow"}})],cam:CL(960,HY(1.45,1110)+70,1.5),fx:(id,t0,d)=>sh(id,t0,12,14)+(EV.splash.push(RN(t0+.2)),"")},
      {bg:"storm",w:.7,ex:id=>BOATL(900,700,.9,0,"bt")+`<g id="wv${id}"><path d="M-700 1200 Q100 700 700 760 Q1100 800 1500 520 Q1650 430 1780 520 Q1700 560 1720 640 Q1900 560 2620 700 L2620 1800 L-700 1800Z" fill="#14396e" ${S6(8)}/><path d="M700 760 Q1100 800 1500 520 Q1650 430 1780 520 Q1700 560 1720 640" fill="none" stroke="#e8f6ff" stroke-width="26" stroke-linecap="round"/>${[0,1,2,3,4,5].map(i=>`<circle cx="${1450+i*55}" cy="${470+(i%3)*30}" r="${10+(i%3)*5}" fill="#e8f6ff"/>`).join("")}</g>`,cam:{s0:1.2,s1:1.05},fx:(id,t0,d)=>`tl.fromTo("#wv${id}",{y:420,x:120},{y:-60,x:-60,duration:.7,ease:"power2.out",immediateRender:false},${RN(t0)});`+sway("#sh"+id+" .bt",t0,d,14,"900 700")+flash(t0+.35,.6)+sh(id,t0+.4,8,14)+(EV.splash.push(RN(t0+.3)),"")},
      {bg:"storm",c:[J(960,{s:1.3,y:1080,act:"sleep"}),T("PE",500,{act:"cower",o:{mood:"wow"}})],cam:PU(860,700,1.3),fx:(id,t0,d)=>sh(id,t0+.3,8,10)}]);
B(38,[{bg:"storm",c:[T("PE",960,{s:1.45,y:1100,act:"headhold",p0:POSES.headhold,talk:true,o:{mood:"wow"}})],cam:CL(960,HY(1.45,1100)+70,1.5),fx:(id,t0,d)=>sh(id,t0+.2,6,8)+(EV.thunder.push(RN(t0)),"")},
      {bg:"storm",ex:id=>BOATL(960,820,1.1,0,"bt"),c:[J(960,{y:780,s:1.05,act:"raise",talk:true,o:{mood:"n"}})],cam:{s0:1.05,s1:1.4,ox:960,oy:560},fx:(id,t0,d)=>flash(t0+d*.7,.9)+sh(id,t0+d*.7,6,10)+(EV.boom.push(RN(t0+d*.7)),"")},
      {bg:"lakenight",w:.5,ex:id=>BOATL(960,760,.9,0,"bt"),cam:PO(960,560,1.4),fx:(id,t0,d)=>ripple(id,t0,d)}]);
B(39,[{bg:"lakenight",ex:id=>BOATL(960,760,.9,0,"bt"),cam:PO(960,560,1.3),fx:(id,t0,d)=>ripple(id,t0,d)+twinkle(id,t0,d)},
      {bg:"lakenight",c:[T("PE",700,{act:"lookup",o:{mood:"wow"}}),T("AN",960,{act:"lookup",talk:true,o:{mood:"wow"}}),T("JN",1220,{flip:1,act:"lookup",o:{mood:"wow"}})],cam:PU(960,640)}]);
B(40,[{bg:"hillside",ex:id=>CRW(id,-200,2100,960,34,.55,0)+CRW(id+"b",-100,2000,1060,24,.68,0),cam:PO(960,620,1.5),fx:(id,t0,d)=>popIn(id,t0)+(EV.crowd.push(RN(t0)),"")}]);
B(41,[{bg:"hillside",ex:id=>LOAVES(1060,900,1.1),c:[T("BOY",800,{s:.95,act:"raise",o:{mood:"smile"}}),T("AN",1300,{flip:1,act:"point",o:{mood:"n"}})],cam:PU(1000,700)},
      {bg:"hillside",ex:id=>LOAVES(960,800,2.2),cam:CL(960,760,1.3),fx:(id,t0,d)=>(EV.pop.push(RN(t0+.2)),"")}]);
B(42,[{bg:"hillside",ex:id=>LOAVES(960,700,1),c:[J(960,{y:900,s:1.1,act:"lookup",o:{mood:"smile"}})],cam:PU(960,560,1.3),light:"holy"},
      {bg:"hillside",ex:id=>CRW(id,-200,2100,960,30,.58,1)+CRW(id+"b",-100,2000,1060,22,.7,1),cam:W_(1.12),fx:(id,t0,d)=>bob(id,t0,d)},
      {bg:"hillside",ex:id=>BASKETS(620,880,12,1),cam:PU(960,860,1.3),fx:(id,t0,d)=>`tl.fromTo("#sh${id} g[transform*='translate(']",{opacity:0},{opacity:1,duration:.2,stagger:.08,immediateRender:false},${RN(t0)});`}]);
B(43,[{bg:"storm",ex:id=>BOATL(960,760,.9,0,"bt"),cam:PN(100),fx:(id,t0,d)=>sway("#sh"+id+" .bt",t0,d,6,"960 760")}]);
B(44,[{bg:"lakenight",ex:id=>GLOW(400,560,260),c:[J(260,{y:760,act:"walk",dx:600,o:{mood:"smile"}})],cam:PN(120),fx:(id,t0,d)=>ripple(id,t0,d)+`tl.fromTo("#sh${id} circle[opacity='.8']",{x:0},{x:600,duration:${RN(d+OV)},ease:"none",immediateRender:false},${RN(t0)});`},
      {bg:"lakenight",ex:id=>BOATL(400,780,.8,0,"bt"),c:[T("PE",640,{y:760,act:"walk",dx:300,o:{mood:"wow"}}),J(1400,{y:760,flip:1,act:"spread",o:{mood:"smile"}})],cam:PU(960,600)}]);
B(45,[{bg:"storm",c:[T("PE",960,{y:820,s:1.2,act:"cower",o:{mood:"wow"}})],cam:PU(960,600,1.3),fx:(id,t0,d)=>pull(id,0,t0+.4,200,1.4,"power1.in")+(EV.splash.push(RN(t0+.6)),"")},
      {bg:"storm",c:[T("PE",960,{y:960,s:1.4,act:"raise",talk:true,o:{mood:"wow"}})],cam:CL(960,HY(1.4,960)+60,1.5)},
      {bg:"lakenight",c:[J(760,{y:800,act:"reach",p0:POSES.reach,o:{mood:"smile"}}),T("PE",1100,{y:860,flip:1,act:"reach",p0:POSES.reach,o:{mood:"wow"}})],cam:PU(930,600,1.3),fx:(id,t0,d)=>`tl.fromTo("#m${id}x1-w",{y:60},{y:0,duration:.6,ease:"back.out(2)",immediateRender:false},${RN(t0+.3)});`}]);
B(46,[{bg:"town",c:[J(960,{act:"spread",o:{mood:"smile"}}),T("BOY",700,{s:.7,act:"jump"}),T("GIRL",1200,{s:.7,act:"cheer",o:{mood:"smile"}}),T("BOY",1380,{s:.65,act:"cheer"})],cam:PU(960,640)},
      {bg:"house",ex:id=>TABLE(960,940,1100),c:[T("MC",560,{o:{mood:"smile"}}),J(960,{talk:true,o:{mood:"smile"}}),T("CR",1360,{flip:1,o:{mood:"smile"}})],cam:W_(1.1)},
      {bg:"house",c:[J(960,{s:1.45,y:1100,act:"spread",talk:true,o:{mood:"smile"}})],cam:CL(960,HY(1.45,1100)+70,1.5)}]);
B(47,[{bg:"house",c:[T("LZ",960,{act:"lie",o:{mood:"sad"}}),T("MT",620,{act:"bow",o:{mood:"sad"}}),T("MR",1300,{flip:1,act:"bow",o:{mood:"sad"}})],cam:PU(960,760),light:"dusk"},
      {bg:"tombrock",c:[T("MT",500,{o:{mood:"sad"}}),T("MR",720,{act:"bow",o:{mood:"sad"}})],cam:PN(110)}]);
B(48,[{bg:"tombrock",c:[J(960,{s:1.4,y:1100,act:"bow",o:{mood:"sad"}})],ex:id=>TEAR(990,HY(1.4,1100)+60,id),cam:CL(960,HY(1.4,1100)+70,1.55),fx:(id,t0,d)=>`tl.fromTo("#sh${id} .tear${id}",{y:0,opacity:1},{y:60,opacity:0,duration:1.2,repeat:2,ease:"power1.in",immediateRender:false},${RN(t0+.3)});`},
      {bg:"tombrock",c:[J(560,{act:"spread",talk:true,o:{mood:"n"}}),T("MT",300,{o:{mood:"sad"}})],cam:PU(820,640)},
      {bg:"tombrock",c:[J(560,{act:"point",p0:{aR:100,eR:0},talk:true,o:{mood:"n"}})],cam:PU(900,600,1.2),fx:(id,t0,d)=>(EV.riser.push(RN(t0)),"")}]);
B(49,[{bg:"tombrockopen",c:[T("LZ",1250,{s:.9,y:860,act:"walk",dx:-260,o:{mood:"smile"}}),T("MT",360,{act:"cheer",o:{mood:"smile"}}),T("MR",600,{act:"cheer",o:{mood:"smile"}})],cam:PU(1000,600),light:"holy",fx:(id,t0,d)=>flash(t0,.5)+fadeIn("#m"+id+"x0-w",t0,.9)+(EV.ding.push(RN(t0+.3)),"")}]);

// ===================== JERUSALEM =====================
B(50,[{bg:"templein",c:[T("PR",620,{act:"think",o:{mood:"sad"}}),T("PR2",900,{act:"point",talk:true,o:{mood:"sad"}}),T("PR",1240,{flip:1,act:"think",o:{mood:"sad"}})],cam:PU(940,660),light:"dusk",fx:(id,t0,d)=>(EV.boom.push(RN(t0+d*.5)),"")}]);
B(51,[{bg:"mapjer",cam:PO(960,560,1.15),fx:(id,t0,d)=>route(id,t0,d)},
      {bg:"jerusalem",ex:id=>DONKEY(760,900,.9,0,"dk"),c:[J(745,{y:875,s:.95,o:{mood:"smile",pose:"sit"}})],cam:PU(860,660,1.25)}]);
B(52,[{bg:"jerusalem",ex:id=>[...Array(9)].map((_,i)=>`<path d="M${100+i*210} 1000 q40 -30 90 -10" stroke="#2f9e5b" stroke-width="14" fill="none" stroke-linecap="round"/>`).join("")+CRW(id,100,1800,1010,16,.72,1),cam:PO(960,640,1.35),fx:(id,t0,d)=>bob(id,t0,d)+(EV.crowd.push(RN(t0)),"")},
      {bg:"jerusalem",ex:id=>CRW(id,100,1800,1010,16,.8,1),cam:PU(960,700,1.25),fx:(id,t0,d)=>`tl.fromTo("#sh${id} .mb",{y:0},{y:-30,duration:.25,yoyo:true,repeat:${RP(d,.25)},stagger:{each:.04,from:"random"},ease:"sine.inOut",immediateRender:false},${RN(t0)});`},
      {bg:"jerusalem",ex:id=>DONKEY(960,960,1.2,0,"dk"),c:[J(940,{y:945,s:1.2,act:"raise",o:{mood:"smile",pose:"sit"}})],cam:PU(960,640,1.3)}]);
B(53,[{bg:"templein",ex:id=>`<g id="tb${id}"><rect x="1000" y="860" width="420" height="40" fill="#8c5a3c" ${S6(6)}/>`+[0,1,2,3,4].map(i=>COIN(1060+i*70,850,16)).join("")+`</g>`,c:[J(700,{act:"strike",o:{mood:"n"}}),T("MC",1500,{flip:1,act:"cower",o:{mood:"wow"}})],cam:PU(1000,660),fx:(id,t0,d)=>`tl.to("#tb${id}",{rotation:70,svgOrigin:"1420 900",y:60,duration:.4,ease:"power2.in"},${RN(t0+.55)});tl.to("#sh${id} .coin",{y:180,x:(i)=>i*60-120,duration:.6,ease:"bounce.out",stagger:.05},${RN(t0+.6)});`+sh(id,t0+.6)+(EV.hit.push(RN(t0+.6)),"")},
      {bg:"templein",w:.6,ex:id=>`<g transform="translate(980,860) rotate(-75)"><rect x="-210" y="-20" width="420" height="40" fill="#8c5a3c" ${S6(6)}/></g>`+[0,1,2,3,4,5,6,7].map(i=>COIN(660+i*85,560+(i%3)*40,24)).join(""),cam:CL(960,760,1.3),fx:(id,t0,d)=>`tl.fromTo("#sh${id} .coin",{y:-360,rotation:0},{y:300,rotation:360,duration:.7,stagger:.06,ease:"bounce.out",immediateRender:false},${RN(t0)});`+sh(id,t0+.4,8,12)+(EV.hit.push(RN(t0+.3),RN(t0+.6)),EV.ding.push(RN(t0+.5)),"")},
      {bg:"templein",w:.6,c:[T("MC",500,{act:"run",dx:-500,flip:1,o:{mood:"wow"}}),T("SV",900,{act:"run",dx:-600,flip:1,o:{mood:"wow"}})],cam:PN(-160),fx:(id,t0,d)=>(EV.whoosh.push(RN(t0)),"")},
      {bg:"templein",c:[J(960,{s:1.45,y:1100,act:"point",talk:true,o:{mood:"n"}})],cam:CL(960,HY(1.45,1100)+70,1.5)}]);
B(54,[{bg:"templein",ex:id=>`<g id="bag${id}"><ellipse cx="960" cy="860" rx="60" ry="50" fill="#a0612f" ${S6(5)}/></g>`+[0,1,2,3].map(i=>COIN(900+i*40,800-i*10,14)).join(""),c:[T("JU",640,{act:"reach",p0:POSES.reach,o:{mood:"n"}}),T("PR",1280,{flip:1,act:"point",o:{mood:"n"}})],cam:PU(960,700,1.3),light:"dusk",fx:(id,t0,d)=>`tl.from("#sh${id} .coin",{y:-200,opacity:0,stagger:.12,duration:.4,ease:"bounce.out",immediateRender:false},${RN(t0+.3)});`+(EV.ding.push(RN(t0+.4)),"")}]);

// ===================== THE LAST SUPPER AND THE GARDEN =====================
B(55,[{bg:"upper",ex:id=>TABLE(960,920,1400),c:[T("PE",380,{o:{mood:"smile"}}),T("AN",600,{o:{mood:"smile"}}),J(960,{talk:false,o:{mood:"smile"}}),T("JN",1260,{flip:1,o:{mood:"smile"}}),T("JU",1520,{flip:1,o:{mood:"n"}})],cam:PO(960,620,1.3),fx:(id,t0,d)=>flick(id,t0,d)}]);
B(56,[{bg:"upper",c:[J(760,{act:"kneel",o:{mood:"smile"}}),T("PE",1150,{flip:1,o:{mood:"wow"}})],ex:id=>`<ellipse cx="960" cy="960" rx="90" ry="26" fill="#c9b8a0" ${S6(5)}/>`,cam:PU(960,700,1.3),fx:(id,t0,d)=>flick(id,t0,d)},
      {bg:"upper",ex:id=>TABLE(960,980,900),c:[J(960,{y:900,act:"lift",p0:POSES.lift,o:{mood:"smile"}})],cam:PU(960,560,1.3),light:"holy",fx:(id,t0,d)=>flick(id,t0,d)},
      {bg:"upper",ex:id=>`<g transform="translate(960,640)"><ellipse cx="-60" cy="0" rx="90" ry="44" fill="#e0a85a" ${S6(5)}/><ellipse cx="80" cy="10" rx="80" ry="40" fill="#d89a4a" ${S6(5)}/></g>`,c:[J(960,{s:1.4,y:1120,act:"idle",talk:true,o:{mood:"smile"}})],cam:CL(960,HY(1.4,1120)+90,1.5),fx:(id,t0,d)=>flick(id,t0,d)}]);
B(57,[{bg:"upper",ex:id=>`<g transform="translate(960,560)"><path d="M-40 0 L-30 -90 L30 -90 L40 0Z" fill="#d4a017" ${S6(5)}/><rect x="-10" y="0" width="20" height="60" fill="#d4a017" ${S6(4)}/><ellipse cx="0" cy="64" rx="50" ry="12" fill="#d4a017" ${S6(4)}/></g>`+GLOW(960,520,260),cam:CL(960,560,1.6),light:"holy",fx:(id,t0,d)=>flick(id,t0,d)},
      {bg:"upper",ex:id=>TABLE(960,920,1400),c:[T("PE",380),T("AN",600),J(960,{talk:true,act:"spread",o:{mood:"n"}}),T("JN",1260,{flip:1}),T("JU",1520,{flip:1,o:{mood:"n"}})],cam:W_(1.12),fx:(id,t0,d)=>flick(id,t0,d)}]);
B(58,[{bg:"upper",c:[J(700,{act:"point",talk:true,o:{mood:"sad"}}),T("PE",1180,{flip:1,act:"spread",o:{mood:"wow"}})],cam:PU(940,660),fx:(id,t0,d)=>flick(id,t0,d)},
      {bg:"upper",c:[T("PE",960,{s:1.45,y:1100,act:"shake",seq:[[0,"shake"]],o:{mood:"wow"}})],cam:CL(960,HY(1.45,1100)+70,1.55),fx:(id,t0,d)=>flick(id,t0,d)}]);
B(59,[{bg:"garden",c:[J(300,{act:"walk",dx:560,o:{mood:"sad"}}),T("PE",80,{act:"walk",dx:500}),T("JN",-100,{act:"walk",dx:480})],cam:PN(140),fx:(id,t0,d)=>twinkle(id,t0,d)}]);
B(60,[{bg:"garden",ex:id=>`<ellipse cx="960" cy="960" rx="200" ry="50" fill="#4a4a5a" ${S6(6)}/>`,c:[J(960,{act:"still",p0:POSES.kneelpray,o:{mood:"sad"}})],cam:PU(960,700,1.35),fx:(id,t0,d)=>twinkle(id,t0,d)},
      {bg:"garden",c:[J(960,{s:1.45,y:1120,act:"lookup",talk:true,o:{mood:"sad"}})],cam:CL(960,HY(1.45,1120)+70,1.5),light:"night"},
      {bg:"garden",ex:id=>GLOW(960,260,520),c:[J(960,{act:"still",p0:POSES.kneelpray,o:{mood:"n"}})],cam:PO(960,560,1.35),light:"holy"}]);
B(61,[{bg:"garden",ex:id=>[0,1,2,3,4].map(i=>`<g transform="translate(${1300+i*120},${600+(i%2)*40})"><path d="M0 0 L0 -70" stroke="#5a3a22" stroke-width="8"/><path class="fl" d="M0 -70 q-20 -40 0 -70 q20 30 0 70Z" fill="#ff8a1c" ${S6(3)}/></g>`).join(""),c:[T("JU",1200,{flip:1,act:"walk",dx:-300}),T("RS",1450,{flip:1,act:"walk",dx:-300}),T("RS",1660,{flip:1,act:"walk",dx:-300}),J(600,{o:{mood:"sad"}})],cam:{s0:1.05,s1:1.2,ox:900,oy:620},fx:(id,t0,d)=>flick(id,t0,d)+(EV.step.push(RN(t0+.2),RN(t0+.7),RN(t0+1.2)),"")},
      {bg:"garden",w:.8,c:[J(860,{s:1.3,y:1060,o:{mood:"sad"}}),T("JU",1080,{s:1.3,y:1060,flip:1,act:"bow",o:{mood:"n"}})],cam:CL(960,HY(1.3,1060)+80,1.5)},
      {bg:"garden",w:.8,c:[J(960,{s:1.45,y:1110,act:"spread",talk:true,o:{mood:"n"}})],ex:id=>GLOW(960,560,420),cam:{s0:1.4,s1:1.6,ox:960,oy:HY(1.45,1110)+70},light:"holy",fx:(id,t0,d)=>(EV.riser.push(RN(t0)),"")},
      {bg:"garden",w:1.4,c:[T("RS",700,{act:"fall",o:{mood:"wow"}}),T("RS",960,{act:"fall",o:{mood:"wow"}}),T("JU",1220,{flip:1,act:"fall",o:{mood:"wow"}})],cam:{s0:1.25,s1:1.08},fx:(id,t0,d)=>flash(t0+.3,.9)+sh(id,t0+.4,10,16)+(EV.boom.push(RN(t0+.35)),EV.hit.push(RN(t0+1.1)),"")}]);
B(62,[{bg:"courtyard",c:[T("PR",1300,{flip:1,act:"point",talk:true,o:{mood:"sad"}}),T("RS",500),J(800,{o:{mood:"n"}})],cam:PU(1000,640),light:"night",fx:(id,t0,d)=>flick(id,t0,d)}]);
B(63,[{bg:"courtyard",c:[T("PE",700,{act:"spread",o:{mood:"n"}}),T("SV",1260,{flip:1,act:"point",o:{mood:"n"}})],cam:PU(960,700),fx:(id,t0,d)=>flick(id,t0,d)},
      {bg:"courtyard",c:[T("SV",400,{act:"point"}),T("W2",640,{act:"point"}),T("PE",1100,{flip:1,act:"cower",o:{mood:"wow"}}),T("RS",1500,{flip:1,act:"point"})],cam:W_(1.12),fx:(id,t0,d)=>flick(id,t0,d)},
      {bg:"courtyard",c:[T("PE",960,{s:1.45,y:1110,seq:[[0,"shake"],[.9,"shake"],[1.8,"shake"]],talk:true,o:{mood:"wow"}})],cam:CL(960,HY(1.45,1110)+70,1.5),fx:(id,t0,d)=>flick(id,t0,d)}]);
B(64,[{bg:"courtyard",ex:id=>`<g id="rst${id}" transform="translate(1500,380) scale(1.1)"><ellipse cx="0" cy="0" rx="60" ry="46" fill="#c98d5a" ${S6(5)}/><circle cx="50" cy="-40" r="32" fill="#c98d5a" ${S6(5)}/><path d="M76 -40 L104 -32 L76 -26Z" fill="#ffd23f" ${S6(3)}/><path d="M44 -74 q10 -20 22 0" fill="#e63946" ${S6(3)}/><circle cx="58" cy="-46" r="4" fill="#131313"/></g>`,cam:PU(1500,400,1.6),fx:(id,t0,d)=>`tl.fromTo("#rst${id}",{rotation:0,svgOrigin:"1500 400"},{rotation:-12,duration:.2,yoyo:true,repeat:5},${RN(t0+.2)});`},
      {bg:"courtyard",c:[T("PE",960,{s:1.45,y:1110,act:"bow",o:{mood:"sad"}})],ex:id=>TEAR(1000,HY(1.45,1110)+60,id),cam:CL(960,HY(1.45,1110)+70,1.5),fx:(id,t0,d)=>`tl.fromTo("#sh${id} .tear${id}",{y:0,opacity:1},{y:60,opacity:0,duration:1.1,repeat:3,ease:"power1.in",immediateRender:false},${RN(t0+.3)});`}]);

// ===================== THE CROSS =====================
B(65,[{bg:"pilate",c:[T("PL",960,{y:880,s:1.2,act:"think",o:{mood:"n"}}),T("RS",420),J(620,{o:{mood:"n"}}),T("RS",1500,{flip:1})],cam:PU(860,620)}]);
B(66,[{bg:"pilate",c:[T("PL",960,{s:1.45,y:1100,act:"spread",talk:true,o:{mood:"n"}})],cam:CL(960,HY(1.45,1100)+70,1.5)},
      {bg:"pilate",ex:id=>CRW(id,100,1800,1010,18,.8,0),cam:PU(960,800,1.3),light:"dusk",fx:(id,t0,d)=>`tl.fromTo("#sh${id} .mb",{y:0},{y:-24,duration:.18,yoyo:true,repeat:${RP(d,.18)},stagger:{each:.03,from:"random"},ease:"sine.inOut",immediateRender:false},${RN(t0)});`+sh(id,t0+.2,8,8)+(EV.crowd.push(RN(t0)),"")}]);
B(67,[{bg:"pilate",ex:id=>`<ellipse cx="960" cy="800" rx="120" ry="34" fill="#c9b8a0" ${S6(5)}/><ellipse cx="960" cy="792" rx="96" ry="20" fill="#5ec8ff"/>`,c:[T("PL",960,{y:880,s:1.2,act:"bow",o:{mood:"sad"}})],cam:PU(960,700,1.4),fx:(id,t0,d)=>(EV.splash.push(RN(t0+.5)),"")},
      {bg:"pilate",c:[J(760,{act:"bow",o:{mood:"n"}}),T("RS",1100,{flip:1,act:"point"}),T("RS",1350,{flip:1})],cam:PU(960,640),light:"dusk"}]);
B(68,[{bg:"pilate",ex:id=>``,c:[J(960,{s:1.4,y:1100,act:"bow",o:{mood:"sad"}})],fg:id=>`<g transform="translate(985,${HY(1.4,1100)+118}) rotate(8) scale(1.45)">${THORNS}</g>`,cam:CL(960,HY(1.4,1100)+70,1.5),light:"dusk"},
      {bg:"road",ex:id=>CROSSP(id,590,700,.56,-56)+CRW(id,1150,1850,1000,8,.7,0),c:[J(560,{act:"walk",dx:500,p0:{lean:10,hd:10},o:{mood:"sad"}}),T("RS",300,{act:"walk",dx:500})],cam:PN(110),light:"dusk",fx:(id,t0,d)=>mv("#cc"+id,t0,d,0,500)},
      {bg:"golgothafar",cam:PU(960,620,1.4),light:"dusk"}]);
B(69,[{bg:"golgotha",c:[J(960,{y:330,s:.6,act:"still",p0:{aL:-88,eL:-2,aR:88,eR:2,hd:8},o:{mood:"sad"}}),T("CR",560,{y:390,s:.45,act:"still",p0:{aL:-88,eL:-2,aR:88,eR:2,hd:10},o:{mood:"sad"}}),T("CR",1360,{y:390,s:.45,act:"still",p0:{aL:-88,eL:-2,aR:88,eR:2,hd:10},o:{mood:"sad"}})],ex:id=>CRW(id,100,1800,1040,14,.6,0),cam:PO(960,520,1.35),light:"dusk",fx:(id,t0,d)=>(EV.wind.push(RN(t0)),"")}]);
B(70,[{bg:"golgotha",c:[J(960,{y:330,s:.6,act:"still",p0:{aL:-88,eL:-2,aR:88,eR:2,hd:-4},talk:true,o:{mood:"sad"}})],cam:CL(960,200,1.9),light:"dusk"}]);
B(71,[{bg:"golgotha",c:[J(960,{y:330,s:.6,act:"still",p0:{aL:-88,eL:-2,aR:88,eR:2,hd:8},o:{mood:"sad"}}),T("CR",1360,{y:390,s:.45,act:"still",p0:{aL:-88,eL:-2,aR:88,eR:2,hd:-6},talk:true,o:{mood:"sad"}})],cam:PU(1160,280,1.6),light:"dusk"},
      {bg:"golgotha",c:[J(960,{y:330,s:.6,act:"still",p0:{aL:-88,eL:-2,aR:88,eR:2,hd:6,ex:6},talk:true,o:{mood:"n"}})],cam:CL(960,200,1.9),light:"holy"}]);
B(72,[{bg:"golgotha",c:[J(960,{y:330,s:.6,act:"still",p0:{aL:-88,eL:-2,aR:88,eR:2,hd:12},o:{mood:"sad"}}),T("MA",760,{y:1000,s:1.05,act:"bow",o:{mood:"sad"}}),T("JN",560,{y:1000,s:1.05,o:{mood:"sad"}})],cam:PU(760,700,1.35),light:"dusk"}]);
B(73,[{bg:"golgotha",c:[J(960,{y:330,s:.6,act:"still",p0:{aL:-88,eL:-2,aR:88,eR:2,hd:12},o:{mood:"sad"}})],cam:W_(1.1),toNight:1,fx:(id,t0,d)=>(EV.wind.push(RN(t0)),"")},
      {bg:"dark",cam:PO(960,500,1.3),fx:(id,t0,d)=>(EV.thunder.push(RN(t0+.8)),"")}]);
B(74,[{bg:"dark",c:[J(960,{y:330,s:.6,act:"still",p0:{aL:-88,eL:-2,aR:88,eR:2,hd:-10},talk:true,o:{mood:"sad",col:"#cfc8b8"}})],cam:CL(960,220,1.7),fx:(id,t0,d)=>flash(t0+.2,.5)+(EV.thunder.push(RN(t0+.2)),"")},
      {bg:"dark",c:[J(960,{y:330,s:.6,act:"still",p0:{aL:-88,eL:-2,aR:88,eR:2,hd:22},o:{mood:"sad",col:"#cfc8b8"}})],cam:PO(960,420,1.5)}]);
B(75,[{bg:"golgotha",ex:id=>`<path id="crk${id}" d="M960 1000 L900 920 L980 860 L920 780" fill="none" stroke="#131313" stroke-width="12" stroke-linecap="round"/>`,cam:{s0:1.15,s1:1.25},light:"night",fx:(id,t0,d)=>sh(id,t0+.1,18,22)+flash(t0+.1,.6)+`tl.fromTo("#crk${id}",{strokeDasharray:400,strokeDashoffset:400},{strokeDashoffset:0,duration:.5,ease:"power2.out",immediateRender:false},${RN(t0+.2)});`+(EV.boom.push(RN(t0+.1)),EV.thunder.push(RN(t0+.3)),"")},
      {bg:"templein",ex:id=>`<g id="vl${id}"><rect x="660" y="100" width="300" height="800" fill="#7a0f22" ${S6(6)}/></g><g id="vr${id}"><rect x="960" y="100" width="300" height="800" fill="#7a0f22" ${S6(6)}/></g>`,cam:PU(960,500,1.2),light:"dusk",fx:(id,t0,d)=>sh(id,t0+.3,8,12)+`tl.to("#vl${id}",{x:-260,rotation:-8,svgOrigin:"660 100",duration:.9,ease:"power2.out"},${RN(t0+.4)});tl.to("#vr${id}",{x:260,rotation:8,svgOrigin:"1260 100",duration:.9,ease:"power2.out"},${RN(t0+.4)});`+(EV.hit.push(RN(t0+.4)),"")}]);

// ===================== THE TOMB =====================
B(76,[{bg:"tomb",c:[T("JAR",520,{act:"bow",o:{mood:"sad"}}),T("JN",300,{o:{mood:"sad"}}),T("MA",140,{o:{mood:"sad"}})],cam:PU(860,640),light:"dusk"}]);
B(77,[{bg:"tomb",c:[T("RS",520,{act:"walk",dx:0}),T("RS",1600,{flip:1})],cam:PU(1000,600,1.25),light:"dusk",fx:(id,t0,d)=>`tl.fromTo("#stn${id}",{x:330},{x:0,duration:1.4,ease:"power2.inOut",immediateRender:false},${RN(t0+.2)});`+(EV.boom.push(RN(t0+1.6)),"")},
      {bg:"tombnight",c:[T("RS",500,{act:"still"}),T("RS",1500,{flip:1,act:"still"})],cam:PO(1000,620,1.3),fx:(id,t0,d)=>twinkle(id,t0,d)}]);
B(78,[{bg:"lockedroom",c:[T("PE",420,{act:"bow",o:{mood:"sad"}}),T("TH",700,{act:"headhold",p0:POSES.headhold,o:{mood:"sad"}}),T("JN",1060,{flip:1,o:{mood:"sad"}}),T("AN",1360,{flip:1,act:"bow",o:{mood:"sad"}})],cam:PU(900,660),fx:(id,t0,d)=>flick(id,t0,d)}]);

// ===================== RESURRECTION =====================
B(79,[{bg:"tombnight",c:[T("RS",500,{act:"still"}),T("RS",1500,{flip:1,act:"still"})],cam:{s0:1.2,s1:1.25},fx:(id,t0,d)=>sh(id,t0+.3,20,24)+flash(t0+.3,.5)+(EV.boom.push(RN(t0+.3)),EV.thunder.push(RN(t0+.5)),"")},
      {bg:"tombnight",w:.6,c:[T("RS",960,{s:1.45,y:1110,act:"cower",o:{mood:"wow"}})],cam:CL(960,HY(1.45,1110)+70,1.5),fx:(id,t0,d)=>sh(id,t0,12,14)}]);
B(80,[{bg:"tombnight",ex:id=>GLOW(1000,300,700),c:[ANGEL(1000,700,1.2),T("RS",420,{act:"cower",o:{mood:"wow"}}),T("RS",1600,{flip:1,act:"fall",o:{mood:"wow"}})],cam:PO(1000,560,1.35),light:"holy",fx:(id,t0,d)=>descend(id,0,t0,-700,.8)+flash(t0+.7,1)+sh(id,t0+.8,10,16)+`tl.to("#stn${id}",{x:330,duration:.6,ease:"power3.out"},${RN(t0+.8)});`+(EV.boom.push(RN(t0+.8)),EV.riser.push(RN(t0)),"")},
      {bg:"tombopen",w:.6,cam:{s0:1.05,s1:1.5,ox:1000,oy:700},fx:(id,t0,d)=>flash(t0,.8)+(EV.hit.push(RN(t0)),"")},
      {bg:"tombopen",c:[ANGEL(1330,780,1.05,{act:"spread"}),T("RS",420,{act:"fall",o:{mood:"wow"}})],cam:PU(1100,620),fx:(id,t0,d)=>fly(id,0,t0,d,-10)}]);
B(81,[{bg:"tombopen",ex:id=>SPICE(600,960)+SPICE(820,970),c:[T("MM",200,{act:"walk",dx:380,o:{mood:"sad"}}),T("W2",20,{act:"walk",dx:380,o:{mood:"sad"}}),T("MR",-160,{act:"walk",dx:380,o:{mood:"sad"}})],cam:PN(110)},
      {bg:"tombopen",c:[T("MM",640,{act:"lookup",o:{mood:"wow"}}),T("W2",420,{act:"cower",o:{mood:"wow"}})],cam:PU(900,620)}]);
B(82,[{bg:"tombopen",ex:id=>GLOW(1300,560,380),c:[ANGEL(1300,960,1.2,{act:"spread",talk:true}),T("MM",560,{o:{mood:"wow"}}),T("W2",340,{o:{mood:"wow"}})],cam:PU(960,620),light:"holy",fx:(id,t0,d)=>fly(id,0,t0,d,-16)},
      {bg:"tombopen",ex:id=>GLOW(960,460,480),c:[ANGEL(960,1100,1.5,{act:"point",talk:true})],cam:CL(960,HY(1.5,1100)+80,1.5),light:"holy"},
      {bg:"burst",c:[T("MM",660,{act:"cheer",o:{mood:"smile"}}),T("W2",960,{act:"cheer",o:{mood:"smile"}}),T("MR",1260,{act:"cheer",o:{mood:"smile"}})],cam:PU(960,600,1.2),fx:(id,t0,d)=>flash(t0,.8)+(EV.boom.push(RN(t0)),"")}]);
B(83,[{bg:"tomb",c:[T("MM",900,{act:"bow",o:{mood:"sad"}})],ex:id=>TEAR(930,HY(1.15,960)+60,id),cam:PU(900,640,1.35),light:"warm",fx:(id,t0,d)=>`tl.fromTo("#sh${id} .tear${id}",{y:0,opacity:1},{y:60,opacity:0,duration:1.1,repeat:2,ease:"power1.in",immediateRender:false},${RN(t0+.2)});`},
      {bg:"tomb",c:[T("MM",700,{act:"bow",o:{mood:"sad"}}),J(1300,{flip:1,talk:true,o:{mood:"smile"}})],cam:PU(1000,640),light:"warm"},
      {bg:"tomb",ex:id=>GLOW(1200,500,360),c:[T("MM",700,{flip:1,seq:[[.1,"turn"],[.6,"spread"]],o:{mood:"wow"}}),J(1200,{flip:1,act:"spread",o:{mood:"smile"}})],cam:PU(960,600,1.3),light:"holy",fx:(id,t0,d)=>flash(t0+.6,.5)+(EV.ding.push(RN(t0+.6)),"")}]);
B(84,[{bg:"lockedroom",ex:id=>GLOW(960,560,420),c:[T("PE",400,{act:"cower",o:{mood:"wow"}}),T("AN",620,{o:{mood:"wow"}}),J(960,{act:"spread",talk:true,o:{mood:"smile"}}),T("JN",1300,{flip:1,o:{mood:"wow"}}),T("JA",1520,{flip:1,o:{mood:"wow"}})],cam:PU(960,620),light:"holy",fx:(id,t0,d)=>fadeIn("#m"+id+"x2-w",t0,.7)+flash(t0,.5)},
      {bg:"lockedroom",c:[J(960,{s:1.4,y:1100,act:"spread",talk:true,o:{mood:"smile"}})],cam:CL(960,HY(1.4,1100)+60,1.45),light:"holy"}]);
B(85,[{bg:"lockedroom",c:[T("TH",700,{act:"shake",seq:[[0,"shake"]],o:{mood:"n"}}),J(1200,{flip:1,act:"spread",talk:true,o:{mood:"smile"}})],cam:PU(960,640),light:"holy"},
      {bg:"lockedroom",ex:id=>GLOW(1100,560,360),c:[T("TH",820,{act:"kneel",talk:true,o:{mood:"wow"}}),J(1200,{flip:1,act:"spread",o:{mood:"smile"}})],cam:PU(1000,680,1.3),light:"holy",fx:(id,t0,d)=>(EV.ding.push(RN(t0+.3)),"")}]);
B(86,[{bg:"beach",c:[J(560,{act:"spread",o:{mood:"smile"}}),T("PE",900,{flip:1,act:"bow",o:{mood:"sad"}})],cam:PU(760,640),fx:(id,t0,d)=>flick(id,t0,d)+ripple(id,t0,d)},
      {bg:"beach",c:[T("PE",960,{s:1.45,y:1100,act:"spread",talk:true,o:{mood:"smile"}})],cam:CL(960,HY(1.45,1100)+70,1.5)}]);
B(87,[{bg:"mountain",ex:id=>CRW(id,300,1600,1030,11,.75,1),c:[J(960,{y:760,s:1,act:"raise",talk:true,o:{mood:"smile"}})],cam:PO(960,600,1.3)},
      {bg:"mapnorth",cam:{s0:1,s1:1.12},fx:(id,t0,d)=>(EV.whoosh.push(RN(t0)),"")},
      {bg:"mountain",c:[J(960,{s:1.4,y:1100,act:"spread",talk:true,o:{mood:"smile"}})],cam:CL(960,HY(1.4,1100)+60,1.45),light:"holy"}]);
B(88,[{bg:"mountain",ex:id=>GLOW(960,420,520)+CRW(id,300,1600,1030,11,.75,1),c:[J(960,{y:760,s:1,act:"raise",o:{mood:"smile"}})],cam:PO(960,520,1.3),light:"holy",fx:(id,t0,d)=>rise(id,0,t0+.4,d,-900)+(EV.riser.push(RN(t0)),"")},
      {bg:"skyup",cam:PU(960,500,1.2),light:"holy"}]);
B(89,[{bg:"mountain",c:[T("PE",420,{act:"lookup",o:{mood:"wow"}}),T("JN",680,{act:"lookup",o:{mood:"wow"}}),ANGEL(1220,960,1.05,{act:"point",talk:true}),ANGEL(1660,960,1,{act:"idle"})],cam:PU(1060,640),light:"holy"}]);

// ===================== CLOSE =====================
B(90,[{bg:"stable",ex:id=>MANGER(960,960,1.5),cam:PU(960,760,1.3),fx:(id,t0,d)=>flick(id,t0,d)},
      {bg:"golgothafar",cam:PU(960,620,1.3)},
      {bg:"tombnight",cam:PU(1000,620,1.25)},
      {bg:"tombopen",cam:PO(1000,620,1.35),fx:(id,t0,d)=>flash(t0,.6)}]);
B(91,[{bg:"mapnorth",cam:PO(960,560,1.15),fx:(id,t0,d)=>route(id,t0,d)},
      {bg:"galilee",c:[J(960,{s:1.1,act:"spread",o:{mood:"smile"}})],cam:PU(960,620,1.3),light:"warm"},
      {bg:"road",c:[J(960,{flip:1,act:"walk",dx:-260,o:{mood:"smile"}})],cam:PO(960,520,1.45),light:"holy",fx:(id,t0,d)=>(EV.riser.push(RN(t0)),"")},
      {bg:"burst",c:[J(960,{s:1.3,y:1040,act:"spread",o:{mood:"smile"}})],cam:PU(960,600,1.2)}]);
