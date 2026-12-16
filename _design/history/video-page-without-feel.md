---
id: video-page-without-feel
kind: decision
scope: design
parent: 001-astro-site
decided_by: session
title: "動画の作品のページの主な意図は「味わわせる」であるが、ワークフローに vf-feel を足さず、画面の骨組みを vf-ux で決める"
date: 2026-12-16
based_on: ["own-art-only", "owner-delegates-round2-pick"]
sources: ["value/001-astro-site/intent.md#族への振り分け", "docs/workflows/2026-12-16-astro-site.json"]
---

AI の暫定の判断である。ワークフローは、vf-intent が「味わわせる」を出したら列を組み直すと書いていた。動画のページで味わわせるのは YouTube の埋め込みの中の動画そのもので、サイトが設計できる面は題・1 文・埋め込みと案内のリンクの位置だけである。これらは CONF-012(再生中は案内を目立たなくする)で決まるため、vf-feel を通さない。変更する条件:動画の作品のページに、埋め込み以外の体験(動画の場面の画像・音)を足すと決めたとき。
