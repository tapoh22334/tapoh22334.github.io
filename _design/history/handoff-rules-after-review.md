---
id: handoff-rules-after-review
kind: decision
scope: design
parent: 001-astro-site
decided_by: session
title: "文言の正本・語り手・色と線と文字の段・画面幅の段を、作る側に渡す決まりとして ux/README.md に置く"
date: 2026-12-16
based_on: ["owner-rejects-ai-look", "owner-impression-words", "accent-blue", "link-teasimulation", "owner-success-is-follow-or-install"]
sources: ["value/001-astro-site/design-review.md", "value/001-astro-site/ux/README.md"]
---

AI の暫定の判断である。design-review の 1 回目で、6 つの観点から、同じ原因の指摘が重なった。ワイヤーフレームの文と後の段の文が食い違い、どれが正本か書かれていない(writing・essence・generic・owner)。作図の道具の既定値(藍のリンク・system-ui・角の丸み・罫線)が製品の値に見える(generic・visual・owner)。印象の 4 語を担う決定がない(owner・essence)。色の意味・文字の段・画面幅の段・実画面の枠の規則がない(visual・generic)。指摘を一つずつ直さず、原因を「作る側に渡す決まりがない」とまとめ、ux/README.md の 1 節に置いた。文言の正本は ux-motivate/design.md と ux-learn/sequence.md にした。語り手はサイトの三人称にし、作者を「tapoh」と呼ぶ。線は絵の列の地面の 1 本だけにし、一覧の罫とフッターの線を外した。差し色 #1565C0 は鳩時計時報の設定画面の青から取ったことを書き、意味を「文の中で行き先を言うリンク」に限った。X と YouTube の URL をどちらも空にしたときは、GitHub の句を SNS の文の位置に出し、どのページからもフォローの経路を残す(REQ-001-035)。採らなかった案:作品のページの見出しを問いの形にする(owner の観点の案。writing の観点が、オーナーの退けた問いの形の見出しと同じ形だと指摘したため、慣例の語「機能」「概要」にした)。
