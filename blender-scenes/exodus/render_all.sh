#!/bin/bash
# Render every Exodus shot (540x960 Cycles, upscaled later) and assemble the TikTok.
cd "$(dirname "$0")/.."
declare -A D=([1]=6.6 [2]=9.7 [3]=10 [4]=10.7 [5]=6 [6]=9.8)
for s in ${@:-1 2 3 4 5 6}; do
  echo "SHOT $s start $(date +%H:%M)"
  blender -b -noaudio --python scripts/exodus.py -- shot=$s dur=${D[$s]} w=540 h=960 render=1 2>&1 \
    | grep -E "^CHECK|Error|Traceback|line [0-9]+" | grep -v EGL
  echo "SHOT $s done $(date +%H:%M)"
done
python3 exodus/assemble.py && echo FINISHED
