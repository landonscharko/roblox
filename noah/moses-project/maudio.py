import json,numpy as np,soundfile as sf
sr=44100;E=json.load(open("events.json"));T=E["total"];n=int(T*sr)+sr
rng=np.random.default_rng(7)
def env(L,a=.005,r=.2):
    t=np.arange(L)/sr;return np.minimum(1,t/a)*np.exp(-t/r)
# ---- music: 104 bpm bright synth pop loop
bpm=72;beat=60/bpm;mus=np.zeros(n)
ch=[[220.0,261.6,329.6],[174.6,220.0,261.6],[196.0,246.9,293.7],[164.8,207.7,246.9]]
def add(buf,t,sig):
    i=int(t*sr);j=min(len(buf),i+len(sig));buf[i:j]+=sig[:j-i]
nb=int(T/beat)+2
for b in range(nb):
    t=b*beat;c=ch[(b//8)%4]
    # pluck arp 8ths
    for h in range(2):
        f=c[(b*2+h)%3]*2;L=int(.25*sr);tt=np.arange(L)/sr
        add(mus,t+h*beat/2,.16*np.sign(np.sin(2*np.pi*f*tt))*env(L,.003,.09)*.6+.12*np.sin(2*np.pi*f*tt)*env(L,.003,.12))
    # bass on beats
    L=int(beat*sr*.9);tt=np.arange(L)/sr;f=c[0]/2
    add(mus,t,.28*np.sin(2*np.pi*f*tt)*env(L,.01,.25))
    # kick + hat
    if b%2==0:
        L=int(.25*sr);tt=np.arange(L)/sr;add(mus,t,.5*np.sin(2*np.pi*(55+90*np.exp(-tt*30))*tt)*env(L,.002,.08))
    L=int(.05*sr);add(mus,t+beat/2,.06*rng.standard_normal(L)*env(L,.001,.015))
    if b%4==2:
        L=int(.18*sr);add(mus,t,.14*rng.standard_normal(L)*env(L,.001,.05))
# intro darker: lowpass-ish fade in first 6s
fade=np.minimum(1,np.arange(n)/sr/6)*0.7+0.3;mus*=np.minimum(1,fade)
mus[-int(1.5*sr):]*=np.linspace(1,0,int(1.5*sr))
mus/=np.max(np.abs(mus))*1.05
sf.write("proj/assets/music.wav",mus.astype(np.float32),sr)
# ---- sfx
fx=np.zeros(n)
def whoosh(t,L=.32,v=.5):
    k=int(L*sr);x=rng.standard_normal(k);
    # simple moving-average filtered noise with rising/falling envelope
    x=np.convolve(x,np.ones(6)/6,'same');e=np.sin(np.pi*np.arange(k)/k)**2;add(fx,t-.05,v*x*e)
def tone(t,f,L,v,r=.15,sq=0):
    k=int(L*sr);tt=np.arange(k)/sr;s=np.sin(2*np.pi*f*tt) if not sq else np.sign(np.sin(2*np.pi*f*tt))*.5;add(fx,t,v*s*env(k,.002,r))
for t in E["whoosh"]:whoosh(t)
for t in E["swoosh"]:whoosh(t,.22,.45)
for t in E["glitch"]:
    for q in range(8):tone(t+q*.035,[180,900,320,1400,240,700,1800,400][q],.04,.35,.02,1)
    k=int(.3*sr);add(fx,t,.25*np.round(rng.standard_normal(k)*2)/2*env(k,.001,.12))
for t in E["pop"]:
    k=int(.12*sr);tt=np.arange(k)/sr;add(fx,t,.5*np.sin(2*np.pi*(300+900*tt/ .12)*tt)*env(k,.002,.04))
for t in E["shutter"]:
    k=int(.06*sr);add(fx,t,.7*rng.standard_normal(k)*env(k,.001,.01));add(fx,t+.07,.5*rng.standard_normal(k)*env(k,.001,.012))
for t in E["tick"]:tone(t,2400,.05,.35,.01)
for t in E["ding"]:tone(t,1318.5,.9,.35,.3);tone(t,1975.5,.9,.18,.25)
for t in E["boom"]:
    k=int(.9*sr);tt=np.arange(k)/sr;add(fx,t,.9*np.sin(2*np.pi*(40+80*np.exp(-tt*12))*tt)*env(k,.003,.35))
for t,d in E["type"]:
    for q in range(int(d/.07)):
        k=int(.02*sr);add(fx,t+q*.07+((q*37)%10)/400,.22*rng.standard_normal(k)*env(k,.0005,.004))
for t in E.get("splash",[]):
    k=int(1.6*sr);x=np.convolve(rng.standard_normal(k),np.ones(12)/12,'same');add(fx,t,.9*x*env(k,.02,.5))
for t in E.get("wind",[]):
    k=int(3*sr);x=np.convolve(rng.standard_normal(k),np.ones(30)/30,'same');e=np.sin(np.pi*np.arange(k)/k);add(fx,t,1.2*x*e)
fx/=max(1,np.max(np.abs(fx))*1.05)
sf.write("proj/assets/sfx.wav",fx.astype(np.float32),sr)
