---
id: makyo-art-scope
kind: decision
scope: design
parent: 001-astro-site
decided_by: session
title: "マキョウのサムネイルは爆発の絵を含むため使わず、実画面の画像は作者に確かめるまで上半分だけを使う"
date: 2026-12-16
based_on: ["own-art-only", "art-is-owners-own"]
sources: ["value/001-astro-site/design-review.md", "_design/works/makyo.md#作者の回答2026-12-08"]
---

AI の暫定の判断である。design-review の 1 回目で、owner の観点が `assets/images/makyo-thumbnail.jpg` の背景にきのこ雲の爆発の絵があると指摘した(重大度 4)。画像を開いて確かめた。作者の回答は「ほぼ自分で作成。爆発のイラストのみAI」であり、このサムネイルは爆発の絵を含むため、ページにも共有のカードにも使わない(REQ-001-022 に足した)。共有のカードには、絵の列と同じビーバーの切り抜き(`_design/tiles/img2/beaver.png`)を使う。実画面の `makyo-play-image.png` には、きのこ雲の絵がない。ミサイルの煙と爆弾の絵は、回答の「爆発のイラスト」に当たらないと解し、作者の絵として使う。design-review の 2 回目で、owner の観点が、ミサイルの煙と爆弾の絵の作者は確かめていないと指摘した(重大度 3。own-art-only)。そのため、作者に確かめるまでは、画像の上半分(4 人の情報の帯と上の 2 区画)だけを切り抜いて使い、煙と爆弾の区画を出さない。変更する条件:作者が、煙と爆弾の絵も自分で描いたと答えたとき。画像の全体を使う。
