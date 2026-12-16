---
id: ui-accent-from-bird
kind: decision
scope: design
parent: 001-astro-site
decided_by: session
title: "差し色をついよみの鳥の影の青から取った #4c5ca7 にし、地を同じ色相のわずかに冷たい白 #f8f9fd にする"
date: 2026-12-16
based_on: ["accent-blue", "owner-rejects-ai-look", "owner-impression-words", "review-r2-close"]
sources: ["value/001-astro-site/DESIGN.md#colors", "value/001-astro-site/design-review.md"]
---

AI の暫定の判断である。design-review の 2 回目は、仮の差し色 #1565C0 が Material Design の blue 800 と同じで道具の既定値に見えるとし、作者の絵の青から取り直すことを vf-ui に渡した。4 匹の絵を減色して調べると、鳩は灰色と薄紫で青を持たず、青を持つのはついよみの鳥だけだった。鳥の体 #9C9CFE は色相 282 で紫に近いため、影の #99ACF2 の色相 272 を採り、明度 0.50・彩度 0.12 に下げた。地 #f8f9fd で 5.88:1 である。道具の既定の青 16 色から OKLab で 0.029 以上離れている。地は同じ色相の明度 0.983・彩度 0.005 にし、真っ白・生成り・GitHub と Tailwind の既定の淡い色を避けた。地面の線は絵の輪郭の色 #252524 にした。採らなかった案:#1565C0 を保つ(既定値に見える)。鳥の体の色相 282 を使う(紫に近くなり、青系という依頼者の決定から外れる)。彩度 0.16 にする(既定の indigo に近づく)。変更する条件:依頼者が完成した画面を見て、青が紫に見える・暗すぎると指摘したとき。
