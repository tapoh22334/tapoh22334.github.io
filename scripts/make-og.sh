#!/usr/bin/env bash
# 共有のカードの画像(1200×630)を、作者の絵から作る。出力は public/og/。
# 元の絵は public/img/ の 4 匹(高さ 320px)。地の色は DESIGN.md の surface(#f8f9fd)。
# 使い方:bash scripts/make-og.sh(リポジトリの根で。ImageMagick が要る)
set -euo pipefail
cd "$(dirname "$0")/.."
BG="#f8f9fd"; GROUND="#252524"; OUT=public/og
mkdir -p "$OUT"

# 1 匹の絵を中央に置く(鳩時計時報・マキョウ・sstimer・ついよみ)
for name in hato beaver chick tuiyomi-bird; do
  convert -size 1200x630 "xc:$BG" \( "public/img/$name.png" -resize x320 \) \
    -gravity center -geometry +0+0 -composite -strip "$OUT/$name.png"
done

# サイト共通:4 匹を 1 本の地面の線の上に並べる(トップの絵の列と同じ並び)。
# ついよみの鳥は右と下が元の絵の縁で切れているため、右の縁を線の右端にそろえる(DESIGN.md の絵の素材)
h=230; base=470; left=120; right=1080
w() { convert "public/img/$1.png" -resize x$h -format '%w' info:; }
w1=$(w hato); w2=$(w beaver); w3=$(w chick); w4=$(w tuiyomi-bird)
gap=$(( (right - left - 40 - w1 - w2 - w3 - w4) / 3 ))
x1=$((left + 20)); x2=$((x1 + w1 + gap)); x3=$((x2 + w2 + gap)); x4=$((right - w4))
convert -size 1200x630 "xc:$BG" \
  -fill "$GROUND" -draw "rectangle $left,$((base-4)) $right,$base" \
  \( public/img/hato.png -resize x$h \) -gravity northwest -geometry +$x1+$((base-h)) -composite \
  \( public/img/beaver.png -resize x$h \) -geometry +$x2+$((base-h)) -composite \
  \( public/img/chick.png -resize x$h \) -geometry +$x3+$((base-h)) -composite \
  \( public/img/tuiyomi-bird.png -resize x$h \) -geometry +$x4+$((base-h)) -composite \
  -strip "$OUT/site.png"
