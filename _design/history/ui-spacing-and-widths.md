---
id: ui-spacing-and-widths
kind: decision
scope: design
parent: 001-astro-site
decided_by: session
title: "余白を 4/16/40/72px の 4 段、内容の最大幅を 1040px、文字の段を 34/22/17.5/14px にし、一覧は 820px 未満で 2 段にする"
date: 2026-12-16
based_on: ["round2-pick-cast", "owner-impression-words", "review-r2-close", "handoff-rules-after-review"]
sources: ["value/001-astro-site/DESIGN.md#layout", "value/001-astro-site/ui-samples/shots/index-820.jpg", "value/001-astro-site/ui-samples/shots/hatodokei-1180.jpg"]
---

AI の暫定の判断である。`ux/README.md` が名前だけを決めた余白の 4 段に、見本 E の余白(行の内 4px・行の上下 14px・節の間 48〜64px)を丸めた 4・16・40・72px を入れた(600px 未満では 4・12・32・56px)。文字の段は、隣り合う比を 1.25 以上にする決まりから 28・22・17.5・14px にした。レビューで実画面が題より強いと指摘されたため、1024px 以上の題を 34px にした(`value/001-astro-site/ui-review.md` の指摘 4)。内容の最大幅は、1180 で左右の余白 48px に収まり、2 列の作品のページで文字と実画面の列がそれぞれ約 490px になる 1040px にした(2 列は 1:1)。鳩時計時報の設定画面はこの幅で行の文字が読める。トップの一覧は、820 では作品名と 1 行が 1 段に収まり、600px を切ると収まらないため、820px 未満で 2 段にした。4 つの幅のトップと鳩時計時報のページ、マキョウと vvcore のページを撮って確かめた(`ui-samples/shots/`)。採らなかった案:見本 E の 880px を採る案(2 列の実画面が 450px ほどになり、設定画面の文字が読みにくい)。8 の倍数の 5 段以上の尺度を採る案(段が増え、名前の 4 段と対応しなくなる)。変更する条件:依頼者が完成した画面を見て、余白が広すぎる・詰まりすぎると指摘したとき。
