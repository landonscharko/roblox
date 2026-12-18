#!/usr/bin/env bash
# Final encode + quality check.
# export.sh RAW.mp4 OUT.mp4 FPS CODEC(h264|h265) INTERP(0|1) LOUDNESS_LUFS
set -euo pipefail
RAW="$1"; OUTF="$2"; FPS="${3:-60}"; CODEC="${4:-h264}"; INTERP="${5:-0}"; LUFS="${6:--14}"
VF="format=yuv420p"
if [ "$INTERP" = "1" ]; then
  # motion-compensated interpolation from the half-rate render up to FPS (faster render, slightly softer motion)
  VF="minterpolate=fps=${FPS}:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1,format=yuv420p"
fi
if [ "$CODEC" = "h265" ]; then
  V="-c:v libx265 -preset slow -crf 24 -tag:v hvc1 -x265-params log-level=error"
else
  V="-c:v libx264 -preset slow -crf 21 -profile:v high -level 4.2 -bf 2 -g $((FPS*2))"
fi
# two-pass loudness: measure, then normalise to the platform target (-14 LUFS shorts, -16 YouTube) with a -1 dBTP ceiling
J=$(ffmpeg -hide_banner -nostats -i "$RAW" -af "loudnorm=I=${LUFS}:TP=-1.0:LRA=9:print_format=json" -f null - 2>&1 | sed -n '/^{/,/^}/p')
g(){ echo "$J" | python3 -c "import sys,json;print(json.load(sys.stdin)['$1'])"; }
AF="loudnorm=I=${LUFS}:TP=-1.0:LRA=9:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,aresample=48000"
ffmpeg -y -hide_banner -loglevel error -i "$RAW" -vf "$VF" -r "$FPS" -fps_mode cfr $V -af "$AF" -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart "$OUTF"
echo "== QC: $OUTF"
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,nb_frames,codec_name -of default=nw=1 "$OUTF" | tr '\n' ' '; echo
ffprobe -v error -show_entries format=duration,size -of default=nw=1 "$OUTF" | tr '\n' ' '; echo
BLACK=$(ffmpeg -hide_banner -nostats -i "$OUTF" -vf "blackdetect=d=0.05:pix_th=0.08" -an -f null - 2>&1 | grep -c black_start || true)
FROZEN=$(ffmpeg -hide_banner -nostats -i "$OUTF" -vf "freezedetect=n=0.001:d=1.5" -an -f null - 2>&1 | grep -c freeze_start || true)
LOUD=$(ffmpeg -hide_banner -nostats -i "$OUTF" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | tr -s ' ' | tr '\n' ' ')
echo "black segments: $BLACK   frozen (>1.5s identical): $FROZEN   loudness: $LOUD"
