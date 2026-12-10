// ===== STICKMAN EXPLAINER ENGINE (hand-inked look) =====
const K={ink:"#131313",tan:"#c9b48a",sage:"#8f9a7a",grey:"#a3a399",cream:"#e8dfc8",navy:"#2f3b57",brick:"#9c4a3a",olive:"#6f7544",dark:"#3a3830",wood:"#7a5f3f",gold:"#c9a64a",stone:"#b8b09a",water:"#8fa3a8",white:"#f6f1e4"};
const PAL={dawn:{a:"#e6d2b0",b:"#cfa98a",g:"#b9a47c",h1:"#a99c86",h2:"#8f957c"},day:{a:"#d8d4bf",b:"#bcc0b0",g:"#c2ae85",h1:"#a2a592",h2:"#8c9a78"},dusk:{a:"#c99f84",b:"#8e7a86",g:"#9c8466",h1:"#7e6c72",h2:"#665a62"},night:{a:"#2b3340",b:"#46525f",g:"#3c3a36",h1:"#323c48",h2:"#2a3340"},int:{a:"#8c7c63",b:"#8c7c63",g:"#6e5b42",h1:"#7a6a52",h2:"#6a5a45"}};
let DEFS=[];
const st=(sw=6)=>`stroke="${K.ink}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"`;
const P=(d,f,sw=6)=>`<path d="${d}" fill="${f}" ${st(sw)}/>`;
const R=(x,y,w,h,f,sw=6,rx=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${st(sw)}/>`;
const C=(x,y,r,f,sw=6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${st(sw)}/>`;
const E=(x,y,rx,ry,f,sw=6)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${st(sw)}/>`;
const L=(a,b,c,d,sw=6)=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" ${st(sw)}/>`;
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function skyg(k,tod){const p=PAL[tod];DEFS.push(`<linearGradient id="sg${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.a}"/><stop offset="1" stop-color="${p.b}"/></linearGradient>`);return `<rect x="-40" y="-40" width="2000" height="1160" fill="url(#sg${k})"/>`}
function hills(y,amp,f,seed,n=7){const r=rng(seed);let d=`M-60 1100 L-60 ${y}`;for(let i=1;i<=n;i++){const x=-60+2040*i/n;d+=` Q${x-1020/n} ${y-amp*(.3+r())} ${x} ${y-amp*.3*r()}`}return P(d+" L2000 1100Z",f)}
function ground(y,f){return P(`M-60 ${y} L2000 ${y} L2000 1100 L-60 1100Z`,f)}
function sun(x,y,r,f="#f3e3b6"){return C(x,y,r,f,5)}
function cloud(x,y,s=1){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0 0 Q-10 -34 28 -34 Q40 -62 78 -40 Q116 -52 120 -14 Q150 -6 128 14 L8 14 Q-18 12 0 0Z" fill="${K.cream}" ${st(5)} opacity=".9"/></g>`}
function tree(x,y,s=1,f=K.olive,trunk=K.wood){return `<g transform="translate(${x},${y}) scale(${s})">${P("M-12 0 Q-20 -90 -6 -170 L14 -170 Q24 -90 14 0Z",trunk)}${C(0,-200,78,f)}${C(-58,-160,52,f)}${C(60,-158,56,f)}</g>`}
function cypress(x,y,s=1){return `<g transform="translate(${x},${y}) scale(${s})">${P("M0 -260 Q40 -140 18 0 L-18 0 Q-40 -140 0 -260Z",K.olive)}</g>`}
function building(x,y,w,h,f=K.cream,dome=false,win=true){let o=R(x,y-h,w,h,f);if(dome)o+=P(`M${x} ${y-h} Q${x+w/2} ${y-h-w*.7} ${x+w} ${y-h}Z`,K.brick);if(win)for(let i=0;i<Math.floor(h/90);i++)o+=R(x+w/2-12,y-h+26+i*80,24,38,K.dark,4,10);return o}
function cityline(y,seed,tone=K.cream){const r=rng(seed);let o="";let x=-40;while(x<1960){const w=90+r()*110,h=90+r()*210;o+=building(x,y,w,h,r()<.5?tone:K.tan,r()<.25);x+=w+8+r()*18}return o}
function column(x,y,h,w=64,f=K.cream){return R(x-w/2,y-h,w,h,f)+R(x-w/2-14,y-h-26,w+28,28,f)+R(x-w/2-14,y-8,w+28,18,f)}
function arch(x,y,w,h,f=K.dark){return P(`M${x} ${y} L${x} ${y-h+w/2} Q${x+w/2} ${y-h-w*.1} ${x+w} ${y-h+w/2} L${x+w} ${y}Z`,f)}
function table(x,y,w,h=26,f=K.wood){return R(x,y,w,h,f)+L(x+30,y+h,x+30,y+190)+L(x+w-30,y+h,x+w-30,y+190)}
function candle(x,y,s=1,flame=true){return `<g transform="translate(${x},${y}) scale(${s})">${R(-14,-70,28,70,K.cream,5)}${flame?`<g class="fl"><path d="M0 -118 Q-18 -90 0 -74 Q18 -90 0 -118Z" fill="#f2c35a" ${st(4)}/></g>`:""}</g>`}
function cup(x,y,s=1){return `<g transform="translate(${x},${y}) scale(${s})">${P("M-24 -50 L24 -50 L16 0 L-16 0Z",K.gold,5)}${L(0,0,0,18,5)}${L(-16,18,16,18,5)}</g>`}
function scroll(x,y,w=200,s=1){return `<g transform="translate(${x},${y}) scale(${s})">${R(0,-30,w,60,K.cream,5,10)}${E(0,0,16,32,K.stone,5)}${E(w,0,16,32,K.stone,5)}${L(24,-8,w-24,-8,3)}${L(24,8,w-40,8,3)}</g>`}
function coins(x,y,n,seed){const r=rng(seed);let o="";for(let i=0;i<n;i++)o+=E(x+(r()-.5)*260,y-r()*90,28,10,K.gold,4);return o}
function rays(x,y,n,len,op=.22){let o=`<g opacity="${op}">`;for(let i=0;i<n;i++){const a=-80+i*(160/(n-1))-0;o+=`<path transform="translate(${x},${y}) rotate(${a})" d="M-14 0 L14 0 L${60} ${len} L${-60} ${len}Z" fill="#fff4cf"/>`}return o+"</g>"}
function stars(seed,n=60){const r=rng(seed);let o="";for(let i=0;i<n;i++)o+=`<circle class="stz" cx="${r()*1920}" cy="${r()*620}" r="${1.5+r()*3.5}" fill="#f6f1e4"/>`;return o}
function wheat(y0,seed){const r=rng(seed);let o="";for(let i=0;i<260;i++){const x=r()*2000-40,y=y0+r()*(1060-y0),h=40+(y-y0)*.18;o+=`<path class="wh" d="M${x} ${y} Q${x+8} ${y-h/2} ${x+(r()-.5)*24} ${y-h}" stroke="${K.ink}" stroke-width="4" fill="none" stroke-linecap="round"/>`}return o}

// ----- backgrounds -----
const BG={
 desert:(k,t)=>{const p=PAL[t];return skyg(k,t)+sun(1380,430,82,t==="night"?"#e8e2cc":"#f3e3b6")+cloud(300,250)+cloud(900,170,.8)+hills(640,120,p.h1,3)+hills(740,90,p.h2,5)+ground(790,p.g)+tree(260,820,.9,K.olive)+cypress(1650,810,.8)},
 city:(k,t)=>skyg(k,t)+sun(1000,520,100)+cloud(400,220)+cityline(780,9)+ground(780,PAL[t].g),
 balcony:(k,t)=>BG.city(k,t)+R(-20,880,1960,240,K.stone)+[0,1,2,3,4,5,6,7].map(i=>R(60+i*260,800,60,90,K.cream,5)).join("")+R(-20,860,1960,34,K.cream),
 hall:(k,t)=>`<rect width="1920" height="1080" fill="#a89a7e"/>`+R(-10,160,1940,600,"#cdbf9f")+[300,700,1200,1620].map(x=>column(x,760,560)).join("")+ground(760,"#8b7656")+L(0,860,1920,860,4)+L(0,960,1920,960,4)+rays(960,160,5,640,.22)+R(790,500,340,60,K.wood)+R(840,300,240,200,K.brick),
 court:(k,t)=>skyg(k,t)+R(-10,300,1940,520,K.tan)+[120,520,920,1320,1720].map(x=>arch(x,780,170,360,K.dark)).join("")+ground(780,"#bda985")+tree(1000,800,1.3,K.olive),
 library:(k,t)=>`<rect width="1920" height="1080" fill="#6f6048"/>`+R(60,120,1800,640,"#5a4a34")+[0,1,2,3,4].map(r=>R(80,170+r*120,1760,12,K.wood,4)).join("")+[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>E(150+i*140,150+(i%4)*120,56,22,K.cream,4)).join("")+ground(760,"#5d4c36")+table(520,760,880,30)+candle(960,758,1.4)+rays(960,740,3,0,0),
 feast:(k,t)=>`<rect width="1920" height="1080" fill="#5b4b3a"/>`+[300,700,1100,1500].map(x=>C(x,140,34,"#f2c35a",5)+L(x,40,x,106,4)).join("")+R(-10,420,1940,340,"#7a6a52",0)+table(160,640,1600,36)+[300,520,740,980,1200,1420,1620].map((x,i)=>cup(x,640)).join("")+ground(900,"#4a3c2c"),
 vineyard:(k,t)=>{const p=PAL[t];let o=skyg(k,t)+sun(1500,360,70)+hills(560,80,p.h1,2);for(let i=0;i<5;i++)o+=P(`M-60 ${620+i*95} Q900 ${590+i*95} 2000 ${630+i*95} L2000 ${700+i*95} Q900 ${670+i*95} -60 ${700+i*95}Z`,i%2?K.sage:K.olive);o+=R(1100,860,520,110,K.water,5,18)+tree(380,700,.8)+tree(1700,720,.7);return o},
 wall:(k,t)=>{let o=skyg(k,t)+cloud(400,200)+ground(800,PAL[t].g);for(let r=0;r<4;r++)for(let c=0;c<8;c++)o+=R(380+c*150+(r%2)*70,740-r*74,148,72,K.stone,5);o+=R(1360,500,18,300,K.wood)+L(1370,520,1700,780);return o},
 kitchen:(k,t)=>`<rect width="1920" height="1080" fill="#cbb98f"/>`+R(1180,160,560,520,"#e8d6b0")+R(1200,180,520,480,"#f0e3bd",4)+L(1460,180,1460,660,5)+sun(1460,360,70)+ground(820,"#8b7656")+table(260,640,1100,36)+E(520,632,90,24,K.cream,5)+C(760,624,20,K.olive,4)+C(810,628,20,K.olive,4)+cup(980,640),
 tree:(k,t)=>{const p=PAL[t];return skyg(k,t)+sun(500,360,90)+hills(720,130,p.h1,8)+P("M-60 1100 L-60 800 Q700 700 2000 820 L2000 1100Z",p.g)+`<g class="lf">${tree(1180,800,1.9,K.brick)}</g>`+[0,1,2,3,4,5,6].map(i=>C(700+i*170,300+(i*97)%380,13,K.brick,3)).join("")},
 river:(k,t)=>{const p=PAL[t];return skyg(k,t)+sun(1000,500,110)+hills(620,90,p.h1,4)+P("M-60 640 L2000 640 L2000 1100 L-60 1100Z",K.water)+P("M700 640 Q500 800 300 1100 L1100 1100 Q900 800 1000 640Z","#a9bdc0",5)+L(640,720,1300,720,3)+L(540,820,1480,820,3)},
 sea:(k,t)=>skyg(k,t)+sun(1400,470,90)+P("M-60 640 L2000 640 L2000 1100 L-60 1100Z",K.water)+[0,1,2].map(i=>`<g class="bt" transform="translate(${420+i*520},${690+i*40})">${P("M-120 0 L120 0 L90 50 L-90 50Z",K.wood)}${L(0,0,0,-210)}${P("M0 -200 L130 -30 L0 -30Z",K.cream)}</g>`).join("")+L(100,760,700,760,3)+L(1100,900,1800,900,3),
 stars:(k,t)=>`<rect width="1920" height="1080" fill="#232a35"/>`+stars(5)+C(1500,260,80,"#e8e2cc",5)+cityline(900,4,"#3a4350")+ground(900,"#2c2f33"),
 alley:(k,t)=>`<rect width="1920" height="1080" fill="#7d7a70"/>`+P("M-10 0 L520 120 L520 800 L-10 1080Z","#a39b86")+P("M1930 0 L1400 120 L1400 800 L1930 1080Z","#8f8873")+R(520,120,880,680,"#b5ac92")+arch(860,800,200,380,K.dark)+ground(800,"#85795f")+L(520,800,-10,1080,5)+L(1400,800,1930,1080,5),
 courtroom:(k,t)=>`<rect width="1920" height="1080" fill="#a49880"/>`+[260,700,1220,1660].map(x=>column(x,760,520)).join("")+R(660,560,600,200,K.wood)+R(760,400,400,160,K.brick)+ground(760,"#7e6a50")+R(0,760,1920,24,"#5d4c36"),
 mountain:(k,t)=>{const p=PAL[t];return skyg(k,t)+sun(1500,300,70)+P("M-60 900 L500 280 L900 640 L1300 360 L2000 800 L2000 1100 L-60 1100Z",p.h1)+P("M-60 1100 L-60 880 Q500 780 1100 900 Q1600 940 2000 880 L2000 1100Z",p.g)+rocksX()},
 vault:(k,t)=>`<rect width="1920" height="1080" fill="#2c2a26"/>`+rays(960,0,3,820,.18)+ground(820,"#3a352c")+`<g transform="translate(960,820)">${R(-220,-170,440,170,K.wood)+P("M-220 -170 Q0 -300 220 -170Z",K.brick)+R(-26,-120,52,70,K.gold,5)}</g>`+coins(560,820,24,3)+coins(1360,820,24,6),
 temple:(k,t)=>skyg(k,t)+sun(960,300,90)+[480,820,1100,1440].map(x=>column(x,800,520)).join("")+P("M300 280 L960 140 L1620 280Z",K.cream)+R(300,280,1320,40,K.cream)+[0,1,2,3].map(i=>R(260-i*40,800+i*60,1400+i*80,62,K.stone)).join("")+arch(880,800,160,300,K.dark),
 mourning:(k,t)=>`<rect width="1920" height="1080" fill="#3b3226"/>`+R(80,140,1760,620,"#4d4132")+[400,760,1120,1480].map(x=>candle(x,520,1.3)).join("")+ground(760,"#2e261c")+rays(960,0,3,0,0),
 lake:(k,t)=>skyg(k,t)+sun(960,560,120)+hills(620,70,PAL[t].h1,6)+P("M-60 620 L2000 620 L2000 1100 L-60 1100Z",K.water)+L(740,700,1180,700,4)+L(820,780,1100,780,4)+L(700,860,1220,860,4),
 track:(k,t)=>skyg(k,t)+cityline(600,12,K.tan)+ground(640,PAL[t].g)+[0,1,2].map(i=>L(-20,760+i*120,1940,760+i*120,5)).join(""),
 graves:(k,t)=>{const p=PAL[t];return skyg(k,t)+sun(1500,380,80)+hills(660,100,p.h1,3)+ground(740,p.g)+[300,720,1160,1560].map((x,i)=>arch(x-60,860+(i%2)*40,150,220,K.stone)).join("")+cypress(120,820,.9)},
 terrace:(k,t)=>skyg(k,t)+sun(900,560,130)+cityline(760,15,K.cream)+R(-20,860,1960,260,K.stone)+R(-20,830,1960,34,K.cream),
 field:(k,t)=>skyg(k,t)+sun(1400,300,80)+hills(560,70,PAL[t].h1,5)+ground(600,"#cdb06a")+wheat(620,3)+cloud(500,200),
 harbor:(k,t)=>BG.sea(k,t)+R(-20,880,1960,220,K.wood)+[0,1,2,3,4,5,6].map(i=>R(60+i*300,830,36,100,K.dark,5)).join(""),
 cliff:(k,t)=>skyg(k,t)+sun(1300,520,150)+hills(700,60,PAL[t].h1,7)+P("M-60 1100 L-60 760 Q600 740 900 800 L1000 1100Z",K.tan)+cloud(1400,200),
 bloom:(k,t)=>{let o=skyg(k,t)+sun(400,330,90)+hills(760,90,PAL[t].h1,11)+ground(800,PAL[t].g);o+=P("M1100 800 Q1060 600 1120 420 L1160 420 Q1180 600 1160 800Z",K.wood);const r=rng(4);for(let i=0;i<70;i++)o+=`<circle class="bl" cx="${1140+(r()-.5)*620}" cy="${360+(r()-.4)*340}" r="${14+r()*18}" fill="#f4eee2" ${st(3)}/>`;return o},
 bed:(k,t)=>`<rect width="1920" height="1080" fill="#3f3a4a"/>`+R(1180,140,420,420,"#232a35")+C(1390,300,60,"#e8e2cc",5)+ground(800,"#2e2a36")+R(300,620,900,150,"#6e5f58")+R(300,560,240,150,K.cream)+R(280,760,30,110,K.wood)+R(1170,760,30,110,K.wood),
 water:(k,t)=>`<rect width="1920" height="1080" fill="#5e7a80"/>`+rays(960,0,6,1000,.15)+[0,1,2,3].map(i=>`<g class="fsh" transform="translate(${500+i*300},${480+(i%2)*160})">${P("M-70 0 Q0 -50 70 0 Q0 50 -70 0Z K".replace(" K",""),"#c7cdb8",5)}${P("M70 0 L110 -30 L110 30Z","#c7cdb8",5)}${C(-38,-6,6,K.ink,2)}</g>`).join("")+[0,1,2,3,4,5,6,7].map(i=>L(0,i*150,1920,i*150,3)).join("")+[0,1,2,3,4,5,6,7,8,9,10,11,12,13].map(i=>L(i*150,0,i*150,1080,3)).join(""),
 plain:(k,t)=>`<rect width="1920" height="1080" fill="${t==="night"?"#252b33":"#d8ccb0"}"/>`+ground(860,t==="night"?"#2c2f33":"#b9a47c"),
};
function rocksX(){return [0,1,2,3].map(i=>E(300+i*420,960+(i%2)*40,70,28,K.stone,5)).join("")}
// still-life props (big, centred)
const PROP={
 hourglass:()=>`<g transform="translate(960,560)">${R(-160,-340,320,40,K.wood)+R(-160,300,320,40,K.wood)+P("M-130 -300 L130 -300 L20 0 L130 300 L-130 300 L-20 0Z","#e8dfc8",6)+P("M-90 -300 L90 -300 L16 -60 L-16 -60Z",K.gold,4)+P("M-110 300 L110 300 L50 160 L-50 160Z",K.gold,4)+L(0,-60,0,160,5)}</g>`,
 scales:()=>`<g transform="translate(960,520)">${L(0,-300,0,200,10)+L(-300,-200,300,-200,10)+L(-300,-200,-380,-60,5)+L(-300,-200,-220,-60,5)+L(300,-200,380,-60,5)+L(300,-200,220,-60,5)+E(-300,-50,110,26,K.gold,6)+E(300,-50,110,26,K.gold,6)+R(-120,200,240,34,K.wood)+coins(-300,-70,10,2)}</g>`,
 rope:()=>`<g transform="translate(960,540)">${[-40,0,40].map((o,i)=>`<path d="M-700 ${o} C-400 ${o-120} -200 ${o+120} 0 ${o} S400 ${o-120} 700 ${o}" fill="none" stroke="${K.ink}" stroke-width="50" stroke-linecap="round"/><path d="M-700 ${o} C-400 ${o-120} -200 ${o+120} 0 ${o} S400 ${o-120} 700 ${o}" fill="none" stroke="${["#b99a62","#a88650","#c9ad74"][i]}" stroke-width="36" stroke-linecap="round"/>`).join("")}</g>`,
 jar:()=>`<g transform="translate(960,560)">${P("M-190 -300 L190 -300 Q250 -200 240 80 Q230 300 0 320 Q-230 300 -240 80 Q-250 -200 -190 -300Z","#d9c58a",7)+R(-210,-350,420,60,K.wood,6,16)+`<g class="fly">${E(0,-20,22,10,K.ink,3)+E(-14,-36,14,6,"#e6e3d8",3)+E(14,-36,14,6,"#e6e3d8",3)}</g>`}</g>`,
 oil:()=>`<g transform="translate(960,640)">${P("M-300 -120 L-120 -240 L120 -240 L280 -100 L240 80 L-260 80Z","#b8794e",7)+P("M120 -240 Q300 -120 420 100 Q300 200 140 100Z","#a8a05a",6)+E(420,160,260,40,"#d4c07a",5)}</g>`,
 pages:()=>`<g transform="translate(960,560)">${[0,1,2,3].map(i=>`<g transform="rotate(${-9+i*6} 0 0) translate(${-220+i*30},${-300+i*20})">${R(0,0,440,600,K.cream,6)+[0,1,2,3,4,5,6,7,8,9,10,11,12].map(j=>L(40,50+j*40,400-(j%3)*50,50+j*40,3)).join("")}</g>`).join("")}</g>`,
 scrolls:()=>`<g transform="translate(480,520)">${scroll(0,0,900,1.0)}${scroll(60,-110,760,1)}${scroll(30,120,840,1)}</g>`+candle(1560,880,1.6),
 candle:()=>`<g transform="translate(960,860)">${R(-34,-300,68,300,K.cream,7)+`<g class="fl"><path d="M0 -460 Q-62 -380 0 -312 Q62 -380 0 -460Z" fill="#f2c35a" ${st(6)}/></g>`+P("M-34 -250 Q-44 -190 -34 -150",K.cream,5)}</g>`,
 chest:()=>`<g transform="translate(960,760)">${R(-320,-250,640,250,K.wood,8)+P("M-320 -250 Q0 -480 320 -250Z",K.brick,8)+R(-40,-200,80,100,K.gold,6)}</g>`+coins(960,780,26,5),
 wheel:()=>`<g transform="translate(960,640)">${E(0,200,360,70,K.wood,7)+R(-60,-20,120,220,K.wood,6)+`<g class="vase">${P("M-120 -300 L120 -300 Q180 -140 110 -20 L-110 -20 Q-180 -140 -120 -300Z","#c98a5e",7)}</g>`}</g>`,
 carve:()=>`<g transform="translate(960,640)">${P("M-420 160 L-300 -200 L300 -240 L440 160Z",K.stone,8)+L(-200,-60,200,-80,5)+L(-120,40,180,20,4)}</g>`,
};
// ----- characters -----
function head(k,o){
  const hair=o.hair||"#2a2a2a", mood=o.mood||"n";
  const strokes=o.gray?"#8a8a86":hair;
  let hs=`<path d="M-46 -34 Q-34 -76 6 -64" fill="none" stroke="${strokes}" stroke-width="5" stroke-linecap="round"/><path d="M-20 -56 Q10 -84 38 -52" fill="none" stroke="${strokes}" stroke-width="5" stroke-linecap="round"/><path d="M8 -62 Q40 -66 50 -30" fill="none" stroke="${strokes}" stroke-width="5" stroke-linecap="round"/><path d="M-36 -52 Q-48 -62 -58 -44" fill="none" stroke="${strokes}" stroke-width="4" stroke-linecap="round"/>`;
  if(o.beard) hs+=`<path d="M-30 30 Q-30 58 0 66 Q30 58 30 30" fill="none" stroke="#8a8a86" stroke-width="5" stroke-linecap="round"/><path d="M-18 42 Q0 56 18 42" fill="none" stroke="#8a8a86" stroke-width="4" stroke-linecap="round"/>`;
  const mouth={n:"M-14 28 Q0 30 14 26",sad:"M-14 32 Q0 24 14 32",smile:"M-16 24 Q0 38 16 24",wow:"O"}[mood];
  const m=mood==="wow"?`<ellipse id="${k}-mo" cx="0" cy="30" rx="8" ry="11" fill="${K.ink}"/>`:`<path id="${k}-mo" d="${mouth}" fill="none" stroke="${K.ink}" stroke-width="4.5" stroke-linecap="round"/>`;
  const brow=mood==="sad"?["M-34 -20 Q-22 -26 -10 -34","M10 -34 Q22 -26 34 -20"]:["M-34 -28 Q-22 -36 -8 -30","M8 -30 Q22 -36 34 -28"];
  if(o.back) return `<g transform="translate(0,-322)"><g id="${k}-h"><circle r="62" fill="${o.gray?"#cfcdc4":"#e9e3d2"}" ${st(6)}/><path d="M-58 -6 Q0 -90 58 -6 Q44 -30 0 -34 Q-44 -30 -58 -6Z" fill="${strokes}" opacity=".7" stroke="${K.ink}" stroke-width="4"/></g></g>`;
  return `<g transform="translate(0,-322)"><g id="${k}-h"><circle r="62" fill="${K.white}" ${st(6)}/>${hs}<g id="${k}-f"><ellipse id="${k}-eL" cx="-21" cy="-2" rx="5.5" ry="10" fill="${K.ink}"/><ellipse id="${k}-eR" cx="21" cy="-2" rx="5.5" ry="10" fill="${K.ink}"/><path id="${k}-bL" d="${brow[0]}" fill="none" stroke="${K.ink}" stroke-width="3.5" stroke-linecap="round"/><path id="${k}-bR" d="${brow[1]}" fill="none" stroke="${K.ink}" stroke-width="3.5" stroke-linecap="round"/>${m}</g></g></g>`;
}
function man(k,o){
  const col=o.col||K.navy,s=o.s||1,fl=o.flip?-1:1,x=o.x||0,y=o.y||0,col2=o.col2||col;
  const legs=o.sit?`<path d="M-16 -118 L74 -108 L76 -8" fill="none" stroke="${K.ink}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 -118 L102 -104 L104 -8" fill="none" stroke="${K.ink}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>${E(86,-2,24,8,K.ink,2)}${E(114,-2,24,8,K.ink,2)}`
   :`<g id="${k}-lL" transform="translate(-16,-120)"><rect x="-6.5" y="0" width="13" height="110" rx="6" fill="${K.ink}"/><ellipse cx="-4" cy="114" rx="22" ry="8" fill="${K.ink}"/></g><g id="${k}-lR" transform="translate(16,-120)"><rect x="-6.5" y="0" width="13" height="110" rx="6" fill="${K.ink}"/><ellipse cx="4" cy="114" rx="22" ry="8" fill="${K.ink}"/></g>`;
  const torso=P(`M-40 -246 Q-40 -264 -22 -264 L22 -264 Q40 -264 40 -246 L36 -118 L-36 -118Z`,col,6)+(o.belt?L(-36,-150,36,-150,5):"")+(o.sash?P("M-40 -246 L-8 -264 L40 -140 L26 -130Z",col2,4):"");
  const arm=(sd)=>`<g transform="translate(${sd*40},-246)"><g id="${k}-a${sd<0?"L":"R"}"><rect x="-11" y="-6" width="22" height="120" rx="11" fill="${col}" ${st(5)}/><circle cx="0" cy="124" r="13" fill="${K.white}" ${st(4)}/></g></g>`;
  const bent=`<g id="${k}-aRb" opacity="0"><path d="M40 -246 L84 -176 L26 -270" fill="none" stroke="${K.ink}" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/><path d="M40 -246 L84 -176 L26 -270" fill="none" stroke="${col}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><circle cx="22" cy="-274" r="13" fill="${K.white}" ${st(4)}/></g>`;
  const body=`<ellipse cx="0" cy="4" rx="${o.sit?120:70}" ry="12" fill="rgba(0,0,0,.18)"/><g id="${k}-b" transform="${o.sit?"translate(0,0)":""}">${legs}${torso}${arm(-1)}${arm(1)}${bent}${head(k,o)}</g>`;
  return `<g id="${k}-w" data-x0="${x}"><g id="${k}" transform="translate(${x},${y}) scale(${s*fl},${s})">${body}</g></g>`;
}
function mini(k,x,y,s,col,seed){const r=rng(seed);return `<g class="mn" transform="translate(${x},${y}) scale(${s})"><g>${R(-14,-130,28,100,K.ink,0,8)}${P("M-30 -118 Q-30 -132 -16 -132 L16 -132 Q30 -132 30 -118 L26 -30 L-26 -30Z",col,5)}${C(0,-170,34,K.white,5)}<path d="M-20 -190 Q0 -210 20 -190" fill="none" stroke="#333" stroke-width="4"/>${E(-9,-166,3.5,7,K.ink,0)}${E(9,-166,3.5,7,K.ink,0)}</g></g>`}
function crowd(k,x0,x1,y,s,n,seed){const r=rng(seed);const cs=[K.brick,K.olive,K.navy,"#b49a62","#6d6f7a"];let o="";const a=[];for(let i=0;i<n;i++)a.push([x0+(x1-x0)*(i+r()*.6)/n,y+r()*40,s*(.85+r()*.3),cs[i%5]]);a.sort((p,q)=>p[1]-q[1]);a.forEach((v,i)=>o+=mini(k+i,v[0],v[1],v[2],v[3],i));return o}
// ----- animation presets -----
function blinkAll(st,k,t0,d){for(let t=1.2+(k.length%3)*.5;t<d-.2;t+=2.4+(k.length%4)*.3)st.to(`#${k}-eL,#${k}-eR`,{scaleY:.1,transformOrigin:"50% 50%",duration:.07,yoyo:true,repeat:1},t0+t)}
function idle(st,k,t0,d,amp=3){st.fromTo(`#${k}-b`,{y:0},{y:-amp,duration:1.3,ease:"sine.inOut",yoyo:true,repeat:Math.ceil(d/1.3)},t0);st.fromTo(`#${k}-aL`,{rotation:3},{rotation:7,duration:1.6,ease:"sine.inOut",yoyo:true,repeat:Math.ceil(d/1.6),transformOrigin:"50% 0%"},t0);st.fromTo(`#${k}-aR`,{rotation:-3},{rotation:-8,duration:1.7,ease:"sine.inOut",yoyo:true,repeat:Math.ceil(d/1.7),transformOrigin:"50% 0%"},t0);blinkAll(st,k,t0,d)}
const ACT={
 idle:(st,k,t0,d)=>idle(st,k,t0,d),
 think:(st,k,t0,d)=>{idle(st,k,t0,d,2);st.set(`#${k}-aR`,{opacity:0},t0);st.set(`#${k}-aRb`,{opacity:1},t0);st.fromTo(`#${k}-h`,{rotation:0},{rotation:7,duration:.8,ease:"power2.out",transformOrigin:"50% 100%"},t0)},
 walk:(st,k,t0,d,dx=300)=>{st.fromTo(`#${k}-w`,{x:0},{x:dx,duration:d,ease:"none"},t0);const n=Math.ceil(d/.42);st.fromTo(`#${k}-lL`,{rotation:-24},{rotation:24,duration:.42,ease:"sine.inOut",yoyo:true,repeat:n,transformOrigin:"50% 0%"},t0);st.fromTo(`#${k}-lR`,{rotation:24},{rotation:-24,duration:.42,ease:"sine.inOut",yoyo:true,repeat:n,transformOrigin:"50% 0%"},t0);st.fromTo(`#${k}-aL`,{rotation:22},{rotation:-22,duration:.42,ease:"sine.inOut",yoyo:true,repeat:n,transformOrigin:"50% 0%"},t0);st.fromTo(`#${k}-aR`,{rotation:-22},{rotation:22,duration:.42,ease:"sine.inOut",yoyo:true,repeat:n,transformOrigin:"50% 0%"},t0);st.fromTo(`#${k}-b`,{y:0},{y:-8,duration:.21,ease:"sine.inOut",yoyo:true,repeat:2*n+1},t0);blinkAll(st,k,t0,d)},
 lookup:(st,k,t0,d)=>{idle(st,k,t0,d);st.to(`#${k}-h`,{rotation:-9,duration:1.1,ease:"power2.inOut",transformOrigin:"50% 100%"},t0+.2);st.to(`#${k}-eL,#${k}-eR`,{y:-5,duration:.6},t0+.2)},
 raise:(st,k,t0,d)=>{idle(st,k,t0,d,2);st.to(`#${k}-aL`,{rotation:165,duration:.9,ease:"power2.out",transformOrigin:"50% 0%"},t0+.3);st.to(`#${k}-aR`,{rotation:-165,duration:.9,ease:"power2.out",transformOrigin:"50% 0%"},t0+.3)},
 spread:(st,k,t0,d)=>{idle(st,k,t0,d,2);st.to(`#${k}-aL`,{rotation:58,duration:.8,ease:"power2.out",transformOrigin:"50% 0%"},t0+.3);st.to(`#${k}-aR`,{rotation:-58,duration:.8,ease:"power2.out",transformOrigin:"50% 0%"},t0+.3)},
 point:(st,k,t0,d)=>{idle(st,k,t0,d,2);st.to(`#${k}-aR`,{rotation:-92,duration:.7,ease:"back.out(2)",transformOrigin:"50% 0%"},t0+.3)},
 bow:(st,k,t0,d)=>{idle(st,k,t0,d,1);st.to(`#${k}-h`,{rotation:20,duration:1.2,ease:"power2.inOut",transformOrigin:"50% 100%"},t0+.2)},
 sway:(st,k,t0,d)=>{idle(st,k,t0,d,2);st.fromTo(`#${k}-b`,{rotation:-2},{rotation:2,duration:1.8,ease:"sine.inOut",yoyo:true,repeat:Math.ceil(d/1.8),transformOrigin:"50% 100%"},t0)},
 still:(st,k,t0,d)=>{blinkAll(st,k,t0,d)}
};
function wrapSVG(k,inner){const d=DEFS.join("");DEFS=[];return `<svg viewBox="0 0 1920 1080" width="1920" height="1080" xmlns="http://www.w3.org/2000/svg"><defs>${d}</defs><g id="cam${k}">${inner}</g></svg>`}
