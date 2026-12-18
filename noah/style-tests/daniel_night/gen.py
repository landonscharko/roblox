import random,math
R=random.Random(7)
INK="#140e0b"
def P(d,f,extra=""): return f'<path d="{d}" fill="{f}" stroke="{INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" {extra}/>'
def L(d,w=2,c=INK,o=1): return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" opacity="{o}"/>'
defs=f'''<defs>
<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22232c"/><stop offset=".7" stop-color="#2b2a30"/><stop offset="1" stop-color="#1a1a1f"/></linearGradient>
<linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a221c"/><stop offset="1" stop-color="#120f0d"/></linearGradient>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1430"/><stop offset=".6" stop-color="#1d2f57"/><stop offset="1" stop-color="#3a4c72"/></linearGradient>
<radialGradient id="lampglow"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".85"/><stop offset=".25" stop-color="#e89a45" stop-opacity=".45"/><stop offset=".6" stop-color="#b5662a" stop-opacity=".14"/><stop offset="1" stop-color="#b5662a" stop-opacity="0"/></radialGradient>
<radialGradient id="moonglow"><stop offset="0" stop-color="#e8f0ff" stop-opacity=".9"/><stop offset=".3" stop-color="#9fb8e8" stop-opacity=".3"/><stop offset="1" stop-color="#9fb8e8" stop-opacity="0"/></radialGradient>
<linearGradient id="beam" x1="0" y1="0" x2="-.6" y2="1"><stop offset="0" stop-color="#a9c4f2" stop-opacity=".32"/><stop offset="1" stop-color="#a9c4f2" stop-opacity="0"/></linearGradient>
<linearGradient id="robe" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5c3d22"/><stop offset=".55" stop-color="#3b3148"/><stop offset="1" stop-color="#4d5f86"/></linearGradient>
<linearGradient id="mantle" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a5a30"/><stop offset=".6" stop-color="#5a3a26"/><stop offset="1" stop-color="#6a6f8c"/></linearGradient>
<linearGradient id="skin" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d79a63"/><stop offset=".55" stop-color="#a36b47"/><stop offset="1" stop-color="#9aa6c0"/></linearGradient>
<linearGradient id="scarf" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e7c79a"/><stop offset=".6" stop-color="#9c8a74"/><stop offset="1" stop-color="#aeb8d0"/></linearGradient>
<linearGradient id="beard" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d8cfc2"/><stop offset="1" stop-color="#9ea6b8"/></linearGradient>
<linearGradient id="curt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a1414"/><stop offset=".3" stop-color="#5e2220"/><stop offset=".6" stop-color="#2e1010"/><stop offset="1" stop-color="#55201e"/></linearGradient>
<linearGradient id="corr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0b0e16"/><stop offset=".5" stop-color="#1a2438"/><stop offset="1" stop-color="#0a0c12"/></linearGradient>
<filter id="tex" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9 .6" numOctaves="3" seed="4"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .45  0 0 0 0 .4  0 0 0 .55 0"/></filter>
<filter id="plaster" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012 .02" numOctaves="4" seed="11"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.4 .9"/></filter>
<filter id="soft"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="blur2"><feGaussianBlur stdDeviation="2.2"/></filter>
<filter id="bgblur"><feGaussianBlur stdDeviation="1.2"/></filter>
</defs>'''

# ---------- background (wall, door, shelves) ----------
bg=[]
bg.append('<rect x="-200" y="-200" width="2400" height="1100" fill="url(#wall)"/>')
bg.append('<rect x="-200" y="-200" width="2400" height="1100" filter="url(#plaster)" opacity=".55"/>')
# stone block seams
for y in range(40,840,120):
    off=60 if (y//120)%2 else 0
    bg.append(L(f"M-200 {y} L2200 {y}",1.4,"#0e0d12",.45))
    for x in range(-200+off,2200,240): bg.append(L(f"M{x} {y} L{x} {y+120}",1.2,"#0e0d12",.3))
# floor
bg.append(f'<path d="M-200 840 L2200 840 L2200 1300 L-200 1300 Z" fill="url(#floor)"/>')
for i in range(-14,15): bg.append(L(f"M{960+i*30} 840 L{960+i*230} 1300",1.5,"#0a0807",.35))
for y in [870,915,975,1050,1150]: bg.append(L(f"M-200 {y} L2200 {y}",1.5,"#0a0807",.3))
bg.append(L("M-200 840 L2200 840",4,"#0d0a08",.9))
# doorway (left) with corridor
bg.append('<path d="M170 860 L170 330 Q300 230 430 330 L430 860 Z" fill="url(#corr)" stroke="#0a0807" stroke-width="5"/>')
bg.append('<path d="M230 860 L250 420 Q300 380 350 420 L370 860Z" fill="#0d121c" opacity=".8"/>')
bg.append('<g id="torch"><ellipse cx="300" cy="470" rx="60" ry="80" fill="#4c6fae" opacity=".22" filter="url(#soft)"/><rect x="296" y="470" width="8" height="40" fill="#2a1b10"/></g>')
bg.append('<path d="M150 860 L150 320 Q300 200 450 320 L450 860" fill="none" stroke="#3a3630" stroke-width="26"/>')
bg.append(L("M150 860 L150 320 Q300 200 450 320 L450 860",3))
# officials peeking (hidden in shadow, revealed later)
bg.append('''<g id="watchers" opacity=".0">
<path d="M352 860 L352 520 Q352 450 395 440 Q440 450 440 520 L440 860Z" fill="#090b11" stroke="#05060a" stroke-width="3"/>
<path d="M380 470 Q395 400 430 430 Q448 450 440 480 Z" fill="#0c0f18"/>
<path d="M418 486 Q432 482 440 488" stroke="#8fb0e8" stroke-width="3" fill="none" opacity=".7"/>
<path d="M352 520 Q352 450 395 440" stroke="#7d9fdc" stroke-width="3" fill="none" opacity=".8"/><path d="M440 530 L440 860" stroke="#7d9fdc" stroke-width="2.5" opacity=".55"/><circle id="eye1" cx="428" cy="496" r="3.2" fill="#e6efff"/>
<path d="M200 860 L205 560 Q210 505 250 498 Q290 505 292 560 L292 860Z" fill="#07090e"/>
<path d="M228 520 Q248 470 280 500 Z" fill="#0b0e16"/>
<path d="M205 560 Q210 505 250 498" stroke="#7d9fdc" stroke-width="3" fill="none" opacity=".7"/><circle id="eye2" cx="276" cy="540" r="2.8" fill="#dbe6ff"/>
</g>''')
# niche with scrolls and jars (back wall)
bg.append('<path d="M620 360 L620 610 L860 610 L860 360 Q740 290 620 360Z" fill="#17161b" stroke="#0a0807" stroke-width="4"/>')
bg.append(L("M620 490 L860 490",6,"#3a2a1c"))
bg.append(L("M620 610 L860 610",8,"#3a2a1c"))
for i,x in enumerate([650,690,730]):
    bg.append(f'<g><rect x="{x}" y="452" width="34" height="36" rx="6" fill="#bfa27a" stroke="{INK}" stroke-width="2.5"/><ellipse cx="{x+17}" cy="470" rx="6" ry="17" fill="#8f7452" stroke="{INK}" stroke-width="2"/></g>')
bg.append(P("M780 600 Q770 560 790 545 L800 530 L820 530 L830 545 Q850 560 840 600Z","#7a4a2c"))
bg.append(P("M650 600 Q640 570 660 560 L690 560 Q710 570 700 600Z","#5d3a22"))
bg.append(P("M720 600 L726 560 L752 560 L758 600Z","#866041"))
# hanging rug on wall (center)
bg.append(P("M470 250 L590 250 L590 640 L470 640Z","#3a1c1a",'opacity=".95"'))
for y in range(280,630,40): bg.append(L(f"M480 {y} L580 {y}",3,"#8a5a2a",.6))
bg.append(L("M480 260 L580 260",3,"#c09050",.5))
bg_svg="".join(bg)

# ---------- window (right) with Babylon skyline ----------
win=[]
win.append('<clipPath id="wclip"><path d="M1230 780 L1230 380 Q1400 210 1570 380 L1570 780Z"/></clipPath>')
win.append('<g clip-path="url(#wclip)">')
win.append('<rect x="1200" y="200" width="400" height="600" fill="url(#sky)"/>')
for i in range(60):
    x=1230+R.random()*340;y=220+R.random()*330;r=R.choice([1,1,1.4,2])
    win.append(f'<circle class="star" cx="{x:.0f}" cy="{y:.0f}" r="{r}" fill="#e8efff" opacity="{0.4+R.random()*.6:.2f}"/>')
win.append('<circle cx="1480" cy="330" r="120" fill="url(#moonglow)"/><circle cx="1480" cy="330" r="34" fill="#f1f4ff"/><circle cx="1492" cy="322" r="30" fill="#dfe7fa" opacity=".5"/>')
win.append('<g id="clouds"><ellipse cx="1300" cy="420" rx="120" ry="14" fill="#5b6f99" opacity=".45"/><ellipse cx="1520" cy="460" rx="140" ry="12" fill="#5b6f99" opacity=".35"/></g>')
# ziggurat + city
win.append('<path d="M1300 700 L1300 660 L1330 660 L1330 625 L1360 625 L1360 590 L1390 590 L1390 560 L1420 560 L1420 590 L1450 590 L1450 625 L1480 625 L1480 660 L1510 660 L1510 700Z" fill="#141a2c"/>')
win.append('<path d="M1200 800 L1200 690 L1250 690 L1250 670 L1290 670 L1290 700 L1530 700 L1530 675 L1580 675 L1580 690 L1620 690 L1620 800Z" fill="#0f1422"/>')
win.append('<g id="palm"><path d="M1545 700 Q1548 640 1540 610" stroke="#0d111d" stroke-width="7" fill="none"/>'+''.join(f'<path d="M1540 610 Q{1540+dx*.6} {600+dy*.4} {1540+dx} {610+dy}" stroke="#0d111d" stroke-width="5" fill="none"/>' for dx,dy in [(-50,10),(-40,-20),(45,-15),(55,15),(0,-35)])+'</g>')
for (x,y) in [(1270,682),(1340,692),(1460,688),(1560,684)]: win.append(f'<rect class="citylight" x="{x}" y="{y}" width="5" height="5" fill="#f2b45a" opacity=".8"/>')
win.append('</g>')
# frame reveal, sill
win.append('<path d="M1200 800 L1200 380 Q1400 180 1600 380 L1600 800" fill="none" stroke="#2e2b2c" stroke-width="40"/>')
win.append(L("M1222 790 L1222 385 Q1400 210 1578 385 L1578 790",3,"#9fb6e0",.55))
win.append(L("M1180 800 L1180 380 Q1400 160 1620 380 L1620 800",3))
win.append(P("M1170 790 L1630 790 L1650 820 L1150 820Z","#3b3533"))
win.append(L("M1170 792 L1630 792",3,"#a9c0ea",.5))
win_svg="".join(win)
# curtains
def curtain(x,side):
    s=1 if side>0 else -1
    d=f"M{x} 300 L{x+s*90} 300 Q{x+s*70} 500 {x+s*110} 700 Q{x+s*80} 800 {x+s*60} 850 L{x} 850Z"
    folds="".join(L(f"M{x+s*k} 310 Q{x+s*(k-10)} 560 {x+s*(k+8)} 840",2.5,"#1a0808",.7) for k in (25,50,72))
    return f'<g class="curt" data-s="{s}">{P(d,"url(#curt)")}{folds}</g>'
curt_svg=f'<g id="cL">{curtain(1180,-1)}</g><g id="cR">{curtain(1620,1)}</g>'+L("M1060 296 L1740 296",8,"#3a2414")

# beam of moonlight
beam_svg='<path id="beam" d="M1230 400 L1570 400 L1480 1150 L760 1150Z" fill="url(#beam)" filter="url(#soft)" opacity=".55" style="mix-blend-mode:screen"/>'

# ---------- lamp + table ----------
lamp=[]
lamp.append(P("M800 840 L812 770 L1000 770 L1012 840","#3b2618"))
lamp.append(P("M790 760 L1020 760 L1020 778 L790 778Z","#4f3420"))
lamp.append(P("M860 758 Q852 730 880 724 L940 724 Q960 728 968 744 L990 740 Q985 756 960 758Z","#8a5530"))
lamp.append(L("M872 735 Q900 742 950 736",2,"#c48a52",.8))
lamp.append('<g id="flame"><path d="M984 740 Q976 716 986 694 Q996 716 990 740Z" fill="#ffd885" stroke="#c46a1a" stroke-width="1.5"/><path d="M985 736 Q982 722 987 710 Q991 722 988 736Z" fill="#fff6d8"/></g>')
lamp.append(P("M830 740 Q832 712 852 708 Q860 724 852 742Z","#6a4a6a"))  # small scroll/cup
lamp_svg='<g transform="translate(-180 0)">'+"".join(lamp)+"</g>"
glow_svg='<circle id="glow" cx="806" cy="712" r="560" fill="url(#lampglow)" style="mix-blend-mode:screen"/><circle id="glow2" cx="806" cy="712" r="60" fill="#ffe2a0" opacity=".22" filter="url(#soft)"/>'

# ---------- Daniel (kneeling, facing right) local origin = knees on floor ----------
D=[]
D.append('<ellipse cx="-40" cy="6" rx="210" ry="22" fill="#000" opacity=".45" filter="url(#soft)"/>')
D.append('<g id="dlow">')
D.append(P("M-190 0 C-200 -60 -170 -150 -110 -175 L20 -175 C70 -120 95 -60 95 0Z","url(#robe)"))
D.append(L("M-150 -10 Q-130 -90 -90 -150",2.5,INK,.6)+L("M-60 -5 Q-50 -80 -30 -160",2.5,INK,.5)+L("M30 -5 Q40 -70 20 -150",2.2,INK,.5))
D.append(P("M-205 0 Q-210 -22 -185 -30 L-140 -28 Q-130 -10 -140 0Z","#6b4a33"))  # foot
D.append('</g><g id="dtorso">')
D.append(P("M-100 -170 C-112 -270 -96 -350 -58 -392 L26 -396 C46 -340 42 -250 22 -170Z","url(#robe)"))
D.append(P("M-104 -150 C-124 -260 -108 -350 -66 -394 Q-50 -400 -38 -396 C-74 -330 -84 -240 -70 -140 Q-90 -120 -104 -150Z","url(#mantle)"))
D.append(L("M-100 -200 Q-110 -280 -80 -360",2.5,INK,.55)+L("M-70 -190 Q-78 -270 -52 -370",2.2,INK,.45)+L("M-20 -230 Q-5 -300 5 -380",2,INK,.35))
D.append(P("M-120 -175 Q-40 -160 30 -178 L28 -160 Q-40 -146 -118 -158Z","#8c6a3e"))  # sash
# far arm (behind), raised
D.append('<g id="armF">'+P("M-10 -370 Q30 -330 50 -300 Q60 -290 70 -300 Q60 -340 20 -385Z","#3f3550")+P("M58 -305 Q78 -346 96 -372 Q104 -380 108 -372 Q104 -352 80 -300Z","#47406a")+P("M98 -372 Q104 -398 112 -404 Q122 -402 118 -386 Q116 -372 106 -366Z","url(#skin)")+'</g>')
# head
D.append('<g id="dhead">')
D.append(P("M-58 -470 Q-70 -420 -52 -380 L-6 -392 Q-24 -430 -14 -476Z","url(#scarf)"))  # scarf back drape
D.append(P("M-30 -455 Q-30 -500 10 -508 Q45 -506 52 -470 L58 -452 Q66 -446 60 -440 L54 -436 Q56 -424 46 -420 L40 -416 Q30 -400 10 -396 Q-20 -398 -28 -430Z","url(#skin)"))  # face profile
D.append(P("M-8 -428 Q10 -432 44 -418 Q46 -390 26 -366 Q10 -350 -8 -360 Q-18 -390 -8 -428Z","url(#beard)"))
for i in range(6): D.append(L(f"M{-2+i*7} -424 Q{2+i*7} -400 {-4+i*6} -372",1.6,"#6f6a66",.7))
D.append(L("M30 -419 Q40 -416 46 -420",2,"#5a3a2a",.9))  # mouth line in beard
D.append('<path d="M14 -466 Q30 -470 44 -462 Q40 -450 26 -450 Q16 -452 14 -466Z" fill="#6b3e26" opacity=".45"/><path d="M-18 -446 Q0 -430 22 -436 Q14 -414 -6 -418Z" fill="#6b3e26" opacity=".35"/><path d="M46 -446 Q50 -440 46 -436" stroke="#5a3020" stroke-width="1.6" fill="none"/>');D.append(L("M26 -458 Q34 -455 40 -459",2.6,INK))  # closed eye
D.append(L("M22 -468 Q33 -474 44 -469",2.6,"#d8d0c6",.9))  # gray brow
D.append(L("M28 -452 Q31 -449 36 -451",1.2,"#5a3020",.6))
D.append(P("M-44 -462 Q-50 -520 8 -528 Q52 -526 60 -486 Q62 -470 54 -470 Q36 -502 0 -500 Q-26 -496 -36 -456Z","url(#scarf)"))  # head cloth
D.append(L("M-36 -470 Q-10 -508 40 -500",2,INK,.45))
D.append(L("M-40 -460 Q-30 -472 -26 -446",2,"#d9a875",.5))  # lamp rim
D.append(L("M54 -452 Q62 -446 58 -438",2.4,"#b8cdf2",.75))  # moon rim on nose
D.append('</g>')
# near arm raised, palm open toward window
D.append('<g id="armN">'+P("M10 -380 Q44 -340 62 -300 Q72 -286 86 -296 Q80 -340 40 -392Z","url(#robe)")+P("M70 -300 Q94 -340 114 -360 Q124 -366 128 -356 Q120 -334 92 -292Z","#55608a")+P("M116 -360 Q124 -392 136 -398 Q146 -396 142 -380 L148 -384 Q152 -376 144 -366 Q134 -350 122 -352Z","url(#skin)")+L("M124 -372 L140 -390",1.4,"#6b3c22",.6)+'</g>')
D.append('</g>')
dan_svg="".join(D)

# ---------- foreground (blurred column + jar) ----------
fg=('<g filter="url(#bgblur)"><path d="M-200 -200 L-40 -200 L-40 1300 L-200 1300Z" fill="#0b0a0c"/>'
    +'<path d="M1720 1300 Q1700 1010 1790 960 Q1860 930 1930 980 Q1990 1040 1980 1300Z" fill="#120d0a"/>'
    +'<path d="M1760 1000 Q1800 975 1850 980" stroke="#c48a52" stroke-width="4" fill="none" opacity=".5"/></g>')

# ---------- dust ----------
dust=[]
for i in range(70):
    x=700+R.random()*900;y=380+R.random()*620;r=R.choice([1.5,2,2.5,3])
    dust.append(f'<circle class="dust" cx="{x:.0f}" cy="{y:.0f}" r="{r}" fill="#dfe8ff" opacity="{0.25+R.random()*.5:.2f}"/>')
dust_svg="".join(dust)

scene=f'''<svg width="1920" height="1080" viewBox="0 0 1920 1080" xmlns="http://www.w3.org/2000/svg">{defs}
<g id="cam">
 <g id="bgl">{bg_svg}{win_svg}{curt_svg}</g>
 <g id="midl">{beam_svg}{glow_svg}{lamp_svg}<g id="dan" transform="translate(1120 846) scale(.8) rotate(4)">{dan_svg}</g><g id="dustg">{dust_svg}</g></g>
 <g id="fgl">{fg}</g>
</g>
<rect width="1920" height="1080" filter="url(#tex)" opacity=".18" style="mix-blend-mode:overlay"/>
</svg>'''

# ---------- timeline ----------
T=8.0
js=[]
A=js.append
A('const tl=gsap.timeline({paused:true});')
# camera: proxy keyframes
A('''const C={cx:960,cy:540,s:1.0};const c0={cx:960,cy:540};
function ap(){document.getElementById("cam").setAttribute("transform","translate("+(960-C.s*C.cx)+","+(540-C.s*C.cy)+") scale("+C.s+")");
document.getElementById("bgl").setAttribute("transform","translate("+((C.cx-c0.cx)*.06)+","+((C.cy-c0.cy)*.04)+")");
document.getElementById("fgl").setAttribute("transform","translate("+(-(C.cx-c0.cx)*.12)+",0)");}
ap();
tl.to(C,{cx:1080,cy:580,s:1.3,duration:4.9,ease:"sine.inOut",onUpdate:ap},0);
tl.to(C,{cx:640,cy:560,s:1.32,duration:1.25,ease:"power2.inOut",onUpdate:ap},4.9);
tl.to(C,{cx:560,cy:580,s:1.48,duration:1.85,ease:"sine.out",onUpdate:ap},6.15);''')
# breathing / micro-motion of Daniel
A('''tl.fromTo("#dtorso",{scaleY:1},{scaleY:1.012,transformOrigin:"50% 100%",duration:1.5,ease:"sine.inOut",yoyo:true,repeat:4},0);
tl.fromTo("#dhead",{rotation:-2},{rotation:1.5,transformOrigin:"0% 100%",duration:2.6,ease:"sine.inOut",yoyo:true,repeat:2},0);
tl.fromTo("#armN",{rotation:0},{rotation:-2.5,transformOrigin:"10% 100%",duration:1.9,ease:"sine.inOut",yoyo:true,repeat:3},0.3);
tl.fromTo("#armF",{rotation:0},{rotation:-2,transformOrigin:"10% 100%",duration:2.1,ease:"sine.inOut",yoyo:true,repeat:3},0.5);''')
# head turns slightly toward door at the reveal? keep praying (faith) - subtle bow on "prayed"
A('tl.to("#dhead",{rotation:4,duration:.6,ease:"sine.inOut"},3.5);tl.to("#dhead",{rotation:-1,duration:.9,ease:"sine.inOut"},4.3);')
# lamp flicker (deterministic sequence)
vals=[.95,.8,1,.86,.92,.78,1,.9,.84,.97,.88,1,.82,.93]
t=0;i=0
while t<T:
    v=vals[i%len(vals)];d=.18+((i*37)%9)/30
    A(f'tl.to("#glow",{{opacity:{v},scale:{.96+v*.05:.3f},transformOrigin:"50% 50%",duration:{d:.2f},ease:"sine.inOut"}},{t:.2f});')
    A(f'tl.to("#flame",{{scaleY:{.85+v*.2:.2f},skewX:{((i%5)-2)*3},transformOrigin:"50% 100%",duration:{d:.2f},ease:"sine.inOut"}},{t:.2f});')
    t+=d;i+=1
# curtains sway
A('tl.fromTo("#cL .curt",{skewX:0},{skewX:2.5,transformOrigin:"50% 0%",duration:2.4,ease:"sine.inOut",yoyo:true,repeat:2},0);')
A('tl.fromTo("#cR .curt",{skewX:0},{skewX:-2,transformOrigin:"50% 0%",duration:2.8,ease:"sine.inOut",yoyo:true,repeat:2},.4);')
A('tl.to("#clouds",{x:60,duration:8,ease:"none"},0);')
A('tl.fromTo("#palm",{rotation:-1.5},{rotation:1.5,transformOrigin:"50% 100%",duration:2,yoyo:true,repeat:3,ease:"sine.inOut"},0);')
# dust drift
A('document.querySelectorAll(".dust").forEach((e,i)=>{const dx=((i*53)%40)-20,dy=-20-((i*29)%40);tl.to(e,{x:dx,y:dy,duration:8,ease:"none"},0);tl.to(e,{opacity:"*=.4",duration:1.3+(i%5)*.3,yoyo:true,repeat:3,ease:"sine.inOut"},(i%7)*.2);});')
A('document.querySelectorAll(".star").forEach((e,i)=>{if(i%3==0)tl.to(e,{opacity:.2,duration:.6+(i%4)*.2,yoyo:true,repeat:5,ease:"sine.inOut"},(i%6)*.3);});')
# reveal watchers
A('tl.to("#watchers",{opacity:1,duration:1.1,ease:"power1.in"},4.95);')
A('tl.to("#torch",{opacity:1.6,duration:.3,yoyo:true,repeat:3},5.1);')
A('tl.fromTo("#eye1",{opacity:0},{opacity:1,duration:.25},5.7);tl.fromTo("#eye2",{opacity:0},{opacity:1,duration:.25},6.0);')
A('tl.to("#eye1",{scaleY:.1,transformOrigin:"50% 50%",duration:.07,yoyo:true,repeat:1},6.9);')
# vignette tighten at reveal; fade in/out
A('tl.to("#vig",{opacity:1,duration:1.4},5.0);')
A('tl.fromTo("#fade",{opacity:1},{opacity:0,duration:.6},0);tl.to("#fade",{opacity:1,duration:.35},7.65);')
A(f'tl.to({{}},{{duration:0.01}},{T-0.01});')
A('window.__timelines=window.__timelines||{};window.__timelines["main"]=tl;')

html=f'''<!DOCTYPE html><html><head><meta charset="utf-8"><script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script><style>
html,body{{margin:0;padding:0;background:#000}}
#root{{position:relative;width:1920px;height:1080px;overflow:hidden;background:#000}}
#grain{{position:absolute;inset:0;background:url(assets/grain.png);mix-blend-mode:multiply;opacity:.12;pointer-events:none}}
#vig{{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,rgba(0,0,0,0) 45%,rgba(0,0,0,.7) 100%);opacity:.75;pointer-events:none}}
#fade{{position:absolute;inset:0;background:#000;pointer-events:none}}
</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{T}" data-width="1920" data-height="1080">
<audio id="narr" src="assets/mix.mp3" data-start="0" data-duration="{T}" data-track-index="2" data-volume="1"></audio>
{scene}
<div id="grain"></div><div id="vig"></div><div id="fade"></div>
</div>
<script>
{"".join(js)}
</script></body></html>'''
open("index.html","w").write(html)
print(len(html))
