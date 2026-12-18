import subprocess, json
ORIG=[1,3,5,6,9]                       # beat -> original Job scene (keeps its art + animation ids)
Y0=[340,360,380,262,330]               # crop window top per beat (viewBox 1080x680)
ND=[float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0","assets/n%d.mp3"%i]).decode()) for i in range(1,6)]
D=[round(n+0.4,2) for n in ND]; D[4]=round(ND[4]+1.3,2)
S=[0]
for d in D[:-1]: S.append(round(S[-1]+d,2))
TOT=round(sum(D),2)
KICK=["Part 1 · The good life","Part 2 · The storm","Part 3 · The friends","Part 4 · The choice","Part 5 · The ending"]
WORD=["THE LAND OF UZ","ONE STORM","BLAMED","STILL TRUSTING","DOUBLE"]
# caption chunks (text, start, end) in seconds from narration start - from ElevenLabs word timings
CAP=[[("Job had everything.",0,1.95),("A big family,",2.05,3.5),("thousands of sheep,",3.5,4.95),("and a quiet life<br>in the land of Uz.",4.95,7.4)],
[("But in a single day,",0,1.75),("a terrible storm",1.75,3.15),("took everything<br>he owned.",3.15,5.05)],
[("His friends came<br>to comfort him.",0,2.3),("Then they started<br>blaming him.",2.35,4.5),("“Job,” they said,",4.6,5.9),("“you must have done<br>something wrong.”",6.1,8.1)],
[("Job had no answers.",0,2.2),("But he said something<br>surprising:",2.4,4.4),("“I will still<br>trust You.”",4.7,6.6)],
[("In the end,<br>God gave him double.",0,2.8),("Job learned that trust",2.85,4.4),("does not need<br>every answer.",4.45,6.5)]]
h=open("head.txt").read()
h=h.replace('width=1080, height=1920','width=1920, height=1080').replace('width:1080px;height:1920px','width:1920px;height:1080px')
h=h.replace('#root{position:relative;width:1080px;height:1920px','#root{position:relative;width:1920px;height:1080px')
h=h.replace('.art svg{position:absolute;left:0;top:0;width:1080px;height:1920px}','')
h=h.replace('background:#000;font-family','background:#f1e8d4;font-family')
css='''
.scene{background:#f1e8d4}
.ht{position:absolute;border-radius:50%;background:radial-gradient(circle,rgba(192,57,43,.55) 3px,transparent 3.6px) 0 0/22px 22px}
.acc{position:absolute;border-radius:50%;background:#C0392B}
.tri{position:absolute;width:0;height:0;border-left:70px solid transparent;border-right:70px solid transparent;border-bottom:120px solid #C0392B}
.kick{position:absolute;left:240px;top:44px;font:900 30px/1 Oswald,"Trebuchet MS",sans-serif;letter-spacing:5px;text-transform:uppercase;color:#C0392B}
.kick b{color:#1a1a1a}
.panel{position:absolute;left:240px;top:110px;width:1440px;height:907px;border:14px solid #fffdf6;box-shadow:10px 14px 0 rgba(0,0,0,.18),0 24px 40px rgba(0,0,0,.25);transform:rotate(-.7deg);overflow:hidden;background:#cdbf9f}
.panel svg{position:absolute;left:0;top:0;width:1440px;height:907px}
.panel svg g[id$="-w"]{filter:drop-shadow(4px 0 0 #fffdf6) drop-shadow(-4px 0 0 #fffdf6) drop-shadow(0 4px 0 #fffdf6) drop-shadow(0 -4px 0 #fffdf6) drop-shadow(5px 8px 5px rgba(0,0,0,.28))}
.tape{position:absolute;width:190px;height:52px;background:rgba(235,214,140,.82);box-shadow:0 2px 4px rgba(0,0,0,.2)}
.word{position:absolute;left:300px;top:150px;padding:10px 28px 12px;background:#C0392B;color:#fffdf6;font:900 78px/1 Oswald,"Trebuchet MS",sans-serif;letter-spacing:3px;text-transform:uppercase;transform:rotate(-2deg);box-shadow:6px 8px 0 rgba(0,0,0,.25);opacity:0}
.cap{position:absolute;left:300px;width:1320px;top:830px;height:150px;display:flex;align-items:center;justify-content:center;text-align:center;font:900 60px/1.12 Oswald,"Trebuchet MS",sans-serif;color:#fff;-webkit-text-stroke:11px #000;paint-order:stroke fill;text-shadow:0 5px 0 #000;opacity:0}
</style></head><body>'''
h=h.replace('</style></head><body>',css)
h+='<div id="root" data-composition-id="main" data-start="0" data-duration="%s" data-width="1920" data-height="1080">\n'%TOT
h+='<audio id="music" src="assets/music.wav" data-start="0" data-duration="%s" data-track-index="9" data-volume="0.11"></audio>\n'%TOT
for i in range(5):
    h+='<audio id="nar%d" src="assets/n%d.mp3" data-start="%s" data-duration="%s" data-track-index="%d" data-volume="1"></audio>\n'%(i+1,i+1,round(S[i]+0.2,2),round(ND[i]-0.03,2),10+i)
for i in range(5):
    o=ORIG[i]
    h+='<div id="s%d" class="scene clip" data-start="%s" data-duration="%s" data-track-index="0">'%(o,S[i],D[i])
    h+='<div class="ht" style="left:%dpx;top:%dpx;width:520px;height:340px"></div>'%((1500,-40)[0] if i%2==0 else (-120),(-60,640)[i%2])
    h+='<div class="acc" style="left:%dpx;top:%dpx;width:300px;height:300px"></div>'%((1560,-110)[0] if i%2==0 else (-110),(-110,820)[i%2])
    h+='<div class="tri" style="left:%dpx;top:%dpx;transform:rotate(%ddeg)"></div>'%((1740,60)[0] if i%2==0 else 40,(60,840)[i%2] if i%2 else 880, 14 if i%2==0 else -12)
    h+='<div class="kick" id="k%d">%s</div>'%(o,KICK[i].replace("·","· <b>").replace(KICK[i].split("· ")[1],KICK[i].split("· ")[1]+"</b>") if False else KICK[i])
    h+='<div class="panel" id="pn%d"><div class="art" id="art%d"></div></div>'%(o,o)
    h+='<div class="tape" style="left:200px;top:96px;transform:rotate(-34deg)"></div><div class="tape" style="left:1560px;top:990px;transform:rotate(-30deg)"></div>'
    h+='<div class="word" id="w%d">%s</div>'%(o,WORD[i])
    for j,(t,a,b) in enumerate(CAP[i]):
        h+='<div class="cap" id="c%d_%d">%s</div>'%(o,j,t)
    h+='</div>\n'
js=open("lib.js").read()+open("scenes.js").read()+open("anim.js").read()
h+='''</div>
<script>
window.__timelines = window.__timelines || {};
'''+js+'''
const ORIG=%s, Y0=%s, S=%s, D=%s, ND=%s, CAP=%s;
ORIG.forEach((o,b)=>{ document.getElementById("art"+o).innerHTML=wrap(o,SC[o]()).replace('viewBox="0 0 1080 1920" width="1080" height="1920"','viewBox="0 '+Y0[b]+' 1080 680" width="1440" height="907" preserveAspectRatio="xMidYMid slice"'); });
const tl = gsap.timeline({ paused: true });
ORIG.forEach((o,b)=>{
  const st=gsap.timeline(); const d=D[b], c=[540,Y0[b]+340];
  A[o](st,d);
  // Vox motion: subtle 2D push-in across the whole beat
  st.fromTo("#cam"+o,{svgOrigin:c[0]+" "+c[1],scale:1.0},{svgOrigin:c[0]+" "+c[1],scale:1.07,duration:d,ease:"none"},0);
  // panel settles in, kicker + kinetic word
  st.from("#pn"+o,{y:40,opacity:0,duration:.45,ease:"power3.out"},0);
  st.from("#k"+o,{x:-40,opacity:0,duration:.4,ease:"power2.out"},.1);
  st.fromTo("#w"+o,{opacity:0,scale:.6,transformOrigin:"0%% 50%%"},{opacity:1,scale:1,duration:.4,ease:"back.out(2.2)"},.35);
  st.to("#w"+o,{opacity:0,y:-30,duration:.3,ease:"power2.in"},3.1);
  // captions: bold white / black outline, chunked on clause boundaries (times = ElevenLabs word timings)
  CAP[b].forEach((cp,j)=>{
    const a=.2+cp[1], e=.2+cp[2];
    st.fromTo("#c"+o+"_"+j,{opacity:0,y:14},{opacity:1,y:0,duration:.14,ease:"power2.out"},a);
    st.to("#c"+o+"_"+j,{opacity:0,duration:.1},Math.min(e,d-.1));
  });
  if(b>0) st.from("#s"+o,{x:96,duration:.42,ease:"power3.out"},0);
  if(b<4) st.to("#s"+o,{x:-96,duration:.28,ease:"power2.in"},d-.28);
  tl.add(st,S[b]);
});
tl.to("#root",{opacity:0,duration:.6},%s);
window.__timelines["main"] = tl;
tl.seek(0);
</script></body></html>'''%(ORIG,Y0,S,D,ND,json.dumps(CAP),round(TOT-.7,2))
open("index.html","w").write(h)
print(S,D,TOT)
