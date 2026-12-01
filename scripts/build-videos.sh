#!/usr/bin/env bash
# Builds the hero and video-break loops from the client's own catalogue photos.
# Each clip is a crop of one photo with a slow camera push (crop + resize only, no edits).
set -euo pipefail
OUT=public/media/video; POS=public/media/posters; mkdir -p "$OUT" "$POS"
CAT=public/media/catalogue

# make <name> <W> <H> <crf> <page:cropX:cropY:cropW:cropH>...
make() {
  local name=$1 W=$2 H=$3 crf=$4; shift 4
  local inputs=() filters="" n=0 d=150
  for spec in "$@"; do
    IFS=: read -r page cx cy cw ch <<<"$spec"
    inputs+=(-i "$CAT/catalogue-$page.jpg")
    local dir=$(( n % 2 ))  # alternate push-in / pull-out
    local z; if [ $dir -eq 0 ]; then z="1+0.07*on/$d"; else z="1.07-0.07*on/$d"; fi
    filters+="[$n:v]crop=$cw:$ch:$cx:$cy,scale=$((W*2)):$((H*2)):flags=lanczos,zoompan=z='$z':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=$d:s=${W}x${H}:fps=30,format=yuv420p,setsar=1[c$n];"
    n=$((n+1))
  done
  local last="c0" off=4
  for ((i=1;i<n;i++)); do
    filters+="[$last][c$i]xfade=transition=fade:duration=1:offset=$off[x$i];"
    last="x$i"; off=$((off+4))
  done
  filters=${filters%;}
  ffmpeg -loglevel error -y "${inputs[@]}" -filter_complex "$filters" -map "[$last]" \
    -c:v libx264 -preset slow -crf "$crf" -profile:v high -pix_fmt yuv420p -movflags +faststart -an "$OUT/$name.mp4"
  ffmpeg -loglevel error -y -i "$OUT/$name.mp4" -frames:v 1 -q:v 9 "$POS/$name.jpg"
}

# Hero: pages 3, 4, 11, 15
make hero-desktop 1920 1080 31 03:0:300:1080:608 04:0:280:1080:608 11:0:220:1080:608 15:0:380:1080:608
make hero-mobile   720 1280 30 03:236:0:608:1080 04:236:0:608:1080 11:236:0:608:1080 15:236:0:608:1080
# Video break (craft): pages 2, 17, 19
make craft-desktop 1920 1080 27 02:0:240:1080:608 17:0:240:1080:608 19:0:300:1080:608
make craft-mobile   720 1280 29 02:236:0:608:1080 17:236:0:608:1080 19:236:0:608:1080
ls -la "$OUT" "$POS"
