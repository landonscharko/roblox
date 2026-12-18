import subprocess, random
ND=[float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0","assets/n%d.mp3"%i]).decode()) for i in range(1,7)]
D=[round(n+0.7+0.9,2) for n in ND]; D[5]=round(ND[5]+0.7+1.6,2)
S=[0]
for d in D[:-1]: S.append(round(S[-1]+d,2))
TOT=round(sum(D),2)
caps=["Long ago, a man named<br>Bartimaeus sat by the<br>road in Jericho.<br>He could not see.",
"One day, he heard that<br>Jesus was walking by.<br>“Jesus, please<br>help me!” he called.",
"Jesus stopped. “Bring<br>him to me,” he said.<br>“What would you like<br>me to do for you?”",
"“Lord, I want to see,”<br>said Bartimaeus. Jesus<br>touched his eyes and<br>said, “Your faith has<br>made you well.”",
"Right away, Bartimaeus<br>could see! He saw the<br>blue sky, the green<br>trees, and the kind<br>face of Jesus.",
"Bartimaeus jumped for<br>joy and thanked God.<br>He followed Jesus down<br>the road, happy<br>and free."]
# shots per scene: (origin css, end scale, drift x, drift y); a=wide push, b/c=close-ups
FOC=[
 [("50% 50%",1.12,-14,-8),("20% 30%",2.0,10,-6),("80% 45%",1.9,-14,0)],
 [("50% 50%",1.12,12,-6),("42% 28%",1.9,-8,-8),("66% 36%",2.4,-6,0)],
 [("50% 50%",1.12,-10,-8),("50% 26%",2.1,6,-6),("62% 44%",2.0,-8,-4)],
 [("50% 50%",1.12,10,-6),("56% 38%",2.1,-8,-6),("66% 16%",2.1,-6,4)],
 [("30% 36%",1.9,8,-6),("76% 17%",2.0,-6,0),("50% 50%",1.1,-10,-6)],
 [("50% 50%",1.12,-10,-6),("62% 38%",1.9,-10,0),("62% 10%",1.7,8,6)],
]
random.seed(7)
def motes(n,gold=True):
    o=''
    for k in range(n):
        o+='<i class="m" style="left:%dpx;top:%dpx;width:%dpx;height:%dpx"></i>'%(random.randint(0,1060),random.randint(300,1500),sz:=random.randint(5,12),sz)
    return o
MOTES=[motes(12) for _ in range(6)]
head=open("head.txt").read()
h=head%(TOT,TOT)
for i in range(6):
    h+='<audio id="nar%d" src="assets/n%d.mp3" data-start="%s" data-duration="%s" data-track-index="%d" data-volume="1"></audio>\n'%(i+1,i+1,round(S[i]+0.7,2),round(ND[i]-0.03,2),10+i)
for i in range(6):
    extra=''
    if i==0: extra='<div class="title" id="title1"><h1>Jesus Heals<br>a Blind Man</h1><p>A Bible story for kids</p></div>'
    if i==5: extra='<div class="end" id="end">The End</div>'
    pics=''.join('<img class="pic" id="p%d%s" src="assets/s%d.jpg" style="transform-origin:%s" />'%(i+1,k,i+1,FOC[i][j][0]) for j,k in enumerate("abc"))
    h+='<div id="s%d" class="scene clip" data-start="%s" data-duration="%s" data-track-index="0">%s<div class="rays" id="rays%d"></div><div class="fx" id="fx%d">%s</div><div class="vig"></div>%s<div class="cap" id="cap%d">%s</div></div>\n'%(i+1,S[i],D[i],pics,i+1,i+1,MOTES[i],extra,i+1,caps[i])
h+='''</div>
<script>
window.__timelines = window.__timelines || {};
const tl = gsap.timeline({ paused: true });
const S=%s, D=%s;
const FOC=%s;
const subs=[];
for(let i=0;i<6;i++){ const st=gsap.timeline(); subs.push(st); tl.add(st,S[i]); st.timeScale(6/D[i]); }
const T=[[0,2.3],[2.0,4.3],[4.0,6.0]];
subs.forEach((st,i)=>{
  const sc="#s"+(i+1);
  if(i>0) st.from(sc,{opacity:0,duration:.5},0);
  st.to(sc,{opacity:0,duration:.5},5.5);
  ["a","b","c"].forEach((k,j)=>{
    const p="#p"+(i+1)+k, f=FOC[i][j], t0=T[j][0], t1=T[j][1];
    const startScale = j==0?1.0:1.0+(f[1]-1)*0.55;
    if(j>0){ st.set(p,{opacity:0},0); st.to(p,{opacity:1,duration:.35,ease:"power1.out"},t0); }
    if(j<2) st.to(p,{opacity:0,duration:.01},t1+.35);
    st.fromTo(p,{scale:startScale,x:0,y:0,rotation:0},{scale:f[1],x:f[2],y:f[3],rotation:(j%%2?0.5:-0.5),duration:(t1-t0)+.4,ease:"sine.inOut",immediateRender:false},t0);
  });
  // floating dust / light motes drifting up
  document.querySelectorAll("#fx"+(i+1)+" .m").forEach((m,n)=>{
    st.fromTo(m,{y:0,x:0,opacity:0},{y:-(120+(n*37)%%260),x:((n%%2)?1:-1)*(20+(n*13)%%50),opacity:.0,duration:6,ease:"none",keyframes:undefined},0);
    st.to(m,{opacity:.85,duration:1.2,yoyo:true,repeat:1,ease:"sine.inOut"},(n*0.19)%%3);
  });
  // sweeping light rays
  st.fromTo("#rays"+(i+1),{x:-500,opacity:.0},{x:500,opacity:.5,duration:6,ease:"sine.inOut"},0);
  st.from("#cap"+(i+1),{y:60,opacity:0,duration:.6,ease:"power3.out"},.3);
});
// scene 5: the miracle - sight returns (dim, soft, grey -> bright and sharp) with a flash
(function(){ const st=subs[4];
  st.fromTo("#p5a,#p5b,#p5c",{filter:"blur(16px) brightness(.45) saturate(.1)"},{filter:"blur(0px) brightness(1) saturate(1.15)",duration:1.6,ease:"power2.out"},.2);
  st.fromTo("#flash5",{opacity:0},{opacity:.85,duration:.25,yoyo:true,repeat:1,ease:"power2.inOut"},1.0);
})();
// scene 6: sparkles of joy
(function(){ const st=subs[5];
  document.querySelectorAll("#fx6 .m").forEach((m,n)=>{ st.fromTo(m,{scale:0.4},{scale:2.2,duration:2,yoyo:true,repeat:2,ease:"sine.inOut"},(n*0.1)%%2); });
})();
subs[0].to("#title1",{opacity:0,duration:.5},4.0);
subs[5].to("#end",{opacity:1,duration:.6},3.2);
window.__timelines["main"] = tl;
tl.seek(0);
</script></body></html>'''%(S,D,__import__('json').dumps(FOC))
h=h.replace('<div class="fx" id="fx5">','<div class="flash" id="flash5"></div><div class="fx" id="fx5">')
open("index.html","w").write(h)
print(S,D,TOT)
