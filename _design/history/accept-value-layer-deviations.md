---
id: accept-value-layer-deviations
kind: decision
scope: design
parent: 001-astro-site
decided_by: session
title: "逸脱報告の D-1〜D-3 は、実装に合わせて価値層の文を直す。REQ-001-006 に入手先のない研究の作品の扱いを足し、REQ-001-011 から /game/ を外し、記事の節の照合は概要の図だけ写真を外した版で行う"
date: 2026-12-16
based_on: ["construct-jbdrawer-overview"]
sources: ["value/001-astro-site/deviations.md", "value/001-astro-site/requirements.md", "value/001-astro-site/acceptance/02-work-pages.feature"]
---

AI の暫定の判断である。構築の段は、価値層の文書どうしの 3 つの食い違いで、片方に従って作った(`deviations.md` の D-1〜D-3)。受入の段で、従わなかった側の文を直した。D-1 は、02-work-pages.feature の記事の節に「概要の図は /img/jbdrawer-abstract-no-photo.svg で照合する」と書いた。D-2 は、REQ-001-011 の「か /game/」を外した。D-3 は、REQ-001-006 に「入手先のない研究の作品では、題・1 文・実物だけを収める」と書いた。受入シナリオに「入手先がないのは /jbdrawer/ だけ」の段を足し、E2E に同じ試験を 1 件足した。どれも、実装を変えずに文書を事実と新しい決定に合わせる直しである。利用者に見える画面は変わらない。
