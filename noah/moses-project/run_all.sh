set -e
cd /tmp/claude-0/s/206187084883/scratchpad/moses
cat ../tt/lib.js ../hfv/lib2h.js ../hfv/scenes.js ../hfv/jscenes.js mkit.js mshots.js mbuild.js > all.cjs && node all.cjs
source ../esvenv/bin/activate && python3 maudio.py
ffmpeg -y -loglevel error -i proj/assets/music.wav -c:a libmp3lame -q:a 4 proj/assets/music.mp3
ffmpeg -y -loglevel error -i proj/assets/sfx.wav -c:a libmp3lame -q:a 3 proj/assets/sfx.mp3
rm -f proj/assets/music.wav proj/assets/sfx.wav
cd proj && timeout 3000 npx -y hyperframes render -o ../moses_raw.mp4 -f 30 -w 4 --quiet > ../render.log 2>&1
ls -la ../moses_raw.mp4
