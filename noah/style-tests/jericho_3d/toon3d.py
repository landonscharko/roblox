import re,json
s=open("index.html").read()
def R(a,b,c=1):
    global s
    assert s.count(a)==c,(a[:70],s.count(a)); s=s.replace(a,b)
R('data-duration="10.4"','data-duration="8"',2)
R("const T=10.4,SHOUT=5.9,FALL=6.05;","const T=8,SHOUT=1.62,FALL=1.8,OFF=10;")
R("R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;","R.toneMapping=THREE.NoToneMapping;")
R("S.fog=new THREE.Fog(0xf0c48c,45,170);","S.fog=new THREE.Fog(0xffe1b0,70,230);")
R("vec3 a=vec3(1.,.78,.5),b=vec3(.36,.6,.92);vec3 c=mix(a,b,pow(h,.55));","vec3 a=vec3(1.,.86,.62),b=vec3(.30,.70,1.);vec3 c=mix(a,b,pow(h,.45));")
R("c+=vec3(1.,.9,.7)*s*1.5+vec3(1.,.75,.5)*pow(max(dot(p,normalize(vec3(-.35,.22,-1.))),0.),3.)*.12;","")
R("S.add(new THREE.HemisphereLight(0xffe6c0,0x9a7048,1.15));","S.add(new THREE.HemisphereLight(0xffffff,0xc9a070,1.6));")
R("const sun=new THREE.DirectionalLight(0xffd29a,2.6);","const sun=new THREE.DirectionalLight(0xfff0d0,2.2);")
R("sun.position.set(-30,38,-40);","sun.position.set(-25,40,30);")
R("const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.85,metalness:0,flatShading:false},o));",
"""const gm=new THREE.DataTexture(new Uint8Array([90,90,90,255,175,175,175,255,255,255,255,255]),3,1,THREE.RGBAFormat);gm.minFilter=gm.magFilter=THREE.NearestFilter;gm.needsUpdate=true;
const M=(c,o={})=>{const m=new THREE.MeshToonMaterial({color:c,gradientMap:gm});if(o.side)m.side=o.side;return m};
const OUTM=new THREE.MeshBasicMaterial({color:0x131313,side:THREE.BackSide});""")
R("const mesh=(g,m,cast=true,rec=true)=>{const x=new THREE.Mesh(g,m);x.castShadow=cast;x.receiveShadow=rec;return x};",
"const mesh=(g,m,cast=true,rec=true,ol=true)=>{const x=new THREE.Mesh(g,m);x.castShadow=cast;x.receiveShadow=rec;if(ol){const o=new THREE.Mesh(g,OUTM);o.scale.setScalar(1.07);o.castShadow=false;x.add(o)}return x};")
R("S.add(mesh(gg,M(0xe0b47a),false,true));","S.add(mesh(gg,M(0xf2cf8a),false,true,false));")
R("S.add(sky);","""S.add(sky);
{const sd=new THREE.Mesh(new THREE.CircleGeometry(9,40),new THREE.MeshBasicMaterial({color:0xffd23f,fog:false}));sd.position.set(-30,48,-150);const so=new THREE.Mesh(new THREE.CircleGeometry(9.8,40),new THREE.MeshBasicMaterial({color:0x131313,fog:false}));so.position.set(-30,48,-150.2);const sg=new THREE.Mesh(new THREE.CircleGeometry(15,40),new THREE.MeshBasicMaterial({color:0xfff1b0,transparent:true,opacity:.45,fog:false}));sg.position.set(-30,48,-150.4);[sg,so,sd].forEach(m=>S.add(m));}
const clouds=[];[[-60,40,-120],[25,52,-140],[70,36,-110],[-15,62,-160]].forEach(([x,y,z],k)=>{const c=new THREE.Group();[[0,0,5],[5,1,4],[-5,0,4],[2,3,4]].forEach(([a,b,r])=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,16,12),new THREE.MeshBasicMaterial({color:0xffffff,fog:false}));m.position.set(a,b,0);m.scale.z=.4;c.add(m);const o=new THREE.Mesh(new THREE.SphereGeometry(r*1.06,16,12),new THREE.MeshBasicMaterial({color:0x131313,side:THREE.BackSide,fog:false}));o.position.set(a,b,0);o.scale.z=.4;c.add(o)});c.position.set(x,y,z);S.add(c);clouds.push(c)});""")
R("M([0xd9ae72,0xc99a60,0xe6c08a,0xbd8c55][i%4])","M([0xf2c27a,0xe8a95f,0xfad59a,0xe39b55][i%4])")
R("const bm=M(0xe4bf86,{roughness:.95});","const bm=M(0xf0c27a);")
R("IM.castShadow=true;IM.receiveShadow=true;S.add(IM);","IM.castShadow=true;IM.receiveShadow=true;S.add(IM);const IO=new THREE.InstancedMesh(brickG,OUTM,bricks.length);S.add(IO);")
R("col.setHSL(.09+rnd()*.02,.5,.62+rnd()*.12);","col.setHSL(.095+rnd()*.015,.75,.68+rnd()*.08);")
R("dummy.updateMatrix();IM.setMatrixAt(i,dummy.matrix);});IM.instanceMatrix.needsUpdate=true;",
"dummy.updateMatrix();IM.setMatrixAt(i,dummy.matrix);dummy.scale.set(b.w*.98+.14,b.h*.96+.14,b.d+.14);dummy.updateMatrix();IO.setMatrixAt(i,dummy.matrix);});IM.instanceMatrix.needsUpdate=true;IO.instanceMatrix.needsUpdate=true;")
R("const tm=M(0xd6a96c,{roughness:.95});","const tm=M(0xe8b06a);")
R("b.t0=FALL+Math.abs(b.x)/46*.9","b.t0=FALL+Math.abs(b.x)/46*.7")
R("color:0xe9cfa4,transparent:true","color:0xfff0d6,transparent:true")
R("t0:FALL+.4+rnd()*1.6","t0:FALL+.3+rnd()*1.2")
R("const skin=[0xc98a5a,0xb07448,0xd9a070,0x9c6640];","const skin=[0xe0a374,0xc98a5a,0xeab48a,0xb87a4e];")
R("head.position.y=.38;","head.position.y=.62;head.scale.setScalar(1.55);")
R("[-.1,.1].forEach(x=>{const e=mesh(new THREE.SphereGeometry(.045,8,6),M(0x151010),false,false);e.position.set(x,.04,.27);head.add(e)});",
"[-.1,.1].forEach(x=>{const w=new THREE.Mesh(new THREE.SphereGeometry(.085,12,10),new THREE.MeshBasicMaterial({color:0xffffff}));w.scale.z=.5;w.position.set(x,.06,.27);head.add(w);const e=new THREE.Mesh(new THREE.SphereGeometry(.05,10,8),new THREE.MeshBasicMaterial({color:0x131313}));e.position.set(x,.06,.31);head.add(e)});{const mo=new THREE.Mesh(new THREE.TorusGeometry(.06,.014,6,12,Math.PI),new THREE.MeshBasicMaterial({color:0x131313}));mo.rotation.z=Math.PI;mo.position.set(0,-.1,.29);head.add(mo);head.userData.mouth=mo}")
R("const b=mesh(new THREE.SphereGeometry(.22,12,10),M(o.beardc||0x3a2416));b.scale.set(1,.9,.7);b.position.set(0,-.16,.14);","const b=mesh(new THREE.SphereGeometry(.2,12,10),M(o.beardc||0x3a2416));b.scale.set(1.05,.8,.55);b.position.set(0,-.2,.16);")
R("M(0xb8863b,{metalness:.6,roughness:.4})","M(0xd9a032)",2)
R("[0x8c5a3c,0x6f7544,0x7a3b2e][k]","[0xe63946,0x3a86ff,0x2a9d8f][k]")
R("[0x6f7544,0x8c5a3c,0x5d4a7a][k]","[0xff9f1c,0x7b5cff,0xe63946][k]")
R("M(0xf2c14e,{metalness:.8,roughness:.3})","M(0xffc93c)")
R("M(0xffd86b,{metalness:.85,roughness:.25})","M(0xffe07a)",2)
R("M(0xcfcfcf,{metalness:.7,roughness:.3})","M(0xdddddd)")
R("p.g.position.x=p.x0+d-(walking?0:0);","p.g.position.x=p.x0+OFF+d;")
R("ark.position.x=-29+d;","ark.position.x=-29+OFF+d;")
R("const SPEED=2.3,STOP=5.5;","const SPEED=2.3,STOP=1.45;")
R("if(p.horn&&t>4.55){const k=Math.min(1,(t-4.55)/.35);","if(p.horn&&t>.6){const k=Math.min(1,(t-.6)/.3);")
R("if(p.horn&&t>4.55){u.head.rotation.x=-.25*Math.min(1,(t-4.55)/.35)}","if(p.horn&&t>.6){u.head.rotation.x=-.25*Math.min(1,(t-.6)/.3)}")
R("u.arms[0].rotation.x=a0;","if(t>FALL+.6&&!p.carry&&!p.horn)p.g.position.y=Math.abs(Math.sin((t-FALL)*7+p.ph))*.35;u.arms[0].rotation.x=a0;")
R("p.g.position.y=lift;","p.g.position.y=Math.max(p.g.position.y,lift);")
R("u.chest.rotation.y=Math.sin(ph)*.08*ramp;","u.chest.rotation.y=Math.sin(ph)*.08*ramp;if(u.head.userData.mouth)u.head.userData.mouth.scale.y=t>SHOUT-.1?2.2:1;")
s=re.sub(r"const KF=\[[^;]*\];","const KF=[[0,V(-12,2.4,-5),V(-4,3.2,-14)],[1.3,V(-7,2.8,-4.2),V(0,3.6,-14)],[2.2,V(-2,4.2,6),V(-2,6.8,-24)],[4.6,V(-1,4.6,8),V(0,6,-24)],[8,V(1,7.5,13),V(0,4.5,-20)]];",s)
R("const sh=t>FALL+.1&&t<FALL+3?Math.exp(-(t-FALL-.1)*1.2)*.35:0;","const sh=t>FALL+.1&&t<FALL+3?Math.exp(-(t-FALL-.1)*1.2)*.3:0;")
R('document.getElementById("fade").style.opacity=t<.35?1-t/.35:(t>T-.4?(t-(T-.4))/.4:0);','caps(t);')
R('#fade{position:absolute;inset:0;background:#000;pointer-events:none}','''#fade{position:absolute;inset:0;background:#000;pointer-events:none;opacity:0}
.cap{position:absolute;left:60px;width:960px;top:1320px;text-align:center;font-family:'Oswald',sans-serif;font-weight:700;font-size:96px;line-height:1.1;color:#fff;-webkit-text-stroke:14px #000;paint-order:stroke fill;letter-spacing:2px;opacity:0}
.cap span{display:inline-block;margin:0 .14em}
.call{position:absolute;left:50%;top:300px;font-family:'Oswald',sans-serif;font-weight:700;font-size:120px;line-height:1.02;text-align:center;color:#131313;background:#ffd23f;border:10px solid #131313;border-radius:18px;padding:18px 34px;box-shadow:10px 12px 0 #131313;white-space:nowrap;opacity:0;transform:translateX(-50%) rotate(-3deg)}
#c2{background:#e63946;color:#fff;top:540px;font-size:110px}''')
R('<div id="vig"></div>','<div id="vig"></div><div class="call" id="c1">THE WALLS<br>FELL FLAT</div><div class="call" id="c2">SHOUT!</div><div class="cap" id="cap"></div>')
W=[("THE",0),("PEOPLE",.16),("GAVE",.5),("A",.8),("LOUD",.96),("SHOUT,",1.26),("AND",1.64),("THE",2.26),("WALLS",2.38),("OF",2.68),("JERICHO",2.98),("FELL",3.26),("DOWN",3.82),("FLAT.",4.26)]
R("const tl=gsap.timeline({paused:true});","""const WD=WDJSON,NO=.3,EM={"SHOUT,":1,WALLS:1,JERICHO:1,FELL:1,"FLAT.":1};const GR=[[0,4],[4,7],[7,11],[11,14]];
function pop(id,a,b,t,rot){const e=document.getElementById(id);if(t<a||t>b){e.style.opacity=0;return}const k=Math.min(1,(t-a)/.2);const sc=k<1?.4+.75*k-.15*Math.sin(k*Math.PI):1;e.style.opacity=Math.min(1,(t-a)/.06)*(t>b-.2?(b-t)/.2:1);e.style.transform="translateX(-50%) rotate("+rot+"deg) scale("+sc.toFixed(3)+")"}
function caps(t){const c=document.getElementById("cap");let g=-1;GR.forEach((r,k)=>{if(t>=NO+WD[r[0]][1]-.05)g=k});
 if(g<0||t>NO+5.2){c.style.opacity=0}else{const r=GR[g];c.style.opacity=1;c.innerHTML=WD.slice(r[0],r[1]).map(([w,s])=>{const on=t>=NO+s;const col=on?(EM[w]?"#e63946":"#ffd23f"):"#fff";return '<span style="color:'+col+';transform:scale('+(on&&t<NO+s+.12?1.12:1)+')">'+w+'</span>'}).join("")}
 pop("c1",0,2.1,t,-3);pop("c2",SHOUT-.05,SHOUT+1.1,t,3);}
const tl=gsap.timeline({paused:true});""".replace("WDJSON",json.dumps(W)))
open("index.html","w").write(s)
print("ok")
