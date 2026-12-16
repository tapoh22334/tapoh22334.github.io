---
id: learn-keep-article-order
kind: decision
scope: design
parent: 001-astro-site
decided_by: session
title: "記事の作品は既存の節の順と図を保ち、最初の画面に結果の図、仕組みの節にモデルの一文と予測の問いを足す"
date: 2026-12-16
based_on: ["works-facts-fixed", "owner-delegates-round2-pick"]
sources: ["value/001-astro-site/ux-learn/sequence.md", "value/001-astro-site/ux-learn/check.md"]
---

AI の暫定の判断である。/uma/ と /jbdrawer/ は、既存の記事の内容を欠かさないことを要件にした(REQ-001-014)。そのため節を並べ替えず、最初の画面に結果の図を置いた。各節の冒頭にはモデルの一文と予測の問いを足した。手書き風に描く AI は「2023 年の時点では」と明示し、2026 年の研究の結果は書かない。採らなかった案:結果の節を仕組みより前に移す(既存の記事の順が崩れ、予測の問いの答えが先に出る)。模擬の読者の結果で、/uma/ の予測の問いをモデルの一文の後ろに移した。
