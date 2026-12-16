---
id: construct-og-cards
kind: decision
scope: design
parent: 001-astro-site
decided_by: session
title: "共有のカードの画像は、作者の 4 匹の絵から 1200×630 の画像を作り、絵のない作品とミニポモにはサイト共通の絵の列の画像を使う"
date: 2026-12-16
based_on: ["own-art-only", "makyo-art-scope"]
sources: ["scripts/make-og.sh", "public/og/site.png", "value/001-astro-site/ux-motivate/design.md"]
---

AI の暫定の判断である。`ux-motivate/design.md` の共有のカードの段は、共有のカードの画像を作者の絵にし、マキョウはビーバーの切り抜きを白の地に置くと決めていた。透過の画像をそのまま使うと、SNS によっては透過の部分が黒くなるため、地の色(#f8f9fd)の 1200×630 の画像を `scripts/make-og.sh` で作った。鳩時計時報は鳩、マキョウはビーバー、sstimer はひよこ、ついよみは紫の鳥である。絵のない作品(研究・ライブラリ・動画)のほか、ミニポモにもサイト共通の絵の列の画像を使う。ミニポモのトマトの絵は作者の絵だが、手元の絵は紹介画像から切り出した 256px の画像で、題字が重なっているためである。変更する条件:作者がトマトの絵を単独で用意したとき。ミニポモのカードをトマトにする。
