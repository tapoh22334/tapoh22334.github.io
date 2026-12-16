---
id: screen-font-subset
kind: decision
scope: design
parent: 001-astro-site
decided_by: session
title: "Zen Kaku Gothic New は、サイトで使う文字だけを text= で指定した 1 つの URL で読み込み、ページの中で書体が混ざらないようにする"
date: 2026-12-16
based_on: ["construct-font-optional", "owner-impression-words"]
sources: ["value/001-astro-site/screen-review.md#判定と対処", "src/lib/font-subset.mjs"]
---

AI の暫定の判断である。画面の段のレビューで、トップから作品のページへ移ると、同じ行の中で仮名と漢字の書体が混ざることが分かった。Google Fonts の和文は文字の範囲ごとに 100 個以上のファイルに分かれる。font-display: optional のもとでは、100ms 以内に取得できたファイルの字だけが Zen Kaku Gothic New になる。construct-font-optional は、行の組み直しを避けるために optional を選んだ。しかし、この混ざり方は考えていなかった。ビルドの後に全ページの本文の字を収集し、Google Fonts の URL に text= を付けて全ページで同じ URL にした。書体のファイルは太さごとに 1 つ(各 約 62KB)になり、1 ページの中ではすべての字が同じ書体になる。optional は保った。採らなかった案:swap(読み込みの完了で行が組み直される)。書体の自前の配信と preload(元の書体のファイルを入手して切り出す工程が要る)も採らなかった。変更する条件:作品の文が増えて URL が長くなりすぎたとき。初めて開いたページで Zen Kaku Gothic New が見えないことを、依頼者が問題にしたときである。
