// ===== PRELUDE: story timing + shared shot helpers (loaded before the story's shots) =====
// Globals set by build.js before this file: fs, path, STORY (story dir), CFG (config.json), W, H, FMT, FPS
const TM=JSON.parse(fs.readFileSync(path.join(STORY,"tm.json"))),SENT=JSON.parse(fs.readFileSync(path.join(STORY,"lines.json")));
TOON=CFG.style==="toon";
const GS=TM.groups||TM.timings.map(t=>t[0]),NG=GS.length;
const LEAD=CFG.lead??.35,TAIL=CFG.tail??1.6,total=LEAD+TM.total+TAIL,NS=SENT.length,OV=CFG.overlap??.26;
const ST=i=>i===0?0:LEAD+GS[i],EN=i=>i===NG-1?total:LEAD+GS[i+1];
const RN=n=>Math.round(n*100)/100;
const EV={whoosh:[],glitch:[],pop:[],shutter:[],tick:[],ding:[],boom:[],type:[],swoosh:[],splash:[],wind:[],crowd:[],step:[],hit:[],thunder:[],riser:[]};
const SH=[];
// add(beat,f0,f1,shot): a shot covering fraction f0..f1 of narration beat `beat`
const add=(i,f0,f1,o)=>SH.push([i,f0,f1,o]);
// B(beat,[shots]): split a beat across shots by weight w; first shot gets a transition
const B=(i,shots)=>{const tw=shots.reduce((a,s)=>a+(s.w||1),0);let acc=0;shots.forEach((s,k)=>{const f0=acc/tw;acc+=(s.w||1);SH.push([i,f0,acc/tw,Object.assign({tr:k===0?(i%3===1?"zoom":"whip"):"cut"},s)])})};
// --- camera presets (cam:{s0,s1,x0,x1,y0,y1,ox,oy}); origin defaults to frame centre
const W_=(z=1.08)=>({s0:1,s1:z});
const PU=(ox,oy,z=1.28)=>({s0:1.04,s1:z,ox,oy});
const CL=(ox,oy,z=1.75)=>({s0:z,s1:z+.12,ox,oy});
const PN=(a=140,z=1.15)=>({s0:z,s1:z,x0:a,x1:-a});
const PO=(ox,oy,z=1.4)=>({s0:z,s1:1.03,ox:ox??W/2,oy:oy??H/2});
const HY=(s,y)=>y-304*s;
// --- effect snippets (return timeline JS)
const sh=(id,t0,n=6,amp=14)=>{let s="";for(let i=0;i<n;i++)s+=`tl.to("#shk${id}",{x:${i%2?amp:-amp},y:${(i%3-1)*amp*.6},duration:.04,ease:"none"},${RN(t0+i*.04)});`;return s+`tl.to("#shk${id}",{x:0,y:0,duration:.05},${RN(t0+n*.04)});`};
const pop=(sel,t,s0=0)=>`tl.fromTo("${sel}",{scale:${s0},opacity:0,transformOrigin:"50% 50%"},{scale:1,opacity:1,duration:.32,ease:"back.out(3)",immediateRender:false},${RN(t)});`;
const RP=(d,per=.3)=>Math.ceil((d+OV)/per);
const bob=(id,t0,d)=>`tl.fromTo("#sh${id} .mb",{y:0},{y:-9,duration:.3,yoyo:true,repeat:${RP(d)},stagger:{each:.05,from:"edges"},ease:"sine.inOut",immediateRender:false},${RN(t0)});`;
const mv=(sel,t0,d,x0,x1,y0=0,y1=0,ease="none")=>`tl.fromTo("${sel}",{x:${x0},y:${y0}},{x:${x1},y:${y1},duration:${RN(d+OV)},ease:"${ease}",immediateRender:false},${RN(t0)});`;
const flick=(id,t0,d)=>`tl.fromTo("#sh${id} .fl",{scaleY:1,transformOrigin:"50% 100%"},{scaleY:1.25,duration:.18,yoyo:true,repeat:${RP(d,.18)},stagger:.05,ease:"sine.inOut",immediateRender:false},${RN(t0)});`;
const ripple=(id,t0,d)=>`tl.fromTo("#sh${id} .rp",{x:0},{x:-60,duration:1.2,yoyo:true,repeat:${RP(d,1.2)},ease:"sine.inOut",immediateRender:false},${RN(t0)});`;
const sway=(sel,t0,d,deg=3,o)=>`tl.fromTo("${sel}",{rotation:${-deg},svgOrigin:"${o||(W/2+" "+H*.83)}"},{rotation:${deg},duration:.9,yoyo:true,repeat:${RP(d,.9)},ease:"sine.inOut",immediateRender:false},${RN(t0)});`;
const flash=(t,o=.8)=>`tl.fromTo("#flash",{opacity:${o}},{opacity:0,duration:.35,ease:"none",immediateRender:false},${RN(t)});`;
const pull=(id,j,t,dy,d=.6,ease="power2.out")=>`tl.fromTo("#m${id}x${j}-w",{y:0},{y:${dy},duration:${d},ease:"${ease}",immediateRender:false},${RN(t)});`;
const slide=(id,j,t,dx,d)=>`tl.fromTo("#m${id}x${j}-w",{x:0},{x:${dx},duration:${RN(d)},ease:"none",immediateRender:false},${RN(t)});`;
const DARK=(o=.55)=>`<rect x="-800" y="-800" width="${W+1600}" height="${H+1600}" fill="#0a0f2e" opacity="${o}"/>`;
