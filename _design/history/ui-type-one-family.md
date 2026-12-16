---
id: ui-type-one-family
kind: decision
scope: design
parent: 001-astro-site
decided_by: session
title: "書体は Zen Kaku Gothic New の 1 系統にし、欧文と数字もその字形で組む。図録の書体(Noto Serif JP)は比べて採らない"
date: 2026-12-16
based_on: ["link-teasimulation", "owner-impression-words", "owner-rejects-ai-look", "review-r2-close"]
sources: ["value/001-astro-site/DESIGN.md#typography", "value/001-astro-site/ui-samples/type.html", "https://github.com/tapoh22334/teasimulation-site/issues/17#issuecomment-7504123531"]
---

AI の暫定の判断である。依頼者が teasimulation-site で取り入れると決めた「図録」の書体は、同リポジトリの `research/history/adopt-zuroku-font.md` から、Noto Serif JP の 1 系統で組む書体だと確かめた。同じ文と同じ値で Zen Kaku Gothic New と並べた見本(`ui-samples/type.html`)を作り、Zen Kaku Gothic New を採った。Noto Serif JP はいまの Tea / Simulation のサイトの書体で、依頼者は tapoh.net の見た目を Tea / Simulation の明朝と分けると決めている(link-teasimulation)。また、明朝の細い横画は作者の太い輪郭の絵と線の調子が合わない。図録の組み方のうち、1 系統の書体で和文・欧文・数字を組む点は取り入れ、別の欧文書体を足さない。Inter などを足すと、どこにでもある組み方になるためである。本文の字間は 0 にした(0.02em では仮名が離れて読みにくかった)。採らなかった案:Noto Serif JP を採る案(Tea / Simulation と同じ見た目になる)。欧文だけ別の書体にする(既定の組み方に見え、線の調子がずれる)。変更する条件:依頼者が比較の見本を見て、図録の書体を tapoh.net にも使いたいと言ったとき。そのときは link-teasimulation の「明朝を使わない」を依頼者に確かめ直す。
