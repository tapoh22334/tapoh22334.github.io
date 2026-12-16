---
id: construct-jbdrawer-overview
kind: decision
scope: design
parent: 001-astro-site
decided_by: session
title: "手書き風に描く AI の概要の図は、左端の写真を点線の枠「入力画像」に替えた版を /img/ に置いて使い、元の図は既存の URL のためにだけ残す"
date: 2026-12-16
based_on: ["own-art-only", "learn-keep-article-order"]
sources: ["value/001-astro-site/ux-learn/check.md#作者に確かめる事実この段で見つけたもの", "public/img/jbdrawer-abstract-no-photo.svg", "value/001-astro-site/deviations.md"]
---

AI の暫定の判断である。`ux-learn/check.md` は、概要の図(`assets/images/jbdrawer-abstruct.svg`)の左端のマヌルネコの写真の出所を作者に確かめるまで、写真の部分を除いて使うと決めていた。元の図から、埋め込みの写真を点線の枠と「入力画像」の文字に替え、diagrams.net の編集用のデータを除いた版を `public/img/jbdrawer-abstract-no-photo.svg` に作った。枠を置いたのは、写真を消しただけでは「何を入れてシステムに入力するか」が図から読めなくなるためである。元の図のファイルは、既存の URL を壊さないため同じパスに残し、どのページからも参照しない。受入シナリオ(02-work-pages.feature の記事の節)は、元の画像のパスが新しいページにあることを求めており、この判断と食い違う。逸脱報告(`value/001-astro-site/deviations.md`)に書いた。変更する条件:作者が、写真は自分で撮ったものだと答えたとき。元の図に戻す。
