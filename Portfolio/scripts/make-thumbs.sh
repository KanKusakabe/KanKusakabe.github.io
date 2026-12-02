#!/bin/zsh
# make-thumbs.sh — build the small card thumbnails in public/image/thumb/.
#
# usage (from anywhere):  Portfolio/scripts/make-thumbs.sh
#
# The cards on the top page show each work's thumbnail at about 400px wide, so sending the
# original (up to 3444px, 800 KB) is wasteful. For every "thumbnail" in public/{en,ja}/works.json
# this writes public/image/thumb/<name>.webp, at most 800px wide (2x for high-density screens).
# The project pages keep using the original image.
#
# Run it after adding or replacing a thumbnail. If a card has no file here, the site falls back
# to the original image (app/lib/images.js), so forgetting only costs speed.
#
# Needs: cwebp (brew install webp), node
set -euo pipefail
cd "${0:A:h}/.."  # the Portfolio folder

out=public/image/thumb
max=800
mkdir -p "$out"

thumbs=(${(f)"$(node -e '
  const all = ["en", "ja"].flatMap((l) => require(`./public/${l}/works.json`).map((w) => w.thumbnail));
  for (const t of new Set(all)) console.log(t);
')"})

for t in $thumbs; do
  src=public$t
  [[ -f $src ]] || { echo "missing thumbnail: $src" >&2; exit 1 }
  dst=$out/${${t:t}:r}.webp
  width=$(sips -g pixelWidth "$src" | awk '/pixelWidth/ { print $2 }')
  resize=()
  (( width > max )) && resize=(-resize $max 0)  # never enlarge a small image
  cwebp -quiet -q 80 -m 6 $resize "$src" -o "$dst"
  echo "built $dst ($(( $(stat -f %z "$src") / 1024 )) KB -> $(( $(stat -f %z "$dst") / 1024 )) KB)"
done
