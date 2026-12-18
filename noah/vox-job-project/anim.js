const $$=s=>document.querySelectorAll(s);
function rp(d,per){return Math.max(1,Math.ceil(d/per))}
function idle(st,id,d,t0=0,amp=3){
  st.fromTo("#"+id+"-b",{y:0},{y:-amp,duration:1.5,ease:"sine.inOut",yoyo:true,repeat:rp(d,1.5)*1,immediateRender:false},t0);
  st.fromTo("#"+id+"-h",{rotation:-1.5,transformOrigin:"50% 100%"},{rotation:1.5,duration:2.2,ease:"sine.inOut",yoyo:true,repeat:rp(d,2.2),immediateRender:false},t0);
  for(let t=1.2+(id.length%3)*.7;t<d-.3;t+=2.6){st.to("#"+id+"-eo",{scaleY:.1,transformOrigin:"50% 50%",duration:.08,yoyo:true,repeat:1},t0+t)}
}
function armsDown(st,id,t0=0){st.set("#"+id+"-aL",{rotation:7,transformOrigin:"50% 0%"},t0);st.set("#"+id+"-aR",{rotation:-7,transformOrigin:"50% 0%"},t0)}
function flyBirds(st,ids,d,dir=1){ids.forEach((b,n)=>{st.fromTo(b,{x:-150-n*120,y:0},{x:1300+n*80,duration:d,ease:"none"},0);st.fromTo(b+" .wg",{scaleY:1,transformOrigin:"50% 100%"},{scaleY:.25,duration:.22+n*.03,ease:"sine.inOut",yoyo:true,repeat:Math.ceil(d/(.22+n*.03))*2,immediateRender:false},0)})}
function walkSheep(st,id,x1,d,t0,t1){const x0=+document.getElementById(id+"-w").dataset.x0;st.to("#"+id+"-w",{x:x1-x0,duration:t1-t0,ease:"none"},t0);st.fromTo("#"+id+" .bd",{y:0},{y:-8,duration:.28,ease:"sine.inOut",yoyo:true,repeat:Math.ceil((t1-t0)/.28)},t0)}
const A={};
A[1]=(st,d)=>{
 st.fromTo("#sun1,#sunglow1",{y:140},{y:0,duration:d*.7,ease:"power1.out"},0);
 drift(st,".cl1",120,d);sway(st,".gr1",5,1.6,0,d,.13);sway(st,"#t1a .fr, #t1b .fr",1.6,3,0,d,.5);
 ["jb1","wf1","k1a","k1b"].forEach((p,n)=>{armsDown(st,p);idle(st,p,d,n*.3)});
 swing(st,"#jb1-aR",-135,-100,.55,.6,rp(d,.55)*1);st.set("#jb1-aR",{rotation:-135},0);
 st.fromTo("#k1a-w",{y:0},{y:-20,duration:.5,ease:"sine.out",yoyo:true,repeat:rp(d,.5)},.4);st.fromTo("#k1b-w",{y:0},{y:-22,duration:.42,ease:"sine.out",yoyo:true,repeat:rp(d,.42)},.2);
 walkSheep(st,"sh1a",1450,d,0,d);walkSheep(st,"sh1b",1450,d,0,d);walkSheep(st,"sh1c",1450,d,0,d);flyBirds(st,["#b1a","#b1b","#b1c"],d);
};
A[2]=(st,d)=>{
 drift(st,".cl2",90,d);sway(st,".gr2",5,1.7,0,d,.13);sway(st,"#t2a .fr, #t2b .fr",1.5,3,0,d,.5);
 armsDown(st,"jb2");idle(st,"jb2",d,0,2);
 st.to("#jb2-aL",{rotation:140,duration:1.4,ease:"power2.inOut",transformOrigin:"50% 0%"},.6);st.to("#jb2-aR",{rotation:-140,duration:1.4,ease:"power2.inOut",transformOrigin:"50% 0%"},.6);
 st.to("#jb2-eo",{opacity:0,duration:.1},1.2);st.to("#jb2-ec",{opacity:1,duration:.1},1.2);st.to("#jb2-mh",{opacity:0,duration:.1},1.2);st.to("#jb2-ms",{opacity:1,duration:.1},1.2);
 st.to("#ry2",{rotation:30,duration:d,ease:"none",transformOrigin:"50% 50%"},0);st.fromTo("#sunglow2",{scale:.9,transformOrigin:"50% 50%"},{scale:1.15,duration:2,yoyo:true,repeat:rp(d,2),ease:"sine.inOut"},0);
 $$(".mt2").forEach((m,n)=>{st.fromTo(m,{y:0,opacity:0},{y:-260-(n%5)*40,opacity:.9,duration:2.2,ease:"sine.out",repeat:rp(d,2.2),delay:0},(n*.27)%2.2)});
};
A[3]=(st,d)=>{
 drift(st,".cl3",-260,d);sway(st,".gr3",12,.5,0,d,.07);sway(st,"#t3a .fr",5,.6,0,d,.1);st.fromTo("#t3a",{rotation:0,transformOrigin:"50% 100%"},{rotation:-9,duration:d,ease:"sine.inOut"},0);
 $$(".rn3").forEach((l,n)=>{st.fromTo(l,{y:0,opacity:.85},{y:2100,duration:.5+(n%4)*.05,ease:"none",repeat:Math.ceil(d/.5),immediateRender:true},(n*.013)%.5)});
 [1.3,3.4,5.1].forEach(t=>{st.fromTo("#bolt3",{opacity:0},{opacity:1,duration:.05,yoyo:true,repeat:3},t);st.fromTo("#flash3",{opacity:0},{opacity:.7,duration:.06,yoyo:true,repeat:3},t)});
 st.fromTo("#tn3",{rotation:0,transformOrigin:"100% 100%"},{rotation:-32,duration:1.2,ease:"power2.in"},2.6);st.fromTo("#tn3-w",{y:0},{y:35,duration:1.2,ease:"power2.in"},2.6);
 armsDown(st,"jb3");idle(st,"jb3",d,0,1.5);st.to("#jb3-aL",{rotation:115,duration:.8,transformOrigin:"50% 0%"},1);st.to("#jb3-aR",{rotation:-115,duration:.8,transformOrigin:"50% 0%"},1);
 st.fromTo("#jb3-h",{rotation:-12},{rotation:12,duration:.35,yoyo:true,repeat:rp(d,.35),transformOrigin:"50% 100%"},1.5);st.to("#jb3-mh",{opacity:0,duration:.1},1);st.to("#jb3-ms",{opacity:1,duration:.1},1);
 walkSheep(st,"sh3a",1500,d,0,2.4);walkSheep(st,"sh3b",1600,d,.4,3.0);walkSheep(st,"sh3c",1500,d,.9,3.6);
};
A[4]=(st,d)=>{
 drift(st,".cl4",60,d);
 st.set("#jb4-aL",{rotation:160,transformOrigin:"50% 0%"},0);st.set("#jb4-aR",{rotation:-160,transformOrigin:"50% 0%"},0);
 st.fromTo("#jb4-aL",{rotation:20},{rotation:160,duration:1.4,ease:"power2.inOut"},.3);st.fromTo("#jb4-aR",{rotation:-20},{rotation:-160,duration:1.4,ease:"power2.inOut"},.3);
 st.to("#jb4-h",{rotation:20,duration:1.5,ease:"power2.inOut",transformOrigin:"50% 100%"},.3);st.to("#jb4-mh",{opacity:0,duration:.1},.5);st.to("#jb4-ms",{opacity:1,duration:.1},.5);
 st.fromTo("#jb4-b",{y:0},{y:-6,duration:.22,yoyo:true,repeat:rp(d,.22)*1,ease:"sine.inOut"},1.8);
 st.to("#jb4-tr",{opacity:1,duration:.1},1.2);
 $$(".td4").forEach((t,n)=>{st.set(t,{x:510+(n%2?22:-4),y:540},0);st.fromTo(t,{y:540,opacity:0},{y:800,opacity:.9,duration:1.3,ease:"power1.in",repeat:rp(d,1.3),immediateRender:false},1.4+n*.35)});
 $$(".ds4").forEach((m,n)=>{st.fromTo(m,{x:0,opacity:0},{x:80+(n%4)*30,opacity:.6,duration:3,yoyo:true,repeat:rp(d,3)*1,ease:"sine.inOut"},(n*.2)%3)});
 
};
A[5]=(st,d)=>{
 drift(st,".cl5",50,d);armsDown(st,"jb5");idle(st,"jb5",d,0,1.5);st.set("#jb5-h",{rotation:14,transformOrigin:"50% 100%"},0);st.set("#jb5-mh",{opacity:0},0);st.set("#jb5-ms",{opacity:1},0);
 const T=[["fa",640,.2,2.0],["fb",820,.6,2.4],["fc",1000,1.0,2.8]];
 T.forEach(([id,x,t0,t1],n)=>{armsDown(st,id);idle(st,id,d,t0+n*.2,2);st.to("#"+id+"-w",{x:x-(+document.getElementById(id+"-w").dataset.x0),duration:t1-t0,ease:"power1.out"},t0);st.fromTo("#"+id+"-b",{y:0},{y:-9,duration:.3,ease:"sine.inOut",yoyo:true,repeat:Math.ceil((t1-t0)/.3)},t0)});
 // friends accuse: pointing + head shakes
 st.to("#fa-aR",{rotation:-95,duration:.5,ease:"back.out(2)",transformOrigin:"50% 0%"},3.5);st.fromTo("#fa-aR",{rotation:-95},{rotation:-70,duration:.4,yoyo:true,repeat:rp(d-4,.4),ease:"sine.inOut"},4.0);
 st.to("#fb-aL",{rotation:100,duration:.5,transformOrigin:"50% 0%"},4.0);st.fromTo("#fb-aL",{rotation:100},{rotation:70,duration:.45,yoyo:true,repeat:rp(d-4.5,.45),ease:"sine.inOut"},4.5);
 st.fromTo("#fc-h",{rotation:-10},{rotation:10,duration:.5,yoyo:true,repeat:rp(d-3.5,.5),ease:"sine.inOut",transformOrigin:"50% 100%"},3.5);
 st.fromTo("#fa-h",{rotation:-6},{rotation:6,duration:.4,yoyo:true,repeat:rp(d-3.5,.4),ease:"sine.inOut",transformOrigin:"50% 100%"},3.6);
 
};
A[6]=(st,d)=>{
 drift(st,".cl6",-90,d);sway(st,".gr6",4,1.8,0,d,.13);sway(st,"#t6 .fr",1.5,3,0,d,.5);
 armsDown(st,"jb6");idle(st,"jb6",d,0,2);
 st.to("#skb6",{opacity:1,duration:d*.55,ease:"power1.inOut"},.8);st.to("#beam6 polygon",{opacity:.35,duration:d*.5,ease:"power1.inOut"},1.5);
 st.to("#jb6-h",{rotation:-10,duration:1,transformOrigin:"50% 100%"},.8);st.to("#jb6-aL",{rotation:70,duration:1.2,ease:"power2.out",transformOrigin:"50% 0%"},2.2);st.to("#jb6-aR",{rotation:-70,duration:1.2,ease:"power2.out",transformOrigin:"50% 0%"},2.2);
 st.to("#jb6-pl,#jb6-pr",{y:-2,duration:.6},1);st.to("#jb6-mh",{opacity:0,duration:.1},2);st.to("#jb6-ms",{opacity:1,duration:.1},2);
 st.fromTo("#sunglow6",{scale:.8,transformOrigin:"50% 50%"},{scale:1.2,duration:d,ease:"sine.inOut"},0);
 $$(".mt6").forEach((m,n)=>{st.fromTo(m,{y:0,opacity:0},{y:-240-(n%5)*30,opacity:.9,duration:2.4,ease:"sine.out",repeat:rp(d,2.4),immediateRender:false},2+(n*.25)%2.4)});
};
A[7]=(st,d)=>{
 $$(".wh7").forEach((e,n)=>{st.fromTo(e,{x:-30-n*2},{x:30+n*2,duration:.45+n*.015,ease:"sine.inOut",yoyo:true,repeat:Math.ceil(4/(.45+n*.015)),immediateRender:false},0)});
 st.fromTo("#whirl7",{x:-60},{x:60,duration:4,ease:"sine.inOut"},0);drift(st,".cl7",-200,5);
 st.to("#pA7",{opacity:0,duration:.8},3.6);st.to("#pB7",{opacity:1,duration:.8},3.6);st.to("#pB7",{opacity:0,duration:.6},5.6);
 $$(".st7").forEach((s,n)=>{st.fromTo(s,{opacity:.15},{opacity:1,duration:.5+(n%4)*.2,yoyo:true,repeat:rp(3,.5)*2,ease:"sine.inOut"},3.6+(n*.03)%.5)});
 st.fromTo("#moon7",{y:40},{y:0,duration:2,ease:"none"},3.6);
 st.to("#pC7",{opacity:1,duration:.6},5.5);st.to("#pC7",{opacity:0,duration:.6},6.9);
 st.fromTo("#mt7a",{y:340},{y:0,duration:1.2,ease:"power2.out"},5.5);st.fromTo("#mt7b",{y:420},{y:0,duration:1.4,ease:"power2.out"},5.5);st.fromTo("#mt7c",{y:300},{y:0,duration:1.2,ease:"power2.out"},5.7);
 st.to("#pD7",{opacity:1,duration:.7},6.8);
 $$(".wv7").forEach((w,n)=>{st.fromTo(w,{x:0},{x:150*(n%2?1:-1),duration:1.6+n*.12,ease:"sine.inOut",yoyo:true,repeat:rp(d,1.6)},0)});
 armsDown(st,"jb7");idle(st,"jb7",d,0,1);st.to("#jb7-h",{rotation:-12,duration:1,transformOrigin:"50% 100%"},.6);
 st.fromTo("#jb7-aR",{rotation:-7},{rotation:-60,duration:1,transformOrigin:"50% 0%"},4.5);
};
A[8]=(st,d)=>{
 drift(st,".cl8",70,d);sway(st,".gr8",4,1.8,0,d,.13);armsDown(st,"jb8");idle(st,"jb8",d,0,1.5);
 st.to("#jb8-aL",{rotation:-28,duration:1,ease:"power2.inOut",transformOrigin:"50% 0%"},.5);st.to("#jb8-aR",{rotation:28,duration:1,ease:"power2.inOut",transformOrigin:"50% 0%"},.5);
 st.to("#jb8-b",{rotation:14,duration:1.4,ease:"power2.inOut",transformOrigin:"50% 100%"},.8);st.to("#jb8-h",{rotation:28,duration:1.4,ease:"power2.inOut",transformOrigin:"50% 100%"},.8);
 st.to("#jb8-eo",{opacity:0,duration:.1},1.4);st.to("#jb8-ec",{opacity:1,duration:.1},1.4);
 st.to("#ry8",{rotation:30,duration:d,ease:"none",transformOrigin:"50% 50%"},0);st.fromTo("#sunglow8",{scale:.9,transformOrigin:"50% 50%"},{scale:1.2,duration:2.5,yoyo:true,repeat:rp(d,2.5),ease:"sine.inOut"},0);
 $$(".mt8").forEach((m,n)=>{st.fromTo(m,{y:0,opacity:0},{y:-240,opacity:.9,duration:2.2,ease:"sine.out",repeat:rp(d,2.2),immediateRender:false},(n*.25)%2.2)});
};
A[9]=(st,d)=>{
 drift(st,".cl9",100,d);sway(st,".gr9",5,1.6,0,d,.12);sway(st,"#t9a .fr,#t9b .fr",1.5,3,0,d,.5);
 st.to("#rb9",{opacity:1,duration:2.2,ease:"power1.inOut"},.4);
 ["jb9","wf9","k9a","k9b","k9c"].forEach((p,n)=>{armsDown(st,p);idle(st,p,d,n*.25)});
 st.fromTo("#jb9-aR",{rotation:-110},{rotation:-80,duration:.6,yoyo:true,repeat:rp(d,.6),ease:"sine.inOut",transformOrigin:"50% 0%"},.5);
 [["k9a",925],["k9b",935],["k9c",930]].forEach(([id,y],n)=>{st.fromTo("#"+id+"-w",{y:0},{y:-26,duration:.38+n*.05,yoyo:true,repeat:rp(d,.4),ease:"sine.out"},.2*n)});
 walkSheep(st,"sh9a",450,d,0,d);walkSheep(st,"sh9b",780,d,0,d);walkSheep(st,"sh9c",620,d,0,d);walkSheep(st,"sh9d",640,d,0,d);walkSheep(st,"sh9e",520,d,0,d);
 flyBirds(st,["#b9a","#b9b","#b9c"],d);
};
A[10]=(st,d)=>{
 st.fromTo("#sun10,#sunglow10",{y:0},{y:130,duration:d,ease:"power1.in"},0);
 $$(".st10").forEach((s,n)=>{st.fromTo(s,{opacity:0},{opacity:.9,duration:2+(n%3),ease:"sine.inOut"},1+(n*.12)%3)});
 sway(st,".gr10",4,1.8,0,d,.12);["jb10","wf10","k10a","k10b"].forEach((p,n)=>{armsDown(st,p);idle(st,p,d,n*.3,2)});
 st.to("#jb10-aR",{rotation:-30,duration:1,transformOrigin:"50% 0%"},1);
 walkSheep(st,"sh10a",360,d,0,d);walkSheep(st,"sh10b",720,d,0,d);flyBirds(st,["#b10"],d);
 
};
