---
id: accept-jfact-fixes
kind: decision
scope: design
parent: 001-astro-site
decided_by: session
title: "受入の J-FACT で記録と合わなかった文は、記録にある範囲の文に縮め、ソースを断定できない動画の 2 件からリポジトリへのリンクを外し、旧サイトの文の引用が記録から漏れていた 2 件は記録の側を補う"
date: 2026-12-16
based_on: ["works-facts-fixed", "thesis-one-twist"]
sources: ["value/001-astro-site/acceptance/results/", "value/001-astro-site/ux-learn/check.md#作者に確かめる事実この段で見つけたもの", "_design/works/marble.md#何をするものか"]
---

AI の暫定の判断である。受入の段で、作る側と別の AI が、作品のデータの文を 1 文ずつ `_design/works/` の記録と照合した(J-FACT)。108 の単位のうち 9 か所が記録と合わなかった。次のように直した。

- 記録にない動作や語を足していた文(鳩時計時報の「起動するとタスクトレイに入り」、sstimer の「画面の端に」、競馬の図の「AWS 上の」、vvcore の「無料の音声合成ソフト」、手書き風に描く AI の「実際の出力ではありません」)は、足した部分を外し、記録にある範囲の文にした。
- 競馬の「シンプルなニューラルネットワークにより走破時間を算出」と、手書き風に描く AI の「経験の生成を並列に行えるようにし、学習効率を向上させる」は、旧サイトのページにそのままある。記録の引用から漏れていただけなので、画面の文は変えず、`_design/works/uma.md`・`jbdrawer.md` に旧サイトの文を補った。
- 動画の 2 件の「GitHub でソースコードを見る」(tapoh22334/zunkoro)は、`marble.md` が「考えられる」「断定できない」と書くため外した。受入シナリオと REQ-001-012 の検証の文から zunkoro を外し、作者に確かめる事実に足した。
- トップの自己紹介の 1 文は、作品の事実ではなく `thesis-one-twist` の暫定の言い表しである。文は変えず、作者の言葉として出してよいかを確かめる事実に足した(ops#77(https://github.com/teasimulation/ops/issues/77) で利用者が選ぶ)。

変更する条件:作者が zunkoro を 2 本の動画のソースだと答えたとき、リンクを戻す。
