---
id: one-page-per-work
kind: decision
scope: design
parent: 001-astro-site
decided_by: session
title: "作品は 1 作品 1 ページにし、複数の作品を載せていた /works/ と /game/ はまとめのページとして残す"
date: 2026-12-16
based_on: ["works-facts-fixed", "owner-delegates-round2-pick"]
sources: ["value/001-astro-site/requirements.md#url-の対応要求の前提", "value/001-astro-site/ux/ia.md"]
---

AI の暫定の判断である。旧サイトの /works/ はアプリ 4 件、/game/ は動画 2 本を 1 ページに載せていた。既存の URL を壊さないため、2 つはまとめのページとして残し、/works/hatodokei/ などの作品のページを下に足した。1 作品を載せていた /online-game/・/oss/・/uma/・/jbdrawer/ は、そのまま作品のページにした。マーブルランの 2 本は別の作品であるため、別のページにした。採らなかった案:既存の URL のページに作品を並べたままにする(作品のページの最初の画面に入手先を置けず、共有のカードも作品ごとに出せない)。旧 URL を新しいページへ転送する(GitHub Pages はサーバーの転送を持たず、meta refresh の転送ページが増える)。
