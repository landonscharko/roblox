import sys, math, numpy as np
sys.path.insert(0,"/home/user/cloveric/claude-drawing-skill/lib")
from watercolor import Watercolor, hexc
from core import blob_pts
W,H=1080,1920
def ridge(y,amp,seed,n=60,off=0.0):
    r=np.random.RandomState(seed); ph=r.rand(4)*6.28; fr=[1.0,2.3,4.1,7.7]; am=[1,.5,.28,.12]
    xs=np.linspace(-40,W+40,n); ys=[y-amp*sum(a*math.sin(f*x/W*6.28+p+off) for a,f,p in zip(am,fr,ph)) for x in xs]
    pts=list(zip(xs,ys))+[(W+40,H+40),(-40,H+40)]
    return np.array(pts)
def plate(name,seed,sky,hills,ground,hor=780,sun=None,clouds=None,stars=0,extra=None):
    w=Watercolor(W,H,seed=seed,paper_tone='#fbf8f1'); w.paper()
    w.gradient_wash(0,hor+120,top=hexc(sky[0]),bottom=hexc(sky[1]),strength=.95,soft_bottom=120)
    if sun: w.glaze(w.shape(blob_pts(sun[0],sun[1],sun[2],sun[2],rough=.05),soft=6),hexc(sun[3]),.85,edge=.3,gran=.2,bloom=1)
    for k,(c,col,amp) in enumerate(clouds or []):
        w.glaze(w.shape(blob_pts(c[0],c[1],c[2],c[3],rough=.18),soft=8),hexc(col),amp,edge=.4,gran=.3,bloom=1,seed=seed+k)
    for i,(y,col,amp,s) in enumerate(hills):
        w.glaze(w.shape(ridge(y,amp,seed+s),soft=3),hexc(col),.85,edge=.5,gran=.35,bloom=1,seed=seed+s)
    g=np.array([(-40,hor),(W+40,hor),(W+40,H+40),(-40,H+40)],float)
    w.glaze(w.shape(ridge(hor,14,seed+50),soft=3),hexc(ground[0]),.78,edge=.4,gran=.35,bloom=0,seed=seed+50)
    w.glaze(w.shape(np.array([(-40,hor+520),(W+40,hor+520),(W+40,H+40),(-40,H+40)],float),soft=220),hexc(ground[1]),.28,edge=.1,gran=.4,bloom=0,seed=seed+51)
    if extra: extra(w)
    w.save(f"/tmp/claude-0/s/206187084883/scratchpad/hf/job/assets/bg/{name}.jpg")
if __name__=="__main__":
    which=sys.argv[1:]
    P={}
    P["bg1"]=dict(seed=11,sky=("#8ec6f2","#ffe0b0"),hills=[(740,"#c4cfa0",60,1),(790,"#a8bb78",50,2)],ground=("#93b862","#5e8c3c"),hor=800,sun=(780,600,70,"#fff0c0"),clouds=[((250,300,170,45),"#ffffff",.8),((760,230,200,50),"#ffffff",.75)])
    P["bg2"]=dict(seed=12,sky=("#79b4ec","#ffcf94"),hills=[(750,"#cdbd8e",60,3),(800,"#a2b668",50,4)],ground=("#90b560","#5b8838"),hor=820,sun=(540,640,80,"#fff4c8"),clouds=[((300,300,180,45),"#fff8e6",.8)])
    P["bg3"]=dict(seed=13,sky=("#1e2733","#59626e"),hills=[(760,"#3c4a3b",50,5),(810,"#2d3a2b",45,6)],ground=("#5a7048","#34452a"),hor=830,clouds=[((300,200,260,70),"#222a35",.9),((800,320,240,60),"#2a323d",.85),((540,120,320,70),"#1c232e",.9)])
    P["bg4"]=dict(seed=14,sky=("#4f5a6c","#a8a39c"),hills=[(770,"#6a6e5e",40,7)],ground=("#7d7768","#4a473d"),hor=810,clouds=[((300,260,220,55),"#707987",.85),((780,360,200,45),"#7b8391",.8)])
    P["bg5"]=dict(seed=15,sky=("#7b8ba0","#d8c9a6"),hills=[(770,"#8e8b6c",50,8)],ground=("#a5996e","#6f6548"),hor=820,clouds=[((350,280,220,50),"#c7ccd3",.8)])
    P["bg6a"]=dict(seed=16,sky=("#4b5668","#bdb4a2"),hills=[(770,"#a5a77f",55,9)],ground=("#8c9f62","#5f7a3e"),hor=820,clouds=[((300,240,230,60),"#6a7280",.85),((800,340,210,50),"#7a8290",.8)])
    P["bg6b"]=dict(seed=17,sky=("#72b8f2","#ffc38a"),hills=[(770,"#bcc08c",55,10)],ground=("#94b864","#5f8a3c"),hor=820,sun=(540,430,70,"#fff6d0"),clouds=[((250,300,170,45),"#ffffff",.8)])
    P["bg7a"]=dict(seed=18,sky=("#141820","#4a4f56"),hills=[(850,"#262c33",40,11)],ground=("#3a3f2c","#232618"),hor=900,clouds=[((300,200,260,70),"#1c222b",.9),((800,320,240,60),"#262d36",.85)])
    P["bg7b"]=dict(seed=19,sky=("#05060f","#2a3270"),hills=[(860,"#10142e",40,12)],ground=("#1f2238","#12142a"),hor=900,sun=(800,300,58,"#f3efd8"))
    P["bg7c"]=dict(seed=20,sky=("#6aa6e0","#f6dca8"),hills=[(620,"#7d8faa",160,13),(720,"#5d6f8e",130,14),(820,"#42557a",90,15)],ground=("#4a5c7c","#2a3650"),hor=900)
    P["bg7d"]=dict(seed=21,sky=("#2b5f9a","#8fd0e8"),hills=[],ground=("#2f8fc0","#0d4a7a"),hor=760,sun=(540,690,60,"#fff3c4"))
    P["bg8"]=dict(seed=22,sky=("#3b4c70","#ffd9a0"),hills=[(760,"#b6a374",55,16)],ground=("#8f9a5a","#5b6a3a"),hor=830,sun=(540,560,90,"#fff6d0"),clouds=[((300,260,200,45),"#ffe2c0",.7)])
    P["bg9"]=dict(seed=23,sky=("#68b4f0","#fff2d0"),hills=[(740,"#b9d28c",70,17),(790,"#94bf5e",55,18)],ground=("#86c04e","#4f8a30"),hor=820,sun=(860,380,64,"#fff8d8"),clouds=[((260,260,190,45),"#ffffff",.85),((650,420,200,50),"#ffffff",.8)])
    P["bg10"]=dict(seed=24,sky=("#2a2f66","#ffd98a"),hills=[(780,"#6a5a6a",60,19)],ground=("#6a7a4a","#3a4a2a"),hor=850,sun=(540,700,110,"#fff0c0"))
    for n in (which or P): plate(n,**P[n]); print("done",n,flush=True)
