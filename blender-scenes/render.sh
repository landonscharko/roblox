#!/usr/bin/env bash
# Usage: ./render.sh scripts/<scene>.py [key=value ...]
# Runs the scene script in Blender in the background, then turns any rendered
# frame folders in renders/ into MP4s (H.264) and removes the frames.
set -euo pipefail
cd "$(dirname "$0")"
blender -b -noaudio --python "$1" -- "${@:2}" 2>&1 | grep -E "^CHECK|^SAVED|Error|Traceback|line [0-9]+," || true
for d in renders/*/; do
  [ -e "${d}f_0001.png" ] || continue
  n=$(basename "$d"); fps=$(cat "${d}fps.txt" 2>/dev/null || echo 24)
  ffmpeg -y -loglevel error -framerate "$fps" -i "${d}f_%04d.png" -c:v libx264 -preset slow -crf 16 \
    -pix_fmt yuv420p -movflags +faststart "renders/$n.mp4"
  rm -rf "$d"; echo "VIDEO renders/$n.mp4"
done
