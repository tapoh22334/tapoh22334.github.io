---
id: construct-font-optional
kind: decision
scope: design
parent: 001-astro-site
decided_by: session
title: "Zen Kaku Gothic New は Google Fonts から font-display: optional で読み込み、代わりの書体の寸法はそろえない"
date: 2026-12-16
based_on: ["ui-type-one-family"]
sources: ["value/001-astro-site/DESIGN.md#読み込み", "value/001-astro-site/ux/states.md", "src/layouts/Base.astro"]
---

AI の暫定の判断である。`DESIGN.md` は、代わりの書体の寸法を size-adjust でそろえて swap にし、そろえられないときは optional にすると決めていた。代わりの書体は端末の和文のゴシック体(ヒラギノ角ゴシック・游ゴシックなど)で、端末ごとに違う。Astro の fonts の機能が作る代わりの書体の寸法は、欧文の書体(Arial など)の寸法から計算するため、和文の字幅に合わない。そのため寸法をそろえられないと判断し、optional にした。初めて開いた人は、読み込みが 100ms ほどで済まなければ端末の書体で読み、2 回目から Zen Kaku Gothic New で読む。差し替えで行の折り返しと入手先の位置が変わることはない。採らなかった案:swap(差し替えで行の位置が変わる)。フォントの自前の配信(Astro の fonts の機能。読み込みは速くなるが、和文の分割ファイルが 3 つの太さで数百になり、寸法の問題は残る)。変更する条件:依頼者が、初めて開いたときに Zen Kaku Gothic New で見えないことを問題にしたとき。自前の配信と preload を試す。
