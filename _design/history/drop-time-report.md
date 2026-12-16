---
id: drop-time-report
kind: decision
scope: design
parent: 001-astro-site
decided_by: session
title: "鳩時計時報のページの時報の文を外し、作品の働きは 1 文と実画面で伝える"
date: 2026-12-16
based_on: ["own-art-only", "owner-delegates-round2-pick"]
sources: ["value/001-astro-site/design-review.md", "value/001-astro-site/articulation.md"]
---

AI の暫定の判断である。design-review の 1 回目で、essence の観点が「作品にない見せ方をサイトが作っている」と指摘した(重大度 3。オーナーが teasimulation-site で退けた、作品にない数字の演出と同じ形)。visual の観点も、時報の文が題と 1 文より大きく出ると指摘した。articulation の第 3 段でも、外したときに失うものはなく、固定の文でも作品の説明は伝わると判定していた。そのため E-018 を omittable に替え、REQ-001-013 と UF-001-015 を非スコープに移した。サイトは JavaScript を使わなくなった。採らなかった案:時報の文の隣に、アプリの読み上げの音声を押したときだけ鳴らすリンクを置く(motion の観点の案。手元に音声ファイルを確かめておらず、要素を足すことになる)。変更する条件:依頼者が完成したページを見て、時報の文を求めたとき。
