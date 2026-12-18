#!/usr/bin/env bash
# Usage: ./render.sh scripts/<scene>.py [key=value ...]
# Runs the scene script in Blender in the background, then turns any rendered
# frame folders in renders/ into MP4s (H.264) and removes the frames.
set -euo pipefail
cd "$(dirname "$0")"
[ -f "$1" ] && blender -b -noaudio --python "$1" -- "${@:2}" 2>&1 | grep -E "^CHECK|^SAVED|Error|Traceback|line [0-9]+," || true
for d in renders/*/; do
  first=$(ls "${d}" | grep -E '^f_[0-9]{4}\.png$' | sort | head -1) || true
  [ -n "$first" ] || continue
  start=$((10#${first:2:4}))
  n=$(basename "$d"); fps=$(cat "${d}fps.txt" 2>/dev/null || echo 24)
  ffmpeg -y -loglevel error -framerate "$fps" -start_number "$start" -i "${d}f_%04d.png" -c:v libx264 -preset slow -crf 16 \
    -pix_fmt yuv420p -movflags +faststart "renders/$n.mp4"
  rm -rf "$d"; echo "VIDEO renders/$n.mp4"
done
