// ===== Toon style: fuller, shaded cartoon people (original design). Same element ids as man(),
// so draw() and every action keep working. Enable with config "style":"toon" or per character o.toon.
var TOON=false;
const SKINS=["#e9b48a","#d99a6c","#c58353","#a86b42","#8a5434"];
const shade=(c,f)=>{const n=parseInt(c.slice(1),16);let r=n>>16,g=(n>>8)&255,b=n&255;const m=v=>Math.max(0,Math.min(255,Math.round(f<0?v*(1+f):v+(255-v)*f)));return "#"+((1<<24)+(m(r)<<16)+(m(g)<<8)+m(b)).toString(16).slice(1)};
const OL="#2a1c14",ow=w=>`stroke="${OL}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
function toonHead(k,o,skin){
  const mood=o.mood||"n",hair=o.gray?"#9c978e":(o.hair||"#3a2618"),sk2=shade(skin,-.18);
  const mouth={n:"M-14 34 Q0 37 14 32",sad:"M-14 38 Q0 29 14 38",smile:"M-17 30 Q0 46 17 30"}[mood];
  const m=mood==="wow"?`<ellipse cx="0" cy="38" rx="8" ry="11" fill="#5a1e1a" ${ow(3)}/>`:`<path id="${k}-mo" data-y="34" data-f="#5a1e1a" data-d="${mouth}" d="${mouth}" fill="none" stroke="#4a1a12" stroke-width="5" stroke-linecap="round"/>`;
  const brow=mood==="sad"?["M-36 -22 Q-24 -28 -10 -34","M10 -34 Q24 -28 36 -22"]:mood==="wow"?["M-36 -36 Q-23 -46 -9 -38","M9 -38 Q23 -46 36 -36"]:["M-36 -28 Q-23 -37 -9 -31","M9 -31 Q23 -37 36 -28"];
  const browC=o.gray?"#7d776e":shade(hair,-.2);
  if(o.back){return `<g id="${k}-hd"><g transform="translate(0,-304)"><ellipse rx="58" ry="64" fill="${skin}" ${ow(5)}/><path d="M-58 0 Q-60 -70 0 -72 Q60 -70 58 0 Q30 -18 0 -16 Q-30 -18 -58 0Z" fill="${o.hood||hair}" ${ow(5)}/>${o.hood?`<path d="M-62 -10 Q-70 60 -40 96 L40 96 Q70 60 62 -10" fill="${o.hood}" ${ow(5)}/>`:""}</g></g>`}
  let back="",front="";
  if(o.hood){back+=`<path d="M-72 0 Q-80 -86 0 -88 Q80 -86 72 0 Q74 40 96 66 Q48 80 0 74 Q-48 80 -96 66 Q-74 40 -72 0Z" fill="${o.hood}" ${ow(5)}/><path d="M-60 -50 Q0 -92 60 -50" fill="none" stroke="${shade(o.hood,.25)}" stroke-width="8" opacity=".7"/>`;
    front+=`<path d="M-62 -36 Q-60 -78 0 -80 Q60 -78 62 -36 Q30 -58 0 -56 Q-30 -58 -62 -36Z" fill="${shade(o.hood,-.12)}" ${ow(4)}/>`}
  else if(!o.helmet&&!o.nemes){front+=`<path d="M-56 -20 Q-62 -70 -14 -74 Q40 -82 58 -26 Q44 -50 18 -50 Q-20 -56 -40 -40 Q-52 -30 -56 -20Z" fill="${hair}" ${ow(4)}/>`;if(o.bun)back+=`<circle cx="0" cy="-66" r="24" fill="${hair}" ${ow(4)}/><path d="M-56 -10 Q-74 50 -50 84 L-38 80 Q-52 40 -46 0Z" fill="${hair}" ${ow(4)}/>`}
  const ears=`<ellipse cx="-58" cy="6" rx="11" ry="16" fill="${skin}" ${ow(4)}/><ellipse cx="58" cy="6" rx="11" ry="16" fill="${skin}" ${ow(4)}/>`;
  const face=`<ellipse rx="57" ry="64" fill="${skin}" ${ow(5)}/><path d="M57 0 Q56 50 10 63 Q44 40 46 -10Z" fill="${sk2}" opacity=".55"/><ellipse cx="-22" cy="-40" rx="20" ry="10" fill="#fff" opacity=".18"/>`;
  const beard=o.beard?`<path d="M-50 8 Q-54 66 0 84 Q54 66 50 8 Q40 40 18 30 Q0 40 -18 30 Q-40 40 -50 8Z" fill="${o.gray?"#d8d3c8":shade(hair,-.05)}" ${ow(4)}/><path d="M-20 36 Q0 30 20 36" fill="none" stroke="${o.gray?"#b9b2a4":shade(hair,-.3)}" stroke-width="4"/>`:"";
  const fc=`<g id="${k}-fc"><ellipse cx="-30" cy="22" rx="11" ry="7" fill="#e86a5a" opacity=".22"/><ellipse cx="30" cy="22" rx="11" ry="7" fill="#e86a5a" opacity=".22"/><ellipse id="${k}-eL" cx="-21" cy="-6" rx="6.5" ry="9.5" fill="#1d1410"/><ellipse id="${k}-eR" cx="21" cy="-6" rx="6.5" ry="9.5" fill="#1d1410"/><circle cx="-19" cy="-10" r="2.4" fill="#fff"/><circle cx="23" cy="-10" r="2.4" fill="#fff"/><path id="${k}-bL" d="${brow[0]}" fill="none" stroke="${browC}" stroke-width="7" stroke-linecap="round"/><path id="${k}-bR" d="${brow[1]}" fill="none" stroke="${browC}" stroke-width="7" stroke-linecap="round"/><path d="M-4 0 Q-12 18 -6 24 Q2 28 10 22" fill="${sk2}" ${ow(3.5)}/>${beard}${m}</g>`;
  const crown=o.crown?`<path d="M-48 -52 L-52 -96 L-26 -74 L0 -106 L26 -74 L52 -96 L48 -52Z" fill="#f1c40f" ${ow(5)}/><circle cx="0" cy="-78" r="7" fill="#e63946"/>`:"";
  const helmet=o.helmet?`<path d="M-62 -8 Q-64 -84 0 -86 Q64 -84 62 -8 L52 -4 Q0 -28 -52 -4Z" fill="#9a7a42" ${ow(5)}/><path d="M-6 -86 L-6 -24 L6 -24 L6 -86Z" fill="#b8954f" ${ow(3)}/><path d="M0 -98 Q-26 -112 -12 -86 L12 -86 Q26 -112 0 -98Z" fill="#c0392b" ${ow(4)}/>`:"";
  const nemes=o.nemes?`<path d="M-70 14 Q-80 -88 0 -92 Q80 -88 70 14 L92 104 L48 104 L48 4 Q0 -36 -48 4 L-48 104 L-92 104Z" fill="#f1c40f" ${ow(5)}/><path d="M-62 -42 Q0 -76 62 -42 M-70 -10 Q0 -52 70 -10 M62 30 L80 96 M-62 30 L-80 96" fill="none" stroke="#2f5fd0" stroke-width="9"/>`:"";
  return `<g id="${k}-hd"><g transform="translate(0,-304)">${nemes&&back}${back}${o.nemes?nemes:""}${ears}${face}${fc}${front}${helmet}${crown}</g></g>`;
}
function toonMan(k,o){
  const col=o.col||"#3a5a9a",s=o.s||1,fl=o.flip?-1:1,x=o.x||0,y=o.y||0,sit=o.pose==="sit";
  const skin=o.skin||SKINS[Math.floor(kh(o.t||k)*3)+1],dk=shade(col,-.28),lt=shade(col,.22);
  RIGIDS.push([k,x,y,o.pose||"",s,fl]);
  const hem=sit?-110:-22,hw=sit?44:58;
  const torso=`<g id="${k}-tor"><path d="M-40 -232 Q-46 -246 -24 -248 L24 -248 Q46 -246 40 -232 L${hw} ${hem} Q0 ${hem+12} ${-hw} ${hem}Z" fill="${col}" ${ow(5)}/>`+
   `<path d="M14 -246 Q40 -240 40 -230 L${hw} ${hem} Q${hw-14} ${hem+8} ${hw-26} ${hem+9} Q30 -120 14 -246Z" fill="${dk}" opacity=".55"/><path d="M-30 -236 Q-34 -150 -40 ${hem+4}" fill="none" stroke="${lt}" stroke-width="7" opacity=".5"/>`+
   `<path d="M-16 -248 Q0 -226 16 -248" fill="${shade(skin,-.1)}" ${ow(4)}/>`+
   (o.col2&&o.sash?`<path d="M-36 -236 L-18 -248 L40 -120 L26 -110Z" fill="${o.col2}" ${ow(4)}/>`:"")+(o.belt||o.robe?`<path d="M${-hw*.72} -132 Q0 -122 ${hw*.72} -132 L${hw*.74} -116 Q0 -106 ${-hw*.74} -116Z" fill="${o.belt?"#6b4a2a":shade(col,-.45)}" ${ow(3.5)}/>`:"")+
   (o.armor?`<path d="M-38 -220 L38 -220 M-40 -196 L40 -196 M-42 -172 L42 -172" fill="none" stroke="#b8954f" stroke-width="8"/>`:"")+`</g>`;
  const item=sd=>o["item"+sd]?`<g id="${k}-I${sd}">${o["item"+sd].replace(/§/g,k)}</g>`:"";
  const arm=sd=>`<path id="${k}-A${sd}i" fill="none" stroke="${OL}" stroke-width="31" stroke-linecap="round" stroke-linejoin="round"/><path id="${k}-A${sd}c" fill="none" stroke="${sd==="L"?dk:col}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/><circle id="${k}-H${sd}" r="14" fill="${skin}" ${ow(4)}/>`;
  return `<g id="${k}-w" data-x0="${x}" data-y0="${y}"><g id="${k}" transform="translate(${x},${y}) scale(${s*fl},${s})"><ellipse id="${k}-sh" cx="0" cy="4" rx="${sit?110:80}" ry="15" fill="url(#cshadow)"/><g id="${k}-g"><path id="${k}-LL" fill="none" stroke="${OL}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path id="${k}-LR" fill="none" stroke="${OL}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><g id="${k}-up">${arm("L")}${item("L")}${torso}${arm("R")}${item("R")}${toonHead(k,o,skin)}</g></g></g></g>`;
}
// small crowd figure in toon style (used by kits' crowd helpers when TOON is on)
function toonMini(i,c,o={}){const sk=SKINS[(i*3)%5],hair=["#3a2618","#1e1712","#5a3a22","#7d776e"][i%4],hood=i%3===1?["#e8d6b0","#8fb3d9","#e9c46a","#d98c8c"][i%4]:null,dk=shade(c,-.3);
 const face=o.back?"":`<ellipse cx="-11" cy="-194" rx="4" ry="5.5" fill="#1d1410"/><ellipse cx="11" cy="-194" rx="4" ry="5.5" fill="#1d1410"/><path d="M-2 -188 Q-6 -180 0 -178" fill="none" stroke="${shade(sk,-.35)}" stroke-width="3"/>${o.happy?`<path d="M-10 -172 Q0 -164 10 -172" stroke="#4a1a12" stroke-width="3.5" fill="none" stroke-linecap="round"/>`:o.scared?`<ellipse cx="0" cy="-170" rx="4.5" ry="6.5" fill="#5a1e1a"/>`:`<path d="M-8 -171 Q0 -169 8 -172" stroke="#4a1a12" stroke-width="3" fill="none"/>`}`;
 return `<path d="M-12 0 L-13 -40 M12 0 L13 -40" stroke="${OL}" stroke-width="11" stroke-linecap="round"/><path d="M-26 -148 Q0 -160 26 -148 L36 -30 Q0 -22 -36 -30Z" fill="${c}" ${ow(4)}/><path d="M8 -156 Q26 -150 26 -146 L36 -30 Q28 -26 18 -26 Q16 -90 8 -156Z" fill="${dk}" opacity=".5"/>`+
  (hood?`<path d="M-40 -180 Q-44 -236 0 -238 Q44 -236 40 -180 L44 -140 L-44 -140Z" fill="${hood}" ${ow(4)}/>`:"")+
  `<ellipse cx="0" cy="-190" rx="31" ry="35" fill="${sk}" ${ow(4)}/>`+(hood?`<path d="M-33 -200 Q0 -236 33 -200 Q16 -214 0 -213 Q-16 -214 -33 -200Z" fill="${shade(hood,-.12)}" ${ow(3)}/>`:o.back?`<path d="M-31 -186 Q-34 -226 0 -226 Q34 -226 31 -186 Q0 -200 -31 -186Z" fill="${hair}"/>`:`<path d="M-30 -200 Q-30 -228 0 -228 Q30 -228 30 -200 Q14 -214 0 -212 Q-16 -214 -30 -200Z" fill="${hair}" ${ow(3)}/>`)+face;}
