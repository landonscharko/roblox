#!/usr/bin/env python3
"""Compare TikTok results across videos, to learn which hooks, styles and lengths hold viewers.

1. After a video has been up a few days, copy its numbers from TikTok Studio (Analytics > the video) into
   analytics/videos.csv, one row per video. `story` is the folder name under stories/ (e.g. daniel).
   Percentages can be written as 41 or 0.41 or 41%.
2. Run:  python3 analytics/analyze.py
It joins each row with that story's tracking tags (config.json post.meta), its length and its hook, then prints
per-video rates and averages grouped by hook type, style, length bucket and ending. This only describes what your
own audience did; it does not know or predict TikTok's ranking system, and a handful of videos is a small sample.
"""
import csv, json, os, statistics as S, collections
HERE = os.path.dirname(os.path.abspath(__file__)); ENG = os.path.dirname(HERE)
def num(v):
    v = (v or "").strip().replace(",", "")
    if not v: return None
    pct = v.endswith("%"); v = v.rstrip("%")
    try: x = float(v)
    except ValueError: return None
    return x / 100 if pct else x
def frac(v):
    x = num(v)
    return None if x is None else (x / 100 if x > 1 else x)
rows = list(csv.DictReader(open(os.path.join(HERE, "videos.csv"))))
if not rows: print("No rows yet in analytics/videos.csv. Add one line per posted video, then run again."); raise SystemExit
out = []
for r in rows:
    sd = os.path.join(ENG, "stories", r["story"]); cfg = {}; secs = None
    if os.path.exists(os.path.join(sd, "config.json")): cfg = json.load(open(os.path.join(sd, "config.json")))
    if os.path.exists(os.path.join(sd, "tm.json")): secs = cfg.get("lead", .35) + json.load(open(os.path.join(sd, "tm.json")))["total"] + cfg.get("tail", 1.6)
    meta = cfg.get("post", {}).get("meta", {}); views = num(r["views"]) or 0
    per = lambda k: (num(r[k]) or 0) / views * 100 if views else None
    out.append(dict(story=r["story"], views=views, secs=secs, hook=meta.get("hook_type", "?"), style=meta.get("style", cfg.get("style", "?")),
        loop="loop" if meta.get("loop_ending") else "no-loop", length=("<30s" if secs and secs < 30 else "30-45s" if secs and secs < 45 else "45-60s" if secs and secs <= 60 else ">60s" if secs else "?"),
        watch=num(r["avg_watch_s"]), pct=frac(r["avg_pct_watched"]), done=frac(r["completion_rate"]), rewatch=frac(r["rewatch_rate"]),
        share=per("shares"), save=per("saves"), comment=per("comments"), like=per("likes"), follow=per("new_followers")))
f = lambda x, p=1: "-" if x is None else f"{x:.{p}f}"
print(f"{'story':<14}{'views':>8}{'len':>6}{'watch%':>8}{'done%':>7}{'rewatch%':>9}{'share/100':>10}{'save/100':>9}{'follow/100':>11}")
for o in sorted(out, key=lambda o: -(o["pct"] or 0)):
    print(f"{o['story']:<14}{int(o['views']):>8}{f(o['secs'],0):>6}{f(o['pct'] and o['pct']*100):>8}{f(o['done'] and o['done']*100):>7}{f(o['rewatch'] and o['rewatch']*100):>9}{f(o['share'],2):>10}{f(o['save'],2):>9}{f(o['follow'],2):>11}")
for key, label in (("hook", "hook type"), ("style", "animation style"), ("length", "length"), ("loop", "ending")):
    g = collections.defaultdict(list)
    for o in out: g[o[key]].append(o)
    if len(g) < 2: continue
    print(f"\nBy {label}:")
    for k, v in sorted(g.items(), key=lambda kv: -S.mean([o["pct"] or 0 for o in kv[1]])):
        m = lambda n: S.mean([o[n] for o in v if o[n] is not None]) if any(o[n] is not None for o in v) else None
        print(f"  {k:<34} videos {len(v):>2}   watched {f(m('pct') and m('pct')*100)}%   completed {f(m('done') and m('done')*100)}%   shares/100 {f(m('share'),2)}   saves/100 {f(m('save'),2)}")
if len(out) < 8: print(f"\nOnly {len(out)} videos so far: treat differences as hints, not conclusions.")
