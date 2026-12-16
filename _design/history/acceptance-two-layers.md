---
id: acceptance-two-layers
kind: decision
scope: design
parent: 001-astro-site
decided_by: session
title: "受入を、機械判定の 42 シナリオと、構築の前に固定した 4 つの判断判定(事実の照合・印象・AI っぽさ・文体)に分ける"
date: 2026-12-16
based_on: ["works-facts-fixed", "own-art-only", "owner-impression-words", "owner-rejects-ai-look"]
sources: ["value/001-astro-site/acceptance/", "value/001-astro-site/acceptance/judged-criteria.md"]
---

AI の暫定の判断である。16 のユーザフローと 31 の要求のすべてを、42 のシナリオで網羅した(check-coverage.py が合格)。中核の 4 つのフローには、失敗経路のシナリオ(はみ出し・リンク切れ・既存の URL の欠落・爆発の絵の混入・JavaScript の停止)を付けた。最初の画面に入るかは、4 匹の絵・リンク・文ごとに上端と下端で測り、外接矩形の全体で判定しない。作品の事実は、作品のデータの各文に出典の欄を持たせ、欄の有無と実在と、価格・人数・状態・URL・旧名を機械で照合する。文が出典の節の事実に合うかは、別のエージェントが文ごとに判定する(J-FACT)。既存の URL として残す makyo-thumbnail.jpg は、ファイルとしては置き、どのページからも参照しないことを確かめる(REQ-001-015 と REQ-001-022 を両立させる)。採らなかった案:印象を AI の判定だけで合格にする(依頼者の確認の代わりにならない)。事実をすべて人の目で照合する(機械で照合できる事実まで主観で判定することになる)。変更する条件:構築の段で、作品のデータに出典の欄を持たせられないと分かったとき。
