---
id: review-r1-open-conflicts
kind: decision
scope: design
parent: 001-astro-site
decided_by: session
title: "design-review の 1 回目で優先の順では決まらなかった衝突を、推奨で暫定に決め、依頼者の判断として残す"
date: 2026-12-16
based_on: ["owner-delegates-round2-pick", "owner-success-is-follow-or-install", "link-teasimulation"]
sources: ["value/001-astro-site/design-review.md"]
---

AI の暫定の判断である。依頼者は実装の判断を推奨で作り切るよう求めた(owner-delegates-round2-pick)ため、衝突は推奨で決め、依頼者が見て直せるように残す。(1) スマートフォンのトップで、絵の列を大きくするか、SNS の文を最初の画面に入れるか。REQ-001-002 を保ち、SNS の文を最初の画面に入れる。自己紹介を本文の大きさに下げて空いた高さで両立させる。(2) 作品のページの 390 の幅で、実画面を大きくするか、入手先を最初の画面に入れるか。文字を先に置き、実画面は切らずに縮める(VH-002 を保つ)。(3) フッターの Tea / Simulation のリンクで、関係を説明するか。tapoh と Tea / Simulation の関係は依頼者だけが知る事実であるため説明せず、「Tea / Simulation を YouTube で見る」とだけ書く。(4) 絵の列の動きのために、絵を部品に分けて描き直すか。描き直さず、1 枚の絵の移動・回転・伸縮で作る。
