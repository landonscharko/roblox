import json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('../tts/kokoro.onnx','../tts/voices.bin')
ST=k.get_voice_style('am_michael')*.65+k.get_voice_style('am_eric')*.35
G=json.load(open("beats.json"));out=[];lines=[];tm=[];gt=[];t=0
for g in G:
    g0=t
    for li,L in enumerate(g):
        a,sr=k.create(L,voice=ST,speed=0.86,lang="en-us")
        nz=np.where(np.abs(a)>0.01)[0];a=a[max(0,nz[0]-240):nz[-1]+400]
        gap=1.0 if li==len(g)-1 else 0.4
        tm.append([round(t,3),round(len(a)/sr,3)]);lines.append(L)
        out+=[a,np.zeros(int(gap*sr),dtype=a.dtype)];t+=len(a)/sr+gap
    gt.append(round(g0,3))
sf.write("narr.wav",np.concatenate(out),sr)
json.dump({"timings":tm,"total":round(t,3),"groups":gt},open("tm.json","w"));json.dump(lines,open("lines.json","w"));print("total",round(t,1),len(lines))
