"""Sound mix for a composed story.
Builds OUT/assets/mix.wav (48 kHz stereo):
  - narration (STORY/narr.wav) placed at the composition's lead-in
  - a music bed (pads, soft pulse, low drums) in the story's mood, ducked automatically under the voice
  - ambience per scene from events.json "amb" segments (breeze, desert wind, night crickets, rain, sea, crowd)
  - effects on visible actions (whooshes in rotating takes, impacts, splashes, footsteps, thunder, risers)
Everything is generated here with numpy/scipy: no paid services, no sample library.
Config (STORY/config.json): "music": {"mood": "hopeful|epic|tense|gentle", "bpm": 76, "level": 1.0}
Usage: python audio.py stories/<name> stories/<name>/build/<format>
"""
import sys, os, json
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly

STORY, OUT = sys.argv[1], sys.argv[2]
CFG = json.load(open(os.path.join(STORY, "config.json")))
E = json.load(open(os.path.join(OUT, "events.json")))
SR = 48000; T = E["total"]; N = int(T * SR) + SR
rng = np.random.default_rng(11)
FRAME = 1 / 60  # effects land one frame after their picture

def bp(x, lo=None, hi=None, order=2):
    if lo and hi: sos = butter(order, [lo, hi], "band", fs=SR, output="sos")
    elif lo: sos = butter(order, lo, "high", fs=SR, output="sos")
    else: sos = butter(order, hi, "low", fs=SR, output="sos")
    return sosfilt(sos, x)
def env(L, a=.005, r=.2):
    t = np.arange(L) / SR; return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / r)
def place(buf, t, sig, gain=1.0):
    i = int(max(0, t) * SR); j = min(len(buf), i + len(sig))
    if j > i: buf[i:j] += gain * sig[:j - i]
def db(x): return 10 ** (x / 20)
def rms(x): return float(np.sqrt(np.mean(x ** 2)) + 1e-12)

# ---------------- narration ----------------
v, vsr = sf.read(os.path.join(STORY, "narr.wav"), dtype="float32")
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = resample_poly(v, SR, vsr).astype("float32")
v = v / (np.max(np.abs(v)) + 1e-9) * db(-3)
voice = np.zeros(N); place(voice, E["lead"], v)
# voice activity envelope -> ducking gain for music/ambience
win = int(.02 * SR); e = np.sqrt(np.convolve(voice ** 2, np.ones(win) / win, "same"))
act = np.clip(e / (np.percentile(e[e > 1e-4], 60) + 1e-9), 0, 1) if np.any(e > 1e-4) else np.zeros(N)
sm = np.zeros(N); a_up, a_dn = np.exp(-1 / (.04 * SR)), np.exp(-1 / (.45 * SR)); s = 0.0
step = 64  # envelope follower at reduced rate for speed
for i in range(0, N, step):
    x = act[i]; s = a_up * s + (1 - a_up) * x if x > s else a_dn * s + (1 - a_dn) * x; sm[i:i + step] = s
duck = 1 - .62 * sm  # about -8.5 dB under speech

# ---------------- music ----------------
# One bed per mood; "sections" in config.json switch mood at narration beats, crossfading over 2.5 s:
#   "music": {"mood": "hopeful", "sections": [[0, "tense"], [2, "gentle"], [70, "dark"], [79, "epic"]]}
M = CFG.get("music", {}); mood0 = M.get("mood", "hopeful")
A4 = 440.0; f = lambda n: A4 * 2 ** ((n - 69) / 12)
PROGS = {"hopeful": [[50, 57, 62, 66], [45, 52, 57, 61], [47, 54, 59, 62], [43, 50, 55, 59]],   # D A Bm G
         "epic":    [[45, 52, 57, 60], [41, 48, 53, 57], [48, 55, 60, 64], [43, 50, 55, 59]],   # Am F C G
         "tense":   [[38, 45, 50, 53], [46, 50, 53, 58], [38, 45, 50, 53], [45, 49, 52, 57]],   # Dm Bb Dm A
         "gentle":  [[41, 48, 53, 57], [46, 53, 58, 62], [41, 48, 53, 57], [48, 55, 60, 64]],
         "dark":    [[33, 40, 45, 48], [34, 41, 46, 49], [33, 40, 45, 48], [31, 38, 43, 46]]}   # low Am Bb Am G, slow
def make_music(mood, bpm=None):
    bpm = bpm or {"epic": 76, "tense": 88, "gentle": 66, "dark": 52}.get(mood, 72)
    beat = 60 / bpm; bar = beat * 4; PROG = PROGS.get(mood, PROGS["hopeful"])
    musL = np.zeros(N); musR = np.zeros(N)
    clen = bar * 2  # two bars per chord
    for ci in range(int(T / clen) + 2):
        t0 = ci * clen; ch = PROG[ci % 4]; L = int((clen + 1.6) * SR); tt = np.arange(L) / SR
        a = np.minimum(1, tt / 1.1) * np.minimum(1, np.maximum(0, (clen + 1.6 - tt) / 1.6))
        for k, n in enumerate(ch):
            for det, side in ((-.06, 0), (.07, 1)):
                fr = f(n) * 2 ** (det / 12)
                w = sum(np.sin(2 * np.pi * fr * h * tt + h) / h ** 1.6 for h in range(1, 7))
                seg = slice(int(t0 * SR), min(N, int(t0 * SR) + L)); m = seg.stop - seg.start
                if m <= 0: continue
                (musL if side == 0 else musR)[seg] += .05 * (a * w)[:m]
    pad = np.stack([bp(musL, hi=1400 if mood == "dark" else 2200), bp(musR, hi=1400 if mood == "dark" else 2200)])
    pulse = np.zeros(N)
    if mood in ("hopeful", "epic", "gentle", "tense"):  # plucked arpeggio; faster and edgier when tense
        sub = beat / (4 if mood == "tense" else 2)
        for b in range(int(T / sub)):
            t0 = b * sub; ch = PROG[int(t0 / clen) % 4]; n = ch[(b * 3) % 4] + (24 if mood == "epic" and b % 2 else 12)
            L = int(.5 * SR); tt = np.arange(L) / SR
            place(pulse, t0, (np.sin(2 * np.pi * f(n) * tt) + .3 * np.sin(4 * np.pi * f(n) * tt)) * env(L, .004, .12 if mood == "tense" else .18), .06 if mood in ("tense", "epic") else .05)
    drums = np.zeros(N)
    for b in range(int(T / beat)):
        t0 = b * beat
        if t0 > T - 2: continue
        if mood == "epic" and b % 2 == 0 or mood == "tense" and b % 4 in (0, 1, 3) or mood == "dark" and b % 8 == 0 or mood in ("hopeful", "gentle") and b % 8 == 0:
            L = int(.9 * SR); tt = np.arange(L) / SR
            hit = np.sin(2 * np.pi * (40 + 60 * np.exp(-tt * 16)) * tt) * env(L, .003, .35) + .15 * bp(rng.standard_normal(L), hi=900) * env(L, .002, .05)
            place(drums, t0, hit, {"epic": .6, "tense": .45, "dark": .55}.get(mood, .35))
    mus = pad + (pulse + drums)[None, :]
    return mus / (rms(mus) + 1e-9)
secs = M.get("sections")
if secs:
    G = TM_GROUPS = json.load(open(os.path.join(STORY, "tm.json")))["groups"]
    pts = [(E["lead"] + G[b] if b > 0 else 0.0, md) for b, md in secs]
    beds = {md: make_music(md, M.get("bpm") if md == mood0 else None) for md in set(md for _, md in pts)}
    music = np.zeros((2, N)); tt = np.arange(N) / SR; xf = 2.5
    for k, (ts, md) in enumerate(pts):
        te = pts[k + 1][0] if k + 1 < len(pts) else T + 5
        g = np.clip((tt - ts + xf / 2) / xf, 0, 1) * np.clip((te - tt + xf / 2) / xf, 0, 1)
        music += beds[md] * g[None, :]
else:
    music = make_music(mood0, M.get("bpm"))
fade = np.ones(N); fi = int(min(3, T / 4) * SR); fade[:fi] = np.linspace(0, 1, fi); fo = int(2.5 * SR); end = int(T * SR); fade[end - fo:end] = np.linspace(1, 0, fo); fade[end:] = 0
music *= fade[None, :] * duck[None, :]
VR = rms(voice[voice != 0]) if np.any(voice) else db(-20)  # voice level while speaking
music *= VR * db(-15) / rms(music[:, :end]) * M.get("level", 1.0)  # bed about 15 dB under the voice

# ---------------- ambience ----------------
def noise_bed(lo, hi, lfo_hz=.1, depth=.5, seed=0):
    r = np.random.default_rng(seed); x = bp(r.standard_normal(N), lo, hi)
    t = np.arange(N) / SR; x *= (1 - depth) + depth * (.5 + .5 * np.sin(2 * np.pi * lfo_hz * t + seed))
    return x / rms(x)
def crickets():
    x = np.zeros(N); r = np.random.default_rng(5); t = 0.0
    while t < T:
        L = int(.045 * SR); tt = np.arange(L) / SR; ch = np.sin(2 * np.pi * (4300 + r.uniform(-200, 200)) * tt) * np.sin(np.pi * tt / tt[-1]) ** 2
        for k in range(3): place(x, t + k * .06, ch, .5)
        t += r.uniform(.35, .9)
    return x / rms(x)
def babble():
    r = np.random.default_rng(9); t = np.arange(N) / SR; x = np.zeros(N)
    for v in range(6):  # several distant voices: band-limited noise shaped at syllable rate
        syl = .5 + .5 * np.sin(2 * np.pi * r.uniform(3.5, 5.5) * t + r.uniform(0, 6)) ** 2
        x += bp(r.standard_normal(N), 300, 1400) * syl * (.6 + .4 * np.sin(2 * np.pi * r.uniform(.05, .15) * t))
    return x / rms(x)
BEDS = {}
def bed(name):
    if name not in BEDS:
        BEDS[name] = {"breeze": lambda: noise_bed(None, 700, .08, .6, 1), "wind": lambda: noise_bed(150, 1600, .13, .7, 2),
                      "rain": lambda: noise_bed(1500, 9000, .05, .2, 3), "sea": lambda: noise_bed(None, 900, .12, .85, 4),
                      "crickets": crickets, "crowd": babble, "shimmer": lambda: noise_bed(5000, 12000, .2, .5, 6)}[name]()
    return BEDS[name]
AMBMAP = {"motes": [("breeze", -40)], "dust": [("wind", -37)], "stars": [("crickets", -42), ("breeze", -44)], "rain": [("rain", -32)],
          "sparkle": [("shimmer", -46)], "embers": [("wind", -40)], "snow": [("wind", -38)], "none": []}
BGEXTRA = {"shore": [("sea", -34)], "nightshore": [("sea", -34)], "nile": [("sea", -40)], "storm": [("sea", -30)], "dawn": [("sea", -40)],
           "village": [("crowd", -42)], "road": [("crowd", -44)], "brick": [("crowd", -44)], "palace": [("crowd", -48)]}
amb = np.zeros(N)
for t0, t1, kind, bgname in E["amb"]:
    i0, i1 = int(t0 * SR), min(N, int(t1 * SR)); L = i1 - i0
    if L <= 0: continue
    xf = min(int(.3 * SR), L // 3); w = np.ones(L); w[:xf] = np.linspace(0, 1, xf); w[L - xf:] = np.linspace(1, 0, xf)
    for name, lvl in AMBMAP.get(kind, []) + BGEXTRA.get(bgname, []):
        amb[i0:i1] += bed(name)[i0:i1] * db(lvl) * w
amb *= (.55 + .45 * duck)  # ambience dips a little under the voice
if np.any(amb): amb *= min(1.0, VR * db(-19) / rms(amb[:end]))  # ambience at most ~19 dB under the voice

# ---------------- effects ----------------
fx = np.zeros(N)
def whoosh(t, take):
    L = int([.34, .28, .42][take] * SR); x = rng.standard_normal(L)
    lo, hi = [(300, 4000), (600, 6000), (200, 2500)][take]; x = bp(x, lo, hi)
    e = np.sin(np.pi * np.arange(L) / L) ** [2, 3, 1.5][take]; place(fx, t - L / SR * .45, x * e, .32)
def impact(t, big=1.0):
    L = int(1.4 * SR); tt = np.arange(L) / SR
    x = np.sin(2 * np.pi * (38 + 90 * np.exp(-tt * 14)) * tt) * env(L, .002, .5) + .5 * bp(rng.standard_normal(L), 80, 3000) * env(L, .001, .06)
    place(fx, t + FRAME, x, .8 * big)
def splash(t):
    L = int(1.6 * SR); x = bp(rng.standard_normal(L), 400, 6000) * env(L, .02, .45) + .4 * bp(rng.standard_normal(L), None, 300) * env(L, .01, .3)
    place(fx, t + FRAME, x, .55)
def step_(t, k):
    L = int(.09 * SR); x = bp(rng.standard_normal(L), 80, [700, 900, 600][k % 3]) * env(L, .002, .025); place(fx, t + FRAME, x, .22)
def thunder(t):
    L = int(3.5 * SR); x = bp(rng.standard_normal(L), None, 220) * env(L, .05, 1.1) + .3 * bp(rng.standard_normal(L), 200, 2000) * env(L, .003, .12)
    place(fx, t + FRAME, x, .9)
def riser(t):
    L = int(.9 * SR); tt = np.arange(L) / SR; x = bp(rng.standard_normal(L), 800, 8000) * (tt / tt[-1]) ** 2; place(fx, t, x, .25)
def tone(t, fr, L, v, r=.15):
    k = int(L * SR); tt = np.arange(k) / SR; place(fx, t + FRAME, np.sin(2 * np.pi * fr * tt) * env(k, .002, r), v)
for n, t in enumerate(E.get("whoosh", [])): whoosh(t, n % 3)
for n, t in enumerate(E.get("swoosh", [])): whoosh(t, (n + 1) % 3)
for t in E.get("boom", []): impact(t)
for t in E.get("hit", []): impact(t, .6)
for t in E.get("splash", []): splash(t)
for t in E.get("thunder", []): thunder(t)
for t in E.get("riser", []): riser(t)
for n, t in enumerate(E.get("step", [])): step_(t, n)
for t in E.get("pop", []):
    k = int(.12 * SR); tt = np.arange(k) / SR; place(fx, t + FRAME, np.sin(2 * np.pi * (300 + 900 * tt / .12) * tt) * env(k, .002, .04), .35)
for t in E.get("tick", []): tone(t, 2400, .05, .2, .01)
for t in E.get("ding", []): tone(t, 1318.5, 1.2, .16, .4); tone(t, 659.25, 1.2, .12, .5)  # soft bell, under the voice
for t in E.get("wind", []):
    L = int(3 * SR); x = bp(rng.standard_normal(L), 150, 1500) * np.sin(np.pi * np.arange(L) / L); place(fx, t, x, .6)
for t in E.get("crowd", []):
    L = int(2.5 * SR); place(fx, t, bed("crowd")[:L] * np.sin(np.pi * np.arange(L) / L) * .25)
for t in E.get("shutter", []):
    k = int(.06 * SR); place(fx, t, rng.standard_normal(k) * env(k, .001, .01), .5)
for t in E.get("glitch", []):
    for q in range(8): tone(t + q * .035, [180, 900, 320, 1400, 240, 700, 1800, 400][q], .04, .2, .02)
for t, d in (E.get("type", []) or []):
    for q in range(int(d / .07)):
        k = int(.02 * SR); place(fx, t + q * .07, rng.standard_normal(k) * env(k, .0005, .004), .15)
if np.any(fx): fx *= db(-8) / max(1e-9, np.max(np.abs(fx)))  # hits sit a few dB over the bed, under the voice

# ---------------- mix ----------------
ambst = np.stack([amb, np.roll(amb, int(.011 * SR))])  # ambience slightly decorrelated between sides for width
mix = music + ambst + (voice + fx)[None, :]
peak = np.max(np.abs(mix))
if peak > db(-1): mix *= db(-1) / peak
sf.write(os.path.join(OUT, "assets", "mix.wav"), mix.T.astype(np.float32), SR, subtype="FLOAT")
def lvl(x): return f"{20*np.log10(rms(x[:, :end] if x.ndim > 1 else x[:end])):.1f} dBFS"
print(f"mix: {T:.1f}s  voice {20*np.log10(VR):.1f} dBFS (speaking)  music {lvl(music)}  ambience {lvl(amb)}  effects peaks {20*np.log10(np.max(np.abs(fx))+1e-9):.1f} dBFS")
