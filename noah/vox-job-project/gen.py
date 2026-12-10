import subprocess
ND=[float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0","assets/n%d.mp3"%i]).decode()) for i in range(1,11)]
D=[round(n+0.5+0.8,2) for n in ND]; D[9]=round(ND[9]+0.5+1.6,2)
S=[0]
for d in D[:-1]: S.append(round(S[-1]+d,2))
TOT=round(sum(D),2)
caps=["Long ago, a good man<br>named Job lived in<br>the land of Uz. He had<br>a big, happy family<br>and lots of sheep.",
"Job loved God very<br>much, and every morning<br>he thanked Him.",
"But one day, a terrible<br>storm came, and Job lost<br>his animals, his home,<br>and so much more.",
"Job was very, very sad.<br>He sat down in the dust<br>and cried.",
"His friends came to sit<br>with him. But they said,<br>“Job, you must have<br>done something wrong!”",
"Job said, “God, I do<br>not understand. But I<br>will still trust You.”",
"Then God spoke from a<br>mighty whirlwind. He<br>showed Job the stars,<br>the mountains, and<br>the sea.",
"Job bowed down and<br>said, “God, You are so<br>great, and I am<br>so small.”",
"And God blessed Job<br>with a new family, and<br>more animals<br>than before.",
"Job learned that God is<br>always with us, even in<br>the hard times.<br>The end."]
KICK=["The good man of Uz","A heart of thanks","The storm","Everything lost","The friends","Still trusting","The whirlwind","Small before God","Double blessing","Never alone"]
CH=[["Long ago, a good man<br>named Job lived in","the land of Uz. He had<br>a big, happy family","and lots of sheep."],
["Job loved God very much,","and every morning<br>he thanked Him."],
["But one day, a terrible<br>storm came,","and Job lost his animals,<br>his home,","and so much more."],
["Job was very, very sad.","He sat down in the dust<br>and cried."],
["His friends came to sit<br>with him.","But they said,<br>“Job, you must have","done something wrong!”"],
["Job said, “God,<br>I do not understand.","But I will still<br>trust You.”"],
["Then God spoke from<br>a mighty whirlwind.","He showed Job the stars,","the mountains,<br>and the sea."],
["Job bowed down and said,","“God, You are so great,","and I am so small.”"],
["And God blessed Job<br>with a new family,","and more animals<br>than before."],
["Job learned that God<br>is always with us,","even in the hard times.","The end."]]
h=open("head.txt").read()
h+='<div id="root" data-composition-id="main" data-start="0" data-duration="%s" data-width="1080" data-height="1920">\n'%TOT
h+='<audio id="music" src="assets/music.wav" data-start="0" data-duration="%s" data-track-index="9" data-volume="0.13"></audio>\n'%TOT
for i in range(10):
    h+='<audio id="nar%d" src="assets/n%d.mp3" data-start="%s" data-duration="%s" data-track-index="%d" data-volume="1"></audio>\n'%(i+1,i+1,round(S[i]+0.5,2),round(ND[i]-0.03,2),10+i)
for i in range(10):
    extra=''
    if i==0: extra='<div class="title" id="title1"><h1>The Story<br>of Job</h1><p>A Bible story for kids</p></div>'
    if i==9: extra='<div class="end" id="end">The End</div>'
    h+='<div id="s%d" class="scene clip" data-start="%s" data-duration="%s" data-track-index="0"><div class="art" id="art%d"></div>%s</div>\n'%(i+1,S[i],D[i],i+1,extra)
js=open("lib.js").read()+open("scenes.js").read()+open("anim.js").read()
h+='''</div>
<script>
window.__timelines = window.__timelines || {};
'''+js+'''
const S=%s, D=%s, CH=%s, ND=%s;
for(let i=1;i<=10;i++){ document.getElementById("art"+i).innerHTML=wrap(i,SC[i]()); }
const tl = gsap.timeline({ paused: true });
const FOCUS=[[600,600],[540,620],[590,620],[540,700],[540,660],[540,640],[420,760],[540,660],[540,620],[540,680]];
const ZOOM=[[1.10,1.36],[1.12,1.44],[1.10,1.34],[1.14,1.50],[1.10,1.30],[1.12,1.42],[1.08,1.28],[1.14,1.46],[1.10,1.30],[1.10,1.34]];
for(let i=1;i<=10;i++){
  const st=gsap.timeline(); const d=D[i-1];
  A[i](st,d);
  // camera: hold, one move, hold (zoom never below 1.08), log-interpolated
  const z=ZOOM[i-1], cam={z:z[0]};
  st.set("#cam"+i,{svgOrigin:FOCUS[i-1][0]+" "+FOCUS[i-1][1],scale:z[0]},0);
  st.to("#cam"+i,{scale:z[1],duration:Math.max(1.2,d-1.4),ease:"power1.inOut"},.55);
  // cut or 96px slide between stages
  if(i>1) st.from("#s"+i,{x:96,duration:.42,ease:"power3.out"},0);
  if(i<10) st.to("#s"+i,{x:-96,duration:.28,ease:"power2.in"},d-.28);
  tl.add(st,S[i-1]);
}
tl.to("#title1",{opacity:0,duration:.5},S[0]+4.2);
tl.to("#end",{opacity:1,duration:.6},S[9]+3.6);
window.__timelines["main"] = tl;
tl.seek(0);
</script></body></html>'''%(S,D,__import__('json').dumps(CH),ND)
open("index.html","w").write(h)
print(S,D,TOT)
