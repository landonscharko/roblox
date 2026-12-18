"""Word-accurate caption timing.
Listens to the story's narr.wav with faster-whisper (free, runs locally), lines its words up with the
script in lines.json, and writes words.json: [[word, start, end, line_index], ...] in seconds from the
start of the narration. Script words the recogniser missed get times interpolated from their neighbours.
Usage: python align.py stories/<name>
"""
import sys, json, re, difflib, os
import numpy as np, soundfile as sf

story = sys.argv[1]
lines = json.load(open(os.path.join(story, "lines.json")))
tm = json.load(open(os.path.join(story, "tm.json")))
a, sr = sf.read(os.path.join(story, "narr.wav"), dtype="float32")
if a.ndim > 1: a = a.mean(1)
if sr != 16000:  # resample for whisper
    from scipy.signal import resample_poly
    a = resample_poly(a, 16000, sr).astype("float32"); sr = 16000

from faster_whisper import WhisperModel
m = WhisperModel(os.environ.get("WHISPER_MODEL", "base.en"), device="cpu", compute_type="int8")
segs, _ = m.transcribe(a, language="en", word_timestamps=True, beam_size=5)
heard = [(w.word.strip(), w.start, w.end) for s in segs for w in s.words]

norm = lambda w: re.sub(r"[^a-z0-9']", "", w.lower())
script = [(w, li) for li, L in enumerate(lines) for w in L.split()]
A = [norm(w) for w, _ in script]; Bw = [norm(w) for w, _, _ in heard]
times = [None] * len(script)
for blk in difflib.SequenceMatcher(None, A, Bw, autojunk=False).get_matching_blocks():
    for k in range(blk.size):
        _, s, e = heard[blk.b + k]; times[blk.a + k] = (s, e)
# fill gaps: interpolate inside the line's own time window from tm.json
for li, (t0, d) in enumerate(tm["timings"]):
    idx = [i for i, (_, l) in enumerate(script) if l == li]
    for n, i in enumerate(idx):
        if times[i] is None:
            prev = next((times[j][1] for j in reversed(idx[:n]) if times[j]), t0)
            after = idx[n + 1:]
            nxt = next((times[j][0] for j in after if times[j]), t0 + d)
            run = 1 + next((c for c, j in enumerate(after) if times[j]), len(after))  # unmatched words left before nxt
            step = max(.08, (nxt - prev) / run)
            times[i] = (prev + step * .1, prev + step * .9)
out = [[w, round(t[0], 3), round(t[1], 3), li] for (w, li), t in zip(script, times)]
json.dump(out, open(os.path.join(story, "words.json"), "w"))
matched = sum(b.size for b in difflib.SequenceMatcher(None, A, Bw, autojunk=False).get_matching_blocks())
print(f"aligned {len(out)} words, {matched} matched to speech ({100*matched//max(1,len(out))}%)")
