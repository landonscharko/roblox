// ===== bright scene kit (viewBox 0 0 1080 1920) =====
const CC={sky:"#5ec8ff",sun:"#ffd23f",coral:"#ff6b5b",teal:"#19c3a6",purple:"#7b5cff",pink:"#ff5fa8",navy:"#1d2b53",mint:"#bff2d6",peach:"#ffd6a5",cream:"#fff6e0",green:"#3ddc84",orange:"#ff9f1c",blue:"#3a86ff"};
const S6=(w=6)=>`stroke="#131313" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const RC=(x,y,w,h,f,rx=0,sw=6,ex="")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${sw?S6(sw):""} ${ex}/>`;
const TX=(x,y,t,sz,f,o={})=>`<text x="${x}" y="${y}" font-family="${o.mono?"'DejaVu Sans Mono',monospace":"Oswald,sans-serif"}" font-weight="${o.w||700}" font-size="${sz}" fill="${f}" text-anchor="${o.a||"middle"}" ${o.stroke?`stroke="#131313" stroke-width="${o.stroke}" paint-order="stroke"`:""} ${o.ex||""}>${t}</text>`;
let GID=0;
const grad=(c1,c2,vert=1)=>{const id="g"+(++GID);DEFS.push(`<linearGradient id="${id}" x1="0" y1="0" x2="${vert?0:1}" y2="${vert?1:0}"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`);return `url(#${id})`};
const rad=(c1,c2)=>{const id="r"+(++GID);DEFS.push(`<radialGradient id="${id}"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient>`);return `url(#${id})`};
const BIG=`x="-500" y="-500" width="2080" height="2920"`;
const glow=(x,y,r,c,o=.35)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${rad(c,"rgba(255,255,255,0)")}" opacity="${o}"/>`;

// --- dashboard content (fits w x h at x,y) ---
function dash(id,x,y,w,h){const s=w/880;const g=(a)=>`<g transform="translate(${x},${y}) scale(${s})">${a}</g>`;
 let o=RC(0,0,880,h/s,"#f4f7ff",18,0)+RC(0,0,880,90,CC.purple,0,0)+TX(40,62,"SALES DASHBOARD",44,"#fff",{a:"start"});
 const cols=[CC.teal,CC.sun,CC.coral,CC.blue,CC.pink];
 for(let i=0;i<5;i++){const bh=[220,320,180,400,290][i];o+=`<g class="bar b${id}" id="b${id}_${i}"><rect x="${70+i*120}" y="${640-bh}" width="84" height="${bh}" rx="10" fill="${cols[i]}" ${S6(5)}/></g>`}
 o+=`<line x1="50" y1="642" x2="680" y2="642" stroke="#131313" stroke-width="6"/>`;
 o+=`<g id="num${id}">${TX(780,250,"1,284",86,"#131313")}</g>`+TX(780,300,"ORDERS",34,"#556");
 o+=`<g id="btn${id}"><rect id="btnr${id}" x="700" y="560" width="160" height="80" rx="40" fill="${CC.green}" ${S6(5)}/>${TX(780,615,"BUY",40,"#fff")}</g>`;
 o+=`<g id="logo${id}"><circle cx="780" cy="430" r="70" fill="${CC.sun}" ${S6(6)}/><circle cx="756" cy="418" r="10" fill="#131313"/><circle cx="804" cy="418" r="10" fill="#131313"/><path d="M748 452 Q780 476 812 452" fill="none" stroke="#131313" stroke-width="6" stroke-linecap="round"/><g id="eye3${id}" opacity="0"><ellipse cx="780" cy="384" rx="18" ry="14" fill="#fff" ${S6(4)}/><circle cx="780" cy="384" r="8" fill="#e0245e"/></g></g>`;
 o+=`<g id="drip${id}" opacity="0">${[0,1,2,3,4].map(i=>`<path d="M${90+i*120} 640 q14 ${60+i*25} 0 ${90+i*30} q-14 -30 0 -${90+i*30}Z" fill="${cols[i]}" ${S6(4)}/>`).join("")}<path d="M700 260 q10 80 0 140 q-10 -40 0 -140Z M830 260 q10 60 0 110 q-10 -40 0 -110Z" fill="#131313"/></g>`;
 return g(o)}
function slices(id){let o=`<g id="gl${id}" opacity="0">`;for(let i=0;i<9;i++)o+=`<rect class="sl${i%3}" x="-200" y="${300+i*150}" width="1480" height="${18+(i*13)%40}" fill="${["#ff2bd6","#2bf0ff","#fff23a"][i%3]}" opacity=".7"/>`;return o+"</g>"}

// --- backgrounds ---
const BGS={
farm:(id)=>{let o=`<rect ${BIG} fill="${grad("#160f45","#3a1d7a")}"/>`+glow(540,1050,700,"#46f0ff",.35);
 o+=`<polygon points="-500,1450 1580,1450 2200,2500 -1100,2500" fill="#1a1450"/>`;
 for(let i=-8;i<=8;i++)o+=`<line x1="${540+i*60}" y1="1450" x2="${540+i*260}" y2="2400" stroke="#ff4fd8" stroke-opacity=".45" stroke-width="4"/>`;
 for(let j=0;j<6;j++){const y=1450+j*j*28+j*30;o+=`<line x1="-500" y1="${y}" x2="1580" y2="${y}" stroke="#46f0ff" stroke-opacity=".35" stroke-width="4"/>`}
 const rack=(x,y,w,h)=>{let r=RC(x,y,w,h,"#27306a",14,6);const n=Math.floor(h/56);for(let k=0;k<n;k++){r+=RC(x+14,y+14+k*56,w-28,42,"#1b2350",6,3);for(let q=0;q<3;q++)r+=`<circle class="led led${(k+q+Math.round(x))%4}" cx="${x+34+q*26}" cy="${y+35+k*56}" r="8" fill="${["#46f0ff","#3ddc84","#ff4fd8","#ffd23f"][(k+q)%4]}"/>`}return r};
 [[-60,1050,150,400],[110,1090,130,360],[860,1090,130,360],[1010,1050,150,400]].forEach(a=>o+=rack(...a));
 o+=rack(-280,700,330,1000)+rack(1030,700,330,1000);
 return o},
office:(id)=>{let o=`<rect ${BIG} fill="${grad("#ffcf9e","#ff9e7a")}"/>`;
 o+=RC(-200,420,520,620,"#2a3a7a",24,8)+`<circle cx="160" cy="560" r="60" fill="#fff6cc"/>`+[[-80,500],[40,720],[260,880],[-140,900],[200,520]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#fff"/>`).join("")+`<line x1="60" y1="420" x2="60" y2="1040" stroke="#131313" stroke-width="10"/><line x1="-200" y1="730" x2="320" y2="730" stroke="#131313" stroke-width="10"/>`;
 o+=RC(760,560,260,180,CC.teal,12,6)+TX(890,670,"SHIP IT!",48,"#fff");
 o+=`<rect x="-500" y="1500" width="2080" height="1000" fill="#8c5a3c"/>`+RC(-120,1380,1320,70,"#c47a45",10,7)+RC(-80,1450,60,400,"#9c5f36",0,6)+RC(1100,1450,60,400,"#9c5f36",0,6);
 o+=RC(980,1250,90,130,CC.coral,14,6)+`<path d="M1070 1285 q40 10 0 60" fill="none" stroke="#131313" stroke-width="8"/>`;
 return o},
hall:(id)=>{let o=`<rect ${BIG} fill="${CC.sun}"/>`;
 o+=`<polygon points="-500,-500 380,820 380,1260 -500,2420" fill="${CC.teal}" ${S6(8)}/><polygon points="1580,-500 700,820 700,1260 1580,2420" fill="${CC.coral}" ${S6(8)}/>`;
 o+=`<polygon points="-500,-500 1580,-500 700,820 380,820" fill="#fff3c4" ${S6(8)}/>`;
 for(let i=0;i<5;i++){const y=60+i*i*30+i*60;o+=`<rect x="${470-i*12}" y="${y+300}" width="${140+i*24}" height="18" rx="9" fill="#fff" opacity=".9"/>`}
 o+=`<polygon points="380,1260 700,1260 1580,2420 -500,2420" fill="#ff8fc2" ${S6(8)}/>`;
 for(let i=1;i<8;i++){const t=i/8;o+=`<line x1="${380-880*t}" y1="${1260+1160*t}" x2="${700+880*t}" y2="${1260+1160*t}" stroke="#fff" stroke-width="5" opacity=".7"/>`}
 o+=`<polygon points="40,700 200,880 200,1330 40,1560" fill="${CC.purple}" ${S6(6)}/><polygon points="1040,700 880,880 880,1330 1040,1560" fill="${CC.blue}" ${S6(6)}/>`;
 o+=RC(400,880,280,380,"#ffcf9e",0,6)+RC(520,1020,40,40,CC.sun,20,4);
 return o},
shop:(id)=>{let o=`<rect ${BIG} fill="${grad("#c8f7dc","#8fe3c0")}"/>`;
 o+=RC(60,380,240,320,"#fff",10,6)+`<polyline points="90,640 140,560 190,600 250,460" fill="none" stroke="${CC.coral}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`;
 o+=RC(820,420,200,260,CC.sun,10,6)+TX(920,540,"&lt;/&gt;",80,"#131313");
 o+=`<path d="M380 300 L380 480" stroke="#131313" stroke-width="8"/><path d="M300 480 L460 480 L420 560 L340 560Z" fill="${CC.orange}" ${S6(6)}/>`+glow(380,620,260,"#fff6a0",.7);
 o+=`<rect x="-500" y="1500" width="2080" height="1000" fill="#6b8f71"/>`+RC(-120,1380,1320,70,"#e0a458",10,7)+RC(-80,1450,60,400,"#b07a3c",0,6)+RC(1100,1450,60,400,"#b07a3c",0,6);
 o+=`<path d="M60 1380 q-10 -120 30 -200 M90 1380 q30 -140 80 -170 M75 1380 q-60 -90 -50 -170" fill="none" stroke="#2f9e5b" stroke-width="18" stroke-linecap="round"/>`+RC(30,1300,110,90,CC.coral,10,6);
 return o},
burst:(id,c1=CC.sun,c2=CC.orange)=>{let o=`<rect ${BIG} fill="${c1}"/><g id="rays${id}">`;for(let i=0;i<18;i++){const a=i*20*Math.PI/180,b=(i*20+10)*Math.PI/180;o+=`<polygon points="540,960 ${540+2400*Math.cos(a)},${960+2400*Math.sin(a)} ${540+2400*Math.cos(b)},${960+2400*Math.sin(b)}" fill="${c2}"/>`}return o+"</g>"+glow(540,960,700,"#fff",.55)},
ice:(id)=>`<rect ${BIG} fill="${grad("#b9ecff","#5ec8ff")}"/>`+glow(540,900,800,"#fff",.6)+[...Array(16)].map((_,i)=>`<g class="snow" transform="translate(${(i*173)%1080} ${(i*311)%1920})"><path d="M0 -22 L0 22 M-19 -11 L19 11 M-19 11 L19 -11" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>`).join(""),
studio:(id)=>`<rect ${BIG} fill="${grad("#7b5cff","#ff5fa8")}"/>`+glow(540,800,900,"#fff",.35),
};

// --- props ---
const MON=(id,x,y,w,h,inner)=>`<g>${RC(x+w/2-30,y+h,60,110,"#333",0,6)}${RC(x+w/2-150,y+h+100,300,34,"#333",14,6)}${RC(x-24,y-24,w+48,h+48,"#22252e",26,8)}<g clip-path="url(#cp${id})">${inner}</g></g>`+(DEFS.push(`<clipPath id="cp${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/></clipPath>`),"");
const CODE=[["&lt;","div"," class=","\"chart\"","&gt;"],["  &lt;","div"," class=","\"bar\"","&gt;&lt;/div&gt;"],["&lt;/","div","","","&gt;"],[".bar"," { color:","",""," teal; }"],["tl.from","(\".bar\",","","{x:-400}",", 2)"],["tl.to","(num,","","{n:100}",", 4)"]];
function code(id,x,y,w,h,nl=6,big=1){const s=w/880;let o=`<g transform="translate(${x},${y}) scale(${s})">`+RC(0,0,880,h/s,"#1e1e2e",0,0)+RC(0,0,880,56,"#2b2b40",0,0)+[CC.coral,CC.sun,CC.green].map((c,i)=>`<circle cx="${34+i*34}" cy="28" r="11" fill="${c}"/>`).join("")+TX(450,38,"index.html",28,"#aab",{w:400});
 CODE.slice(0,nl).forEach((L,i)=>{o+=`<g class="cl${id}" id="cl${id}_${i}"><text x="30" y="${130+i*92}" font-family="'DejaVu Sans Mono',monospace" font-size="${big?44:40}" font-weight="700"><tspan fill="#667">${i+1}  </tspan><tspan fill="#ff79c6">${L[0]}</tspan><tspan fill="#8be9fd">${L[1]}</tspan><tspan fill="#f1fa8c">${L[2]}</tspan><tspan fill="#50fa7b">${L[3]}</tspan><tspan fill="#f8f8f2">${L[4]}</tspan></text></g>`});
 o+=`<rect id="cur${id}" x="30" y="${80+nl*92}" width="22" height="56" fill="#f8f8f2"/>`;return o+"</g>"}
function browser(id,x,y,w,h,headless){const s=w/880;let o=`<g transform="translate(${x},${y}) scale(${s})">`;
 if(!headless)o+=RC(0,0,880,90,"#dfe3ea",18,6)+[CC.coral,CC.sun,CC.green].map((c,i)=>`<circle cx="${40+i*40}" cy="45" r="13" fill="${c}"/>`).join("")+RC(170,22,670,46,"#fff",23,3)+TX(200,56,"localhost:3000",30,"#556",{a:"start",w:400});
 const top=headless?0:90;o+=RC(0,top,880,h/s-top,"#fff",headless?18:0,6,headless?`stroke-dasharray="26 18"`:"");
 const cols=[CC.teal,CC.sun,CC.coral,CC.blue,CC.pink];
 for(let i=0;i<5;i++){const bh=[160,240,130,300,210][i];o+=`<rect class="bb${id}" x="${70+i*110}" y="${top+440-bh}" width="80" height="${bh}" rx="10" fill="${cols[i]}" ${S6(5)}/>`}
 o+=`<line x1="50" y1="${top+442}" x2="640" y2="${top+442}" stroke="#131313" stroke-width="6"/>`;
 [0,25,50,75,100].forEach((n,j)=>o+=`<g class="cn${id}" id="cn${id}_${j}" opacity="${j?0:1}">${TX(760,top+260,n,110,"#131313")}</g>`);
 return o+"</g>"}
const CLOCK=(id,x,y,r)=>`<g><circle cx="${x}" cy="${y}" r="${r+26}" fill="${CC.coral}" ${S6(8)}/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff" ${S6(6)}/>${[...Array(12)].map((_,i)=>{const a=i*30*Math.PI/180;return `<line x1="${x+Math.sin(a)*(r-14)}" y1="${y-Math.cos(a)*(r-14)}" x2="${x+Math.sin(a)*(r-44)}" y2="${y-Math.cos(a)*(r-44)}" stroke="#131313" stroke-width="${i%3?6:12}" stroke-linecap="round"/>`}).join("")}<line x1="${x}" y1="${y}" x2="${x}" y2="${y-r*.5}" stroke="#131313" stroke-width="16" stroke-linecap="round" transform="rotate(60 ${x} ${y})"/><g id="hand${id}"><line x1="${x}" y1="${y+r*.15}" x2="${x}" y2="${y-r*.82}" stroke="${CC.coral}" stroke-width="9" stroke-linecap="round"/></g><circle cx="${x}" cy="${y}" r="18" fill="#131313"/></g>`;
const FRAME=(x,y,w,n,id)=>`<g transform="translate(${x},${y})">${RC(0,0,w,w*.62,"#fff",8,5)}${[0,1,2].map(i=>RC(w*.12+i*w*.26,w*.5-[.22,.32,.18][i]*w,w*.18,[.22,.32,.18][i]*w,[CC.teal,CC.sun,CC.coral][i],4,3)).join("")}${n!==undefined?TX(w*.85,w*.18,n,w*.13,"#131313"):""}</g>`;
function strip(id,x,y,n,fw,start=1){let o=`<g id="strip${id}" transform="translate(${x},${y})">`+RC(-40,-50,n*(fw+30)+60,fw*.62+100,"#131313",8,0);
 for(let i=0;i<n;i++){o+=FRAME(i*(fw+30),0,fw,start+i);}for(let i=0;i<n*2+2;i++)o+=RC(-20+i*(fw+30)/2,-38,26,22,"#fff",5,0)+RC(-20+i*(fw+30)/2,fw*.62+16,26,22,"#fff",5,0);return o+"</g>"}
const MACHINE=(x,y)=>`<g transform="translate(${x},${y})">${RC(-220,-200,440,380,CC.purple,50,8)}${RC(-160,-130,320,150,"#1b2740",24,6)}<circle cx="-70" cy="-55" r="30" fill="#ff4fd8"/><circle cx="70" cy="-55" r="30" fill="#ff4fd8"/>${TX(0,130,"AI PAINTER",56,"#fff")}<path d="M220 -40 L330 -80 L330 40 L220 0Z" fill="${CC.sun}" ${S6(7)}/></g>`;
function pixels(id,x,y,n){let o=`<g id="px${id}">`;const cs=[CC.pink,CC.sun,CC.teal,CC.blue,CC.coral,CC.green,CC.purple];for(let i=0;i<n;i++)o+=`<rect class="pxl" x="${x}" y="${y}" width="${30+(i*7)%26}" height="${30+(i*7)%26}" fill="${cs[i%7]}" ${S6(3)}/>`;return o+"</g>"}
const BADGE=(x,y,r,id)=>`<g id="${id}"><circle cx="${x}" cy="${y}" r="${r}" fill="${CC.green}" ${S6(Math.max(3,r/8))}/><path d="M${x-r*.45} ${y} L${x-r*.1} ${y+r*.38} L${x+r*.5} ${y-r*.35}" fill="none" stroke="#fff" stroke-width="${r/4.5}" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const EASEL=(x,y)=>`<g transform="translate(${x},${y})"><path d="M-140 400 L0 -40 L140 400 M0 -40 L0 420" stroke="#8c5a3c" stroke-width="18" stroke-linecap="round"/>${RC(-200,-20,400,300,"#fff",6,7)}<g id="art"><circle cx="-80" cy="90" r="60" fill="${CC.sun}" ${S6(5)}/><path d="M-180 250 Q-60 120 40 200 T190 160 L190 270 L-190 270Z" fill="${CC.teal}" ${S6(5)}/><path d="M60 40 l40 80 l-80 0Z" fill="${CC.coral}" ${S6(5)}/></g></g>`;
const PAPER=(x,y,id)=>`<g transform="translate(${x},${y}) rotate(-4)">${RC(0,0,520,640,"#fff",10,7)}${[...Array(8)].map((_,i)=>RC(50,70+i*66,i==4?180:[400,360,420,380,0,340,400,240][i],18,"#c9cdd8",9,0)).join("")}<g id="wo${id}">${RC(50,334,170,30,CC.coral,8,0)}</g><g id="wn${id}" opacity="0">${RC(50,334,170,30,CC.green,8,0)}</g></g>`;
const METRO=(x,y,id)=>`<g transform="translate(${x},${y})"><polygon points="-90,240 90,240 40,-160 -40,-160" fill="${CC.orange}" ${S6(7)}/><g id="met${id}"><line x1="0" y1="200" x2="0" y2="-200" stroke="#131313" stroke-width="10" stroke-linecap="round"/><rect x="-22" y="-140" width="44" height="34" fill="${CC.sun}" ${S6(4)}/></g></g>`;
const GEAR=(x,y,r,c,id)=>{let p="";const n=10;for(let i=0;i<n*2;i++){const a=i*Math.PI/n,rr=i%2?r:r*1.22,a2=(i+1)*Math.PI/n;p+=`${x+rr*Math.cos(a)},${y+rr*Math.sin(a)} ${x+rr*Math.cos(a2)},${y+rr*Math.sin(a2)} `}return `<g id="${id}"><polygon points="${p}" fill="${c}" ${S6(7)}/><circle cx="${x}" cy="${y}" r="${r*.35}" fill="#fff" ${S6(6)}/></g>`};
function confetti(id,n){let o=`<g id="cf${id}">`;const cs=[CC.pink,CC.sun,CC.teal,CC.blue,CC.coral,CC.green,"#fff"];for(let i=0;i<n;i++)o+=`<rect class="cf" x="${(i*97)%1080}" y="${-200-(i*173)%900}" width="26" height="40" rx="5" fill="${cs[i%7]}" transform="rotate(${(i*37)%180} ${(i*97)%1080} ${-200-(i*173)%900})"/>`;return o+"</g>"}
