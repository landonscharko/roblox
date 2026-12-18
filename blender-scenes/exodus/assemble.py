"""Put the Exodus TikTok together: six rendered shots, narration, music, captions.

    python3 exodus/assemble.py            -> renders/moses_exodus_tiktok.mp4
Shot lengths come from the narration so pictures and words stay in step.
"""
import json, os, subprocess, wave

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
LINES = json.load(open(os.path.join(HERE, "lines.json")))
AUD = os.path.join(HERE, "audio")
SHOTS = [("exodus_s1_bush", [0]), ("exodus_s2_pharaoh", [1, 2]), ("exodus_s3_passover", [3, 4]),
         ("exodus_s4_sea", [5, 6]), ("exodus_s5_walls", [7]), ("exodus_s6_sinai", [8, 9])]
LEAD, GAP, TAIL = 0.3, 0.35, {0: 0.3, 1: 0.3, 2: 0.5, 3: 0.3, 4: 0.6, 5: 0.9}


def dur(f):
    with wave.open(f) as w:
        return w.getnframes() / w.getframerate()


def plan():
    t = 0.0
    starts, shots = {}, []
    for si, (name, idx) in enumerate(SHOTS):
        s0 = t
        t += LEAD if si == 0 else 0.0
        for k, i in enumerate(idx):
            if k:
                t += GAP
            starts[i] = t
            t += dur(os.path.join(AUD, f"{i:03d}.wav"))
        t += TAIL[si]
        shots.append((name, s0, t - s0))
    return starts, shots, t


def ass_time(x):
    h = int(x // 3600); m = int(x % 3600 // 60); s = x % 60
    return f"{h}:{m:02d}:{s:05.2f}"


def captions(starts, path):
    """Short two-to-four word captions timed across each line, kept above TikTok's bottom UI."""
    head = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,DejaVu Serif,74,&H00F2F6FA,&H000000FF,&H00101010,&H64000000,-1,0,0,0,100,100,1,0,1,5,2,2,90,90,560,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    ev = []
    for i, text in enumerate(LINES):
        words = text.split()
        d = dur(os.path.join(AUD, f"{i:03d}.wav")) - 0.25
        chunks, cur = [], []
        for w in words:
            cur.append(w)
            if len(cur) >= 4 or w.endswith((".", ",", "?", "!")) and len(cur) >= 2:
                chunks.append(cur); cur = []
        if cur:
            chunks.append(cur)
        total = sum(len(" ".join(c)) for c in chunks)
        t = starts[i]
        for c in chunks:
            seg = d * len(" ".join(c)) / total
            txt = " ".join(c).upper()
            ev.append(f"Dialogue: 0,{ass_time(t)},{ass_time(t + seg)},Cap,,0,0,0,,{{\\fad(80,60)}}{txt}")
            t += seg
    open(path, "w").write(head + "\n".join(ev) + "\n")


def main():
    starts, shots, total = plan()
    work = os.path.join(ROOT, "renders", "exodus_work"); os.makedirs(work, exist_ok=True)
    # 1. each shot: frames -> exact length, upscaled to 1080x1920, gentle grade + grain
    parts = []
    for name, s0, d in shots:
        src = os.path.join(ROOT, "renders", name)
        frames = sorted(f for f in os.listdir(src) if f.startswith("f_") and f.endswith(".png"))
        first = int(frames[0][2:6])
        out = os.path.join(work, name + ".mp4")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", "24", "-start_number", str(first),
                        "-i", os.path.join(src, "f_%04d.png"),
                        "-vf", f"tpad=stop_mode=clone:stop_duration=2,trim=duration={d:.3f},"
                               "scale=1080:1920:flags=lanczos,unsharp=5:5:0.5,"
                               "noise=alls=5:allf=t,vignette=PI/5,format=yuv420p",
                        "-r", "24", "-c:v", "libx264", "-crf", "16", "-preset", "slow", out], check=True)
        parts.append(out)
    lst = os.path.join(work, "list.txt")
    open(lst, "w").write("".join(f"file '{os.path.basename(p)}'\n" for p in parts))
    silent = os.path.join(work, "picture.mp4")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", "list.txt", "-c", "copy", silent],
                   check=True, cwd=work)
    # 2. narration placed on the timeline, music under it (ducked), loudness normalised
    ins, flt = [], []
    for i in range(len(LINES)):
        ins += ["-i", os.path.join(AUD, f"{i:03d}.wav")]
        ms = int(starts[i] * 1000)
        flt.append(f"[{i}:a]aresample=48000,adelay={ms}|{ms},apad[n{i}]")
    n = len(LINES)
    ins += ["-stream_loop", "-1", "-i", os.path.join(AUD, "music.mp3")]
    mix = "".join(f"[n{i}]" for i in range(n))
    flt.append(f"{mix}amix=inputs={n}:normalize=0,atrim=0:{total:.3f}[narr]")
    flt.append(f"[{n}:a]aresample=48000,atrim=0:{total:.3f},volume=0.22,afade=t=in:d=1.0,afade=t=out:st={total - 2:.3f}:d=2[mus]")
    flt.append("[narr]asplit[narr1][narr2]")
    flt.append("[mus][narr1]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[duck]")
    flt.append("[narr2][duck]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9[a]")
    audio = os.path.join(work, "audio.m4a")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error"] + ins + ["-filter_complex", ";".join(flt), "-map", "[a]",
                    "-ar", "48000", "-c:a", "aac", "-b:a", "256k", audio], check=True)
    # 3. captions burned in, final mux
    ass = os.path.join(work, "captions.ass"); captions(starts, ass)
    final = os.path.join(ROOT, "renders", "moses_exodus_tiktok.mp4")
    # run from the work folder and name the captions file without a path: a Windows path such as
    # C:\... breaks ffmpeg's filter syntax
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", silent, "-i", audio,
                    "-vf", "subtitles=captions.ass", "-c:v", "libx264", "-crf", "17", "-preset", "slow",
                    "-pix_fmt", "yuv420p", "-c:a", "copy", "-shortest", "-movflags", "+faststart", final],
                   check=True, cwd=work)
    print("SAVED", final, round(total, 2), "s")


if __name__ == "__main__":
    import sys
    if len(sys.argv) > 1 and sys.argv[1] == "plan":
        s, sh, t = plan()
        for name, s0, d in sh:
            print(f"{name} start {s0:.2f} dur {d:.2f}")
        print("total", round(t, 2))
    else:
        main()
