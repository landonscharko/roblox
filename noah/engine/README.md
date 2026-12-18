# Story video engine

Builds narrated, animated Bible-story videos (vertical shorts and landscape YouTube) from a story folder.
It replaces the copy-pasted per-video builders in the older `*-project` folders, which still work unchanged.

```
node build.js stories/peter              # compose only -> stories/peter/build/vertical/index.html
node build.js stories/peter --render     # align captions, mix sound, render, export, quality-check
```

Options: `--fps 60|30` (default 60), `--codec h264|h265`, `--interp` (render at half rate and motion-interpolate
up: faster, slightly softer), `--workers N`, `--gpu` (GPU encoding where the machine has one),
`--start S --end E` (render a range as a preview).

Requirements: Node 18+, `npx hyperframes` (downloads on first use), ffmpeg, Python 3 with
`pip install -r requirements.txt`. Set `PY=/path/to/python` if that Python is not `python3`.

## A story folder

| File | What it is |
|---|---|
| `config.json` | title, `output` name, `format` (`vertical` 1080x1920 or `landscape` 1920x1080), `fps`, extra `kits`, `lead`/`tail` seconds, `hook` text, `music` mood, `loudness` target |
| `lines.json` | the narration, one sentence per entry |
| `tm.json` | `{timings:[[start,dur],...], total, groups:[beat start,...]}` for `narr.wav` |
| `narr.wav` | the voice-over |
| `story.js` | the shots: `TY` character designs, then `add(beat,f0,f1,{...})` or `B(beat,[...])` |
| `words.json` | written by `align.py`: each script word with its spoken time |

A shot: `{bg, ex(id), c:[characters], fg(id), cam:{s0,s1,x0,x1,y0,y1,ox,oy}, tr, fx(id,t0,d), amb, light, toNight}`.
Characters: `{t:"PE", x, y, s, flip, act, dx, o:{mood}, p0:{pose}, kf:[[dur,{pose},ease]], talk:true}`.

## What the engine adds to every shot

- **Depth**: each shot is split into far / middle / near layers. The camera moves the far layer less and
  the near layer more (parallax), so pans and pushes read as space, not a flat slide.
- **Camera**: presets `W_`, `PU` (push), `CL` (close-up), `PN` (pan), `PO` (pull-out); a shot with no
  camera gets an alternating push / drift / pull, so no frame is ever dead still. Transitions:
  `whip`, `zoom`, `push`, `dip` (through black, for time jumps), `cut`. Render-time motion blur is on.
- **Characters** (`core/rig.js`): forward-kinematics rig with body bounce and robe sway in the walk,
  weight shift, breathing, eye glances and blinks offset per character (crowds never move in unison),
  head-leads-body pose changes with squash and overshoot, soft contact shadows that shrink in jumps,
  and lip-sync: a character's mouth moves on each spoken word when the narration quotes them (or `talk:true`).
  Actions: `idle think raise spread point bow lookup sway still walk run jump kneel cheer strike cower fall lie`.
- **Light and atmosphere** (`core/fx.js`): colour grade per scene (`warm cool night holy dusk`),
  slowly turning god rays on holy moments, drifting dust / light motes / embers / sparkles, night fog
  and twinkling stars, smoke, lightning, and `toNight` for a day-to-night change inside a shot.
  Defaults come from the background name; any shot can override `amb` and `light`.
- **Captions**: word-by-word, timed to the real voice by speech recognition (`align.py`), chunked at punctuation.
- **Hook**: an optional title card with a punch-in, flash, riser and impact in the first 2-3 seconds.

## Sound (`audio.py`)

One mixed track per video: the narration; a music bed in the story's mood (`hopeful`, `epic`, `tense`,
`gentle`) that ducks about 8 dB whenever the voice speaks and sits about 15 dB under it; ambience per scene
(breeze, desert wind, night crickets, rain, sea, distant crowd) at least 19 dB under the voice; effects on what
is on screen (whooshes in rotating takes, impacts, splashes, thunder, footsteps from walking characters,
risers), placed one frame after their picture. `export.sh` then normalises to -14 LUFS (shorts) or
-16 LUFS (YouTube) with a -1 dBTP ceiling.

## Export and checks (`export.sh`)

H.264 High (CRF 17, slow preset) or H.265, constant frame rate, AAC 192 kbps 48 kHz, fast-start.
After encoding it reports resolution, frame rate and frame count, black segments, frozen stretches
longer than 1.5 s, and integrated loudness and true peak.

## Limits worth knowing

- Everything here is free and runs locally. Illustrated, painterly characters or AI-generated footage
  would need a paid image or video model; this engine stays with vector characters drawn in code.
- Narration comes from whichever voice tool you use; the engine only needs `narr.wav` plus `tm.json`.
- Rendering is CPU-bound in this container (no GPU). 60 fps takes about twice as long as 30 fps;
  `--interp` halves render time at some cost in sharpness of fast motion.
- A story is written for one format. The same story in the other format needs its own shot positions.
