#!/usr/bin/env bash
# Render a long video in chapters, then join them and encode.
# A long composition can be too heavy to seek deep into in one page, so each chapter is
# composed with only its own shots (SEG="a,b" in compose.js) and rendered as its own range.
#   bash render_seg.sh stories/jesus [chapter_seconds]
set -euo pipefail
ENGINE="$(cd "$(dirname "$0")" && pwd)"; STORY="$(cd "$1" && pwd)"; CH="${2:-60}"
cd "$ENGINE"
node build.js "$STORY" >/dev/null                      # full compose: events.json for the sound mix
OUT=$(ls -d "$STORY"/build/*/ | head -1); OUT="${OUT%/}"
"${PY:-python3}" audio.py "$STORY" "$OUT"              # music, ambience, effects mixed under the voice
TOTAL=$(python3 -c "import re;s=open('$OUT/index.html').read();print(re.search(r'data-duration=\"([0-9.]+)\"',s).group(1))")
FPS=$(python3 -c "import json;print(json.load(open('$STORY/config.json')).get('fps',60))")
mkdir -p "$OUT/seg"; : > "$OUT/seg/list.txt"
a=0; k=0
while python3 -c "import sys;sys.exit(0 if $a < $TOTAL - 0.01 else 1)"; do
  b=$(python3 -c "print(min($a+$CH,$TOTAL))")
  f="$OUT/seg/seg_$(printf %03d $k).mp4"
  if [ ! -s "$f" ]; then
    SEG="$a,$b" node build.js "$STORY" >/dev/null
    echo "chapter $k: $a - $b s  $(date +%H:%M)"
    (cd "$OUT" && npx -y hyperframes render -o "$f.tmp.mp4" -f "$FPS" -w auto --crf 14 --start "$a" --end "$b" --quiet >/dev/null 2>"$f.log") && mv "$f.tmp.mp4" "$f"
  fi
  echo "file '$(basename "$f")'" >> "$OUT/seg/list.txt"
  a=$b; k=$((k+1))
done
node build.js "$STORY" >/dev/null                      # leave the full composition in place
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i "$OUT/seg/list.txt" -i "$OUT/assets/mix.wav" \
  -map 0:v -map 1:a -c:v copy -c:a pcm_s16le -shortest "$OUT/_raw.mkv"
NAME=$(python3 -c "import json,os;c=json.load(open('$STORY/config.json'));print(c.get('output') or os.path.basename('$STORY'))")
FMT=$(python3 -c "import json;print(json.load(open('$STORY/config.json')).get('format','vertical'))")
LUFS=$(python3 -c "import json;c=json.load(open('$STORY/config.json'));print(c.get('loudness',-14))")
bash "$ENGINE/export.sh" "$OUT/_raw.mkv" "$STORY/${NAME}_${FMT}_${FPS}fps.mp4" "$FPS" h264 0 "$LUFS"
node "$ENGINE/post.js" "$STORY" > /dev/null || true
echo "SEGDONE"
