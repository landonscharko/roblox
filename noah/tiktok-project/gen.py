D=[9.5,9.8,9.0,12.5,9.5,10.0]; S=[0]
for d in D[:-1]: S.append(round(S[-1]+d,2))
TOT=round(sum(D),2)
ND=[8.08,8.52,7.76,11.0,8.08,7.63]
caps=["Long ago, Noah<br>loved God and tried<br>to do what was right.",
"God said, “Noah,<br>build a great big boat!”<br>So Noah built the ark.",
"Two by two, all the<br>animals came, big ones<br>and small ones too!",
"It rained for<br>forty days. But God<br>kept Noah and the<br>animals safe.",
"Then Noah sent out<br>a little dove. It came<br>back with an olive<br>leaf. Dry land was near!",
"God made a beautiful<br>rainbow and promised,<br>“I will always take<br>care of you.”"]
h='''<!doctype html>
<html lang="en"><head><meta charset="UTF-8" /><meta name="viewport" content="width=1080, height=1920" />
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden;background:#000;font-family:"Trebuchet MS",Verdana,sans-serif}
#root{position:relative;width:1080px;height:1920px;overflow:hidden}
.scene{position:absolute;inset:0;overflow:hidden;background:#000}
.pic{position:absolute;left:-54px;top:-96px;width:1188px;height:2112px;object-fit:cover}
.cap{position:absolute;left:120px;right:300px;bottom:672px;padding:22px 24px;border-radius:30px;background:rgba(0,0,0,.58);color:#fff;font-size:48px;font-weight:800;line-height:1.28;text-align:center;text-shadow:0 2px 6px rgba(0,0,0,.6)}
.title{position:absolute;left:450px;right:192px;top:290px;padding:20px 12px 24px;border-radius:44px;background:rgba(20,30,60,.58);text-align:center;color:#fff}
.title h1{font-size:60px;line-height:1.05;font-weight:900;white-space:nowrap;text-shadow:0 6px 10px rgba(0,0,0,.5)}
.title p{font-size:30px;font-weight:700;margin-top:10px}
.end{position:absolute;left:200px;right:340px;top:330px;border-radius:44px;background:rgba(20,30,60,.6);padding:10px 0 20px;text-align:center;color:#fff;font-size:120px;font-weight:900;text-shadow:0 6px 14px rgba(0,0,0,.65);opacity:0}
.rain{position:absolute;width:3px;height:80px;background:rgba(210,225,255,.55);border-radius:2px;transform:rotate(12deg)}
</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="%s" data-width="1080" data-height="1920">
<audio id="music" src="assets/music.wav" data-start="0" data-duration="%s" data-track-index="9" data-volume="0.14"></audio>
'''%(TOT,TOT)
for i in range(6):
    h+='<audio id="nar%d" src="assets/n%d.mp3" data-start="%s" data-duration="%s" data-track-index="%d" data-volume="1"></audio>\n'%(i+1,i+1,round(S[i]+0.7,2),ND[i],10+i)
for i in range(6):
    extra=''
    if i==0: extra='<div class="title" id="title1"><h1>Noah’s Ark</h1><p>A Bible story for kids</p></div>'
    if i==3: extra='<div id="rainbox" class="scene" style="background:none"></div>'
    if i==5: extra='<div class="end" id="end">The End</div>'
    h+='<div id="s%d" class="scene clip" data-start="%s" data-duration="%s" data-track-index="0"><img class="pic" id="p%d" src="assets/s%d.jpg" />%s<div class="cap" id="cap%d">%s</div></div>\n'%(i+1,S[i],D[i],i+1,i+1,extra,i+1,caps[i])
h+='''</div>
<script>
window.__timelines = window.__timelines || {};
const tl = gsap.timeline({ paused: true });
const S=%s, D=%s;
const subs=[];
for(let i=0;i<6;i++){ const st=gsap.timeline(); subs.push(st); tl.add(st,S[i]); st.timeScale(6/D[i]); }
const moves=[
 {from:{scale:1.0,x:0,y:0},to:{scale:1.1,x:-20,y:-10}},
 {from:{scale:1.1,x:-20,y:0},to:{scale:1.0,x:15,y:0}},
 {from:{scale:1.0,x:20,y:0},to:{scale:1.1,x:-20,y:-10}},
 {from:{scale:1.1,x:0,y:0},to:{scale:1.0,x:0,y:0}},
 {from:{scale:1.0,x:15,y:0},to:{scale:1.1,x:-15,y:-10}},
 {from:{scale:1.1,x:0,y:-10},to:{scale:1.0,x:0,y:0}}
];
subs.forEach((st,i)=>{
  if(i>0) st.from("#s"+(i+1),{opacity:0,duration:.5},0);
  st.to("#s"+(i+1),{opacity:0,duration:.5},5.5);
  st.fromTo("#p"+(i+1),moves[i].from,Object.assign({duration:6,ease:"none"},moves[i].to),0);
  st.from("#cap"+(i+1),{y:60,opacity:0,duration:.6,ease:"power3.out"},.3);
});
subs[0].to("#title1",{opacity:0,duration:.5},4.0);
const rb=document.getElementById("rainbox");
for(let i=0;i<40;i++){const d=document.createElement("div");d.className="rain";d.style.left=((i*97)%%1140-30)+"px";d.style.top="-100px";rb.appendChild(d);
 subs[3].fromTo(d,{y:-100,x:0},{y:2050,x:-260,duration:1.1,repeat:5,ease:"none"},(i%%10)*.1);}
subs[5].to("#end",{opacity:1,duration:.6},3.2);
window.__timelines["main"] = tl;
tl.seek(0);
</script></body></html>'''%(S,D)
open("index.html","w").write(h)
