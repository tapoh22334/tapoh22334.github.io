---
id: ui-art-recut
kind: decision
scope: design
parent: 001-astro-site
decided_by: session
title: "マキョウのビーバーを makyo の元の絵から 844×1001 で切り直し、ついよみの鳥は全身の絵がないため切れた縁を地面の線にそろえる"
date: 2026-12-16
based_on: ["own-art-only", "makyo-art-scope", "review-r2-close"]
sources: ["value/001-astro-site/DESIGN.md#components", "_design/tiles/img2/beaver-hi.png"]
---

AI の暫定の判断である。design-review の 2 回目は、`beaver.png`(207×247)が表示の高さの 2 倍に足りないため、元の絵から切り直すことを vf-ui に渡した。makyo のリポジトリの `publicity/Untitled_Artwork 1(1).png`(2048×2048、透過)が同じ絵であると見比べて確かめ、余白を除いて 844×1001 に切り直した(`_design/tiles/img2/beaver-hi.png`。git の管理外で、構築の段で public/ に置く)。ついよみの鳥は、元の絵(`assets/images/tuiyomi-thmbnail.jpg`)で右と下が画像の縁で切れており、全身の絵がない。絵を描き足すと作者の絵ではなくなるため、切れた下の縁を地面の線に重ね、右の縁を線の右端にそろえた。全身の絵は作者だけが用意できる。あわせて、同じ `publicity/` に、ミサイルを担いだビーバーと煙の絵(`Untitled_Artwork 12.png`)と導火線つきの爆弾の絵(`Untitled_Artwork.png`)が作者の手の絵として置かれていることを見つけた。マキョウの実画面の下半分を使うかの判断(makyo-art-scope)の材料になるが、作者に確かめるまでは上半分だけを使う方針を変えない。採らなかった案:鳥の切れた縁を描き足して閉じる(作者の絵ではなくなる)。鳥を絵の列から外す(作者の絵がある 4 作品の 1 つで、ux-motivate の決定と食い違う)。変更する条件:作者がついよみの鳥の全身の絵を用意したとき。
