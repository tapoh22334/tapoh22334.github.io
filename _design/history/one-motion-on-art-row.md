---
id: one-motion-on-art-row
kind: decision
scope: design
parent: 001-astro-site
decided_by: session
title: "動きは絵の列にだけ置き、ポインタかフォーカスで絵が作品の働きから取った動きを 1 回する"
date: 2026-12-16
based_on: ["round2-pick-cast", "owner-delegates-round2-pick"]
sources: ["value/001-astro-site/design-review.md", "value/001-astro-site/ux/README.md", "_design/research/45-review.md"]
---

AI の暫定の判断である。design-review の 1 回目で、motion の観点が、サイト全体の動きを一律に置かないと決めた点を指摘した(重大度 3。オーナーが teasimulation-site で、止まったままの主役を悪い例とした形)。`_design/research/45-review.md` も、動きは方向が決まった後に 1 か所だけ試すと書いていた。そのため絵の列だけに、ポインタを載せたときかフォーカスしたときに 1 回だけ動く動きを置く。鳩は鳩時計の鳩のように前へ出て戻る。ビーバーはチャージのようにかがんで伸びる。ひよこはスライダーを引くように下がって戻る。ついよみの鳥は首を傾ける。1 枚の絵の移動・回転・伸縮だけで作り、絵を描き直さない(作品の画像の撮り直しは非スコープ)。動きを減らす設定では動かさない。採らなかった案:画面に入ったときにも動かす(目が止まる要素を絵の列の 1 つにする方針は保てるが、読み込みのたびに動き、落ち着きを損なう)。動きを置かない(作品の働きを示す材料を使わないことになる)。変更する条件:依頼者が完成したものを見て、動きを AI っぽい・幼いと指摘したとき。
