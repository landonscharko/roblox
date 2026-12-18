// ---------- scene builders (return markup) ----------
const JOB={skin:"#bf8a62",robe:"#efe4cb",robe2:"#cdb78c",hair:"#6a5a50",beardc:"#9a9088",sash:"#8a5a3a",cloak:"#5f7fa8",cloak2:"#86a2c4"};
const BGN={1:"bg1",2:"bg2",3:"bg3",4:"bg4",5:"bg5",6:"bg6a",7:"bg7a",8:"bg8",9:"bg9",10:"bg10"};
function IMG(n,id=""){return `<image ${id?`id="${id}" `:""}href="assets/bg/${n}.jpg" x="0" y="0" width="1080" height="1920" preserveAspectRatio="none"/>`}
function ground(){return ""}
function skyRect(i){return IMG(BGN[i])}
function sun(i,x,y,r,core,glow){rad(`sg${i}`,[[0,glow,.55],[.4,glow,.22],[1,glow,0]]);return `<circle id="sunglow${i}" cx="${x}" cy="${y}" r="${r*3.2}" fill="url(#sg${i})"/>`}
const SC={};
SC[1]=()=>{let o=skyRect(1,[[0,"#7ec3f5"],[.55,"#ffe6b0"],[1,"#ffc98a"]],900);o+=sun(1,780,610,70,"#fff6d0","#ffd98a");o+=clouds(1,4,"rgba(255,255,255,.9)",200,520,11);
 o+=`<g id="h1a">${''}</g><g id="h1b">${''}</g>`;o+=ground(1,"#8fb35c","#5f8a3a",800);
 o+=tree("t1a",120,830,1.1,"palm")+tree("t1b",960,820,.9,"palm")+tent("tn1",300,850,.9,"#d9c7a0","#b8a273");
 o+=grass(1,34,820,1250,21,"#6d9a44","#8cbc5a");
 o+=person(1,"jb1",{...JOB,x:600,y:900,s:1.1})+person(1,"wf1",{skin:"#c89870",robe:"#c96a5a",robe2:"#9c4a42",cloak:"#e2c07a",cloak2:"#f0d9a0",hair:"#3a2a22",beard:false,longhair:true,x:800,y:905,s:.98})+person(1,"k1a",{skin:"#c89870",robe:"#6f9bc4",robe2:"#4f7aa3",hair:"#2f221c",beard:false,cloak:null,x:915,y:915,s:.62})+person(1,"k1b",{skin:"#c89870",robe:"#e0a95a",robe2:"#bf8a3c",hair:"#2f221c",beard:false,cloak:null,x:310,y:930,s:.55});
 o+=sheep("sh1a",100,1420,1.5)+sheep("sh1b",-200,1560,1.7)+sheep("sh1c",-480,1700,1.9)+bird("b1a",300,350,1.1)+bird("b1b",520,300,.8)+bird("b1c",420,440,.7);
 o+=rocks(5,1300,1800,4);return o};
SC[2]=()=>{let o=skyRect(2,[[0,"#6fb5ee"],[.5,"#ffe0a0"],[1,"#ffb878"]],900);o+=sun(2,540,640,80,"#fff8d8","#ffe29a");o+=rays("ry2",540,640,12,900,"#fff0b8",.5);o+=clouds(2,3,"rgba(255,248,230,.9)",220,480,12);
 o+=''+''+ground(2,"#8fb35c","#5c8838",820);o+=tree("t2a",90,850,1,"olive")+tree("t2b",1000,860,1.1,"olive")+grass(2,30,830,1300,22,"#6d9a44","#8cbc5a");
 o+=person(2,"jb2",{...JOB,x:540,y:930,s:1.3});
 let m="";const r=rng(5);for(let k=0;k<22;k++){m+=`<circle class="mt2" cx="${200+r()*680}" cy="${700+r()*500}" r="${3+r()*5}" fill="#fff3b8" opacity="0"/>`}
 o+=m+rocks(4,1350,1800,9);return o};
SC[3]=()=>{let o=skyRect(3,[[0,"#1c2430"],[.5,"#3b4656"],[1,"#59616d"]],900);o+=clouds(3,6,"rgba(32,38,48,.95)",120,520,13,1);
 o+=''+''+ground(3,"#3a4a30","#222c1c",830);
 o+=tent("tn3",260,870,1,"#7a6a52","#5a4d3a")+tree("t3a",950,880,1.2,"olive")+grass(3,24,850,1300,23,"#3d5430","#4d6a3c");
 o+=person(3,"jb3",{...JOB,x:590,y:930,s:1.1});
 o+=sheep("sh3a",420,1400,1.5)+sheep("sh3b",640,1560,1.7)+sheep("sh3c",250,1700,1.9);
 let rn="";const r=rng(8);for(let k=0;k<70;k++){rn+=`<line class="rn3" x1="${r()*1400-200}" y1="-120" x2="${r()*1400-200-70}" y2="0" stroke="rgba(200,220,255,.55)" stroke-width="${2+r()*2}" stroke-linecap="round" opacity="0"/>`}
 o+=`<g id="rain3">${rn}</g><polygon id="bolt3" points="760,-20 700,420 770,400 690,860 830,330 760,350 820,-20" fill="#fff" opacity="0"/><rect id="flash3" x="-100" y="-100" width="1300" height="2200" fill="#e8f0ff" opacity="0"/>`;return o};
SC[4]=()=>{let o=skyRect(4,[[0,"#4b5668"],[.6,"#7d8794"],[1,"#a8a39c"]],900);o+=clouds(4,5,"rgba(110,118,130,.9)",160,520,14,1);
 o+=''+ground(4,"#7a7466","#4d4a40",810);
 o+=`<g id="ruin4"><path d="M120 880 L260 770 L330 880Z" fill="#5a4d3a"/><rect x="200" y="860" width="170" height="14" fill="#3a2f22" transform="rotate(-12 200 860)"/><rect x="90" y="880" width="260" height="12" fill="#4a3e2e" transform="rotate(4 90 880)"/></g>`+rocks(6,900,1250,42)+`<path d="M700 905 q40 -20 90 0 q-30 14 -90 0Z" fill="#555049" opacity=".7"/>`;
 o+=person(4,"jb4",{...JOB,sit:true,cloak:"#6d6f7a",cloak2:"#8a8c96",x:540,y:960,s:1.5});
 let t="";for(let k=0;k<8;k++){t+=`<ellipse class="td4" cx="0" cy="0" rx="7" ry="11" fill="#bfe3ff" opacity="0"/>`}
 let d="";const r=rng(9);for(let k=0;k<26;k++){d+=`<circle class="ds4" cx="${r()*1100}" cy="${850+r()*900}" r="${2+r()*4}" fill="#cfc6b4" opacity="0"/>`}
 return o+`<g id="tears4">${t}</g>`+d};
SC[5]=()=>{let o=skyRect(5,[[0,"#7a8aa0"],[.6,"#b9b8b0"],[1,"#d9c9a6"]],900);o+=clouds(5,4,"rgba(200,200,205,.85)",180,500,15,1);
 o+=''+ground(5,"#a3986e","#6f6548",820)+tree("t5",980,860,1,"olive")+rocks(7,880,1300,52);
 o+=person(5,"jb5",{...JOB,sit:true,cloak:"#7a7a85",cloak2:"#94949e",x:360,y:950,s:1.25});
 o+=person(5,"fa",{skin:"#c8946a",robe:"#6b8fb8",robe2:"#4a6d98",hair:"#2a1f1a",beardc:"#2a1f1a",sash:"#3a2a1c",cloak:"#b0623e",cloak2:"#cf8760",x:1500,y:910,s:1.05,flip:true})+person(5,"fb",{skin:"#b98258",robe:"#9a7a4a",robe2:"#76582e",hair:"#4a3a30",beardc:"#6a5a50",sash:"#3a2a1c",cloak:"#5e7d5a",cloak2:"#7c9c76",x:1760,y:930,s:1.0,flip:true})+person(5,"fc",{skin:"#cf9a70",robe:"#8a5aa0",robe2:"#684080",hair:"#1f1612",beardc:"#1f1612",sash:"#3a2a1c",cloak:"#d6b25a",cloak2:"#ecd088",x:2000,y:940,s:.98,flip:true});
 return o};
SC[6]=()=>{let o=skyRect(6,[[0,"#4a5568"],[.6,"#8b929b"],[1,"#bdb4a2"]],900);o+=`${IMG("bg6b","skb6")}`;
 o+=sun(6,540,420,70,"#fff8d8","#ffe9a8")+clouds(6,5,"rgba(205,205,210,.9)",160,520,16,1);o+=`<g id="beam6"><polygon points="440,-100 640,-100 880,1100 200,1100" fill="#fff4c4" opacity=".0"/></g>`;
 o+=''+ground(6,"#8c9f62","#5f7a3e",820)+tree("t6",110,860,1,"olive")+grass(6,26,830,1300,24,"#6d9a44","#8cbc5a");
 o+=person(6,"jb6",{...JOB,x:540,y:930,s:1.4});
 let m="";const r=rng(6);for(let k=0;k<20;k++){m+=`<circle class="mt6" cx="${220+r()*640}" cy="${650+r()*600}" r="${3+r()*5}" fill="#fff3b8" opacity="0"/>`}return o+m};
SC[7]=()=>{
 // phase A whirlwind
 let a=IMG("bg7a");a+=clouds(7,6,"rgba(20,24,30,.95)",100,500,17,1);
 let w="";for(let k=0;k<16;k++){const y=1100-k*60,rx=40+k*26;w+=`<ellipse class="wh7" cx="${540+Math.sin(k)*20}" cy="${y}" rx="${rx}" ry="${16+k*2}" fill="rgba(${60+k*5},${66+k*5},${76+k*5},.8)"/>`}
 a+=`<g id="whirl7">${w}</g>`;
 const r=rng(70);let b=IMG("bg7b");for(let k=0;k<70;k++){b+=`<circle class="st7" cx="${r()*1100}" cy="${r()*860}" r="${1+r()*3}" fill="#fff" opacity=".2"/>`}
 let c=IMG("bg7c");let e=IMG("bg7d");
 for(let k=0;k<8;k++){e+=`<path class="wv7" d="M-300 ${800+k*70} q75 -30 150 0 t150 0 t150 0 t150 0 t150 0 t150 0 t150 0 t150 0 t150 0 t150 0" stroke="rgba(255,255,255,${.25+k*.05})" stroke-width="${3+k}" fill="none"/>`}
 return `<g id="pA7">${a}</g><g id="pB7" opacity="0">${b}</g><g id="pC7" opacity="0">${c}</g><g id="pD7" opacity="0">${e}</g>`+person(7,"jb7",{...JOB,cloak:"#33405a",cloak2:"#44557a",robe:"#9a927e",robe2:"#7a7360",x:300,y:940,s:.75})};
SC[8]=()=>{let o=skyRect(8,[[0,"#3b4c70"],[.5,"#c8a888"],[1,"#ffd9a0"]],900);o+=sun(8,540,560,90,"#fff6d0","#ffdc9a")+rays("ry8",540,560,12,1000,"#ffe9b0",.45)+clouds(8,3,"rgba(255,225,190,.8)",200,420,18);
 o+=''+ground(8,"#8f9a5a","#5b6a3a",830)+grass(8,24,850,1300,25,"#6d8a44","#8cac5a")+rocks(4,1300,1800,82);
 o+=person(8,"jb8",{...JOB,x:540,y:940,s:1.4});
 let m="";const r=rng(8);for(let k=0;k<20;k++){m+=`<circle class="mt8" cx="${200+r()*680}" cy="${700+r()*500}" r="${3+r()*5}" fill="#fff3b8" opacity="0"/>`}return o+m};
SC[9]=()=>{let o=skyRect(9,[[0,"#68b4f0"],[.6,"#c8e8ff"],[1,"#fff2d0"]],900);o+=sun(9,860,380,64,"#fff8d8","#ffe6a0")+clouds(9,4,"rgba(255,255,255,.95)",160,460,19);
 const cols=["#e0453a","#f2a03a","#f5dd4a","#58b858","#4a90d8","#7a58c0"];let rb="";cols.forEach((c,k)=>{rb+=`<path d="M${-60+k*14} 900 A ${500-k*14} ${460-k*14} 0 0 1 ${1140-k*14} 900" stroke="${c}" stroke-width="16" fill="none" opacity=".75"/>`});o+=`<g id="rb9" opacity="0">${rb}</g>`;
 o+=''+''+ground(9,"#86c04e","#4f8a30",820)+tree("t9a",90,860,1.1,"olive")+tree("t9b",990,850,1,"palm")+grass(9,40,830,1300,26,"#5fa03a","#86cc52");
 let fl="";const r=rng(9);for(let k=0;k<30;k++){const cc=["#ff6b81","#ffd34e","#fff","#b388ff"][k%4];fl+=`<g transform="translate(${r()*1100},${1260+r()*560}) scale(${.8+r()})"><path d="M0 0 L0 -26" stroke="#3f7a2a" stroke-width="4"/><circle cx="0" cy="-30" r="9" fill="${cc}"/><circle cx="0" cy="-30" r="3.5" fill="#f9e27a"/></g>`}o+=fl;
 o+=person(9,"jb9",{...JOB,cloak:"#c9a64a",cloak2:"#e6c872",x:520,y:910,s:1.12})+person(9,"wf9",{skin:"#c89870",robe:"#c96a5a",robe2:"#9c4a42",cloak:"#e2c07a",cloak2:"#f0d9a0",hair:"#3a2a22",beard:false,longhair:true,x:760,y:915,s:1.0})+person(9,"k9a",{skin:"#c89870",robe:"#6f9bc4",robe2:"#4f7aa3",hair:"#2f221c",beard:false,cloak:null,x:290,y:925,s:.66})+person(9,"k9b",{skin:"#c89870",robe:"#e0a95a",robe2:"#bf8a3c",hair:"#2f221c",beard:false,cloak:null,x:170,y:935,s:.6})+person(9,"k9c",{skin:"#c89870",robe:"#9a7ac4",robe2:"#7a58a8",hair:"#2f221c",beard:false,cloak:null,x:930,y:930,s:.58});
 o+=sheep("sh9a",200,1380,1.4)+sheep("sh9b",520,1450,1.6)+sheep("sh9c",880,1380,1.45,-1)+sheep("sh9d",350,1650,1.9)+sheep("sh9e",760,1700,2.0,-1)+bird("b9a",260,330,1)+bird("b9b",500,260,.8)+bird("b9c",640,380,.7);return o};
SC[10]=()=>{let o=skyRect(10,[[0,"#2a2f66"],[.4,"#c96a6a"],[.75,"#ffb36a"],[1,"#ffd98a"]],900);o+=sun(10,540,700,110,"#fff0c0","#ffb86a");let st="";const r=rng(100);for(let k=0;k<40;k++){st+=`<circle class="st10" cx="${r()*1100}" cy="${r()*420}" r="${1+r()*2.5}" fill="#fff" opacity="0"/>`}o+=st;
 o+=''+ground(10,"#6a7a4a","#3a4a2a",850)+tree("t10",110,880,1.1,"olive")+tree("t10b",980,880,1,"palm")+grass(10,22,860,1300,27,"#4d6a38","#6a8a48");
 o+=person(10,"jb10",{...JOB,cloak:"#c9a64a",cloak2:"#e6c872",x:480,y:935,s:1.0})+person(10,"wf10",{skin:"#c89870",robe:"#c96a5a",robe2:"#9c4a42",cloak:"#e2c07a",cloak2:"#f0d9a0",hair:"#3a2a22",beard:false,longhair:true,x:690,y:940,s:.92})+person(10,"k10a",{skin:"#c89870",robe:"#6f9bc4",robe2:"#4f7aa3",hair:"#2f221c",beard:false,cloak:null,x:330,y:948,s:.6})+person(10,"k10b",{skin:"#c89870",robe:"#e0a95a",robe2:"#bf8a3c",hair:"#2f221c",beard:false,cloak:null,x:830,y:948,s:.56});
 o+=`<rect x="-100" y="-100" width="1300" height="2200" fill="#ff9a4a" opacity=".12"/>`+sheep("sh10a",220,1480,1.6)+sheep("sh10b",820,1560,1.8,-1)+bird("b10",400,380,.9);return o};
