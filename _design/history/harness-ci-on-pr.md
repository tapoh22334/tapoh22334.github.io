---
id: harness-ci-on-pr
kind: decision
scope: design
parent: 001-astro-site
decided_by: session
title: "PR では GitHub のランナーで astro build と 5 つの静的な検査を実行し、Pages は master への push でだけ公開する。E2E は CI に入れず受入で実行する"
date: 2026-12-16
based_on: ["own-art-only", "owner-rejects-ai-look", "works-facts-fixed", "adopt-astro"]
sources: ["value/001-astro-site/harness.md", "docs/process/defect-classes.jsonl", "docs/workflows/2026-12-16-astro-site.json"]
---

AI の暫定の判断である。欠陥クラスを、この案件で実際に起きたもの(道具の既定の見た目 2 回・作者の絵でない画像 1 回・作品の事実との食い違い 3 回・文体の揺れ 2 回・390px のはみ出し 1 回)から `docs/process/defect-classes.jsonl` に記録し、ゲートを対応づけた。PR の job は、astro build・内部のリンク・既存の URL・画像の許可の一覧・CSS の禁止の 5 つを、公開リポジトリのため GitHub のランナーで実行する。Pages の job は master への push でだけ動かし、同じ検査を通ったときだけ公開する。外部のリンクの応答は検査しない(makyo.tapoh.net が停止するたびに公開が止まる)。E2E(最初の画面とはみ出しの計測)は、ブラウザの導入で CI が長くなるため受入の段で実行する。日本語の文書と画面の文言は、コミットごとに ja-review を通す。採らなかった案:E2E を CI に入れる(費用に対して、静的な検査で検出できない欠陥が 1 クラスだけ)。視覚の回帰の検査を入れる(基準の画像がない)。セルフホストのランナーを使う(公開リポジトリでは、フォークの PR が家庭内のマシンでコードを実行できる)。変更する条件:公開のあとに、はみ出しや最初の画面の崩れが CI を通って公開されたとき。
