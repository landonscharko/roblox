// ===== FX v1: ambience, light, grading, weather (deterministic: no Math.random) =====
// Every effect returns {svg, js} or a string. W,H are the frame size, set by compose.js.
const FXR=(seed)=>{let s=seed>>>0||1;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}};

// background name -> default ambience and light; a shot can override with amb:"..." and light:"..."
const AMB_AUTO={storm:"rain",night:"stars",nightshore:"stars",egypt:"dust",desert:"dust",brick:"dust",road:"dust",midian:"dust",horeb:"dust",
  map:"none",burst:"sparkle",dawn:"motes",shore:"motes",nile:"motes",village:"motes",palace:"motes",throne:"motes",field:"motes",pit:"dust",prison:"dust",store:"dust",dry:"dust",hills:"motes"};
const LIGHT_AUTO={storm:"cool",night:"night",nightshore:"night",burst:"holy",dawn:"warm",egypt:"warm",desert:"warm",brick:"warm",road:"warm",midian:"warm",horeb:"warm",prison:"cool",pit:"dusk",map:"none"};

const FX={
  // drifting light motes / dust / embers / sparkles in front of the scene (depth layer)
  particles(kind,id,seed){
    const r=FXR(seed*7919+13),cfg={motes:{n:22,c:"#fff8dc",r:[2,5],op:.55},dust:{n:26,c:"#f3d9a6",r:[2,6],op:.5},embers:{n:20,c:"#ffb347",r:[2,5],op:.8},sparkle:{n:18,c:"#ffffff",r:[3,7],op:.85},snow:{n:40,c:"#ffffff",r:[3,7],op:.9},stars:{n:0}}[kind];
    if(!cfg||!cfg.n)return "";
    let o=`<g id="pt${id}" class="ptl">`;
    for(let i=0;i<cfg.n;i++){const x=r()*W,y=r()*H,rr=cfg.r[0]+r()*(cfg.r[1]-cfg.r[0]);
      o+=kind==="sparkle"?`<path class="pp" d="M${x} ${y-rr*2} L${x+rr*.5} ${y-rr*.5} L${x+rr*2} ${y} L${x+rr*.5} ${y+rr*.5} L${x} ${y+rr*2} L${x-rr*.5} ${y+rr*.5} L${x-rr*2} ${y} L${x-rr*.5} ${y-rr*.5}Z" fill="${cfg.c}" opacity="${(cfg.op*(.5+r()*.5)).toFixed(2)}"/>`
        :`<circle class="pp" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${rr.toFixed(1)}" fill="${cfg.c}" opacity="${(cfg.op*(.4+r()*.6)).toFixed(2)}"/>`}
    return o+"</g>"},
  particlesJs(kind,id,t0,d,seed){
    if(kind==="none"||kind==="stars"||kind==="rain")return "";
    const r=FXR(seed*31+7),dur=(d+OV+.1).toFixed(2);
    const dx={motes:40,dust:160,embers:30,sparkle:0,snow:-30}[kind]||0,dy={motes:-60,dust:-20,embers:-260,sparkle:0,snow:300}[kind]||0;
    let js=`tl.fromTo("#pt${id}",{x:0,y:0},{x:${dx},y:${dy},duration:${dur},ease:"none",immediateRender:false},${RN(t0)});`;
    if(kind==="sparkle")js+=`tl.fromTo("#pt${id} .pp",{scale:.2,transformOrigin:"50% 50%"},{scale:1.2,duration:.5,yoyo:true,repeat:${Math.ceil((d+OV)/.5)},stagger:{each:.11,from:"start"},ease:"sine.inOut",immediateRender:false},${RN(t0)});`;
    else js+=`tl.fromTo("#pt${id} .pp",{y:0},{y:${kind==="embers"?-40:14},duration:1.3,yoyo:true,repeat:${Math.ceil((d+OV)/1.3)},stagger:{each:.09,from:"center"},ease:"sine.inOut",immediateRender:false},${RN(t0)});`;
    return js},
  // twinkling stars (night)
  starsJs(id,t0,d){return `tl.fromTo("#sh${id} .stz, #sh${id} circle[r='3']",{opacity:1},{opacity:.35,duration:.7,yoyo:true,repeat:${Math.ceil((d+OV)/.7)},stagger:{each:.13,from:"edges"},ease:"sine.inOut",immediateRender:false},${RN(t0)});`},
  // god rays that slowly turn (holy moments, burning bush, sunrise)
  rays(id,x,y,len,c="#fff6c8",op=.22,n=9){let o=`<g id="gr${id}" opacity="${op}" style="mix-blend-mode:screen">`;for(let i=0;i<n;i++){const a=i*(360/n);o+=`<path transform="translate(${x},${y}) rotate(${a})" d="M-30 0 L30 0 L${len*.22} ${len} L${-len*.22} ${len}Z" fill="${c}"/>`}return o+"</g>"},
  raysJs(id,x,y,t0,d){return `tl.fromTo("#gr${id}",{rotation:0,svgOrigin:"${x} ${y}"},{rotation:14,duration:${RN(d+OV)},ease:"none",immediateRender:false},${RN(t0)});tl.fromTo("#gr${id}",{opacity:.12},{opacity:.3,duration:1.4,yoyo:true,repeat:${Math.ceil((d+OV)/1.4)},ease:"sine.inOut",immediateRender:false},${RN(t0)});`},
  // low fog bands that drift (night, sea, mountains)
  fog(id,y,c="#ffffff",op=.16){let o=`<g id="fg${id}" opacity="${op}">`;for(let i=0;i<3;i++)o+=`<ellipse cx="${W*(.2+i*.35)}" cy="${y+i*40}" rx="${W*.45}" ry="${60+i*20}" fill="${c}" filter="url(#soft)"/>`;return o+"</g>"},
  fogJs(id,t0,d){return `tl.fromTo("#fg${id}",{x:-60},{x:60,duration:${RN(d+OV)},ease:"sine.inOut",immediateRender:false},${RN(t0)});`},
  // rising smoke puffs (fires, altars, battlefields)
  smoke(id,x,y,s=1,c="#8a8a8a"){let o=`<g id="sm${id}" transform="translate(${x},${y}) scale(${s})">`;for(let i=0;i<6;i++)o+=`<circle class="sp" cx="${(i%2?14:-10)}" cy="0" r="${34+i*6}" fill="${c}" opacity=".0"/>`;return o+"</g>"},
  smokeJs(id,t0,d){return `tl.fromTo("#sm${id} .sp",{y:0,scale:.4,opacity:.55,transformOrigin:"50% 50%"},{y:-420,scale:1.8,opacity:0,duration:2.4,stagger:{each:.4,repeat:${Math.ceil((d+OV)/2.4)}},ease:"power1.out",immediateRender:false},${RN(t0)});`},
  // colour grade + light: a soft-light wash and a soft top light; "toNight" animates a day-to-night change over the shot
  GRADES:{warm:["#ffb36b",.22,"soft-light"],cool:["#3a5aa8",.28,"soft-light"],night:["#1a2a6c",.32,"multiply"],holy:["#fff1b8",.16,"screen"],dusk:["#b0507a",.2,"soft-light"],none:null},
  grade(id,light){const g=FX.GRADES[light];if(!g)return "";return `<rect id="gd${id}" x="-800" y="-800" width="${W+1600}" height="${H+1600}" fill="${g[0]}" opacity="${g[1]}" style="mix-blend-mode:${g[2]};pointer-events:none"/>`},
  toNight(id){return `<rect id="tn${id}" x="-800" y="-800" width="${W+1600}" height="${H+1600}" fill="#0d1640" opacity="0" style="mix-blend-mode:multiply"/>`},
  toNightJs(id,t0,d){return `tl.fromTo("#tn${id}",{opacity:0},{opacity:.62,duration:${RN(d*.8)},ease:"power1.inOut",immediateRender:false},${RN(t0+d*.1)});`},
  // lightning flash (pairs with a "boom" event)
  lightningJs(t){return `tl.fromTo("#flash",{opacity:.85},{opacity:0,duration:.08,ease:"none",immediateRender:false},${RN(t)});tl.fromTo("#flash",{opacity:.6},{opacity:0,duration:.35,ease:"none",immediateRender:false},${RN(t+.14)});`},
};
