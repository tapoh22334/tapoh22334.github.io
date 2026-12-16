# 要求充足マップ — tapoh.net を Astro で作り直す

構築契約の O5 である。要求ごとに、実装した箇所と、それを確かめる検査を並べる。検査の列の `ci` は `npm run ci`(ビルド・`scripts/check-all.mjs`・`tests/unit/`)で、GitHub のランナーで PR ごとに動く。`e2e` は `npm run e2e`(`tests/e2e/`)で、受入の段で手元で動かす。

| 要求 | 実装箇所 | 検証 |
|---|---|---|
| REQ-001-001 | `src/pages/index.astro` の絵の列(`.stage`)。絵は `public/img/` の 4 匹。線は `src/styles/global.css` の `.stage` の背景 | e2e:`tests/e2e/top.spec.mjs` の 390×844・1440×900 の最初の画面と、4 つのリンク先 |
| REQ-001-002 | `src/pages/index.astro` の `.intro` の 1 文目 | e2e:`top.spec.mjs` の最初の画面 |
| REQ-001-003 | `src/pages/index.astro` の `#works`。行は `src/content/works/*.yaml` の `order`・`title`・`kind`・`one` | e2e:`top.spec.mjs` の 10 件の順と種類の印。ci:`content.config.ts` の `kind` の列挙 |
| REQ-001-004 | `src/styles/global.css` の `.works`・`.list`(DESIGN.md の値) | e2e:`top.spec.mjs` の一覧の先頭の位置 |
| REQ-001-005 | `src/components/SnsSentence.astro`(トップでは主語なし) | e2e:`top.spec.mjs` の SNS のリンクの計算後のスタイルと位置 |
| REQ-001-006 | `src/pages/[...path].astro` の `.work-top`(動画は `.video`)。実物は作品のデータの `media` | e2e:`work.spec.mjs` の 10 件 × 2 つの画面幅 |
| REQ-001-007 | `src/components/GetLinks.astro`(作品のページとまとめのページで共通)。文の形は `content.config.ts` の `getLink.label` の正規表現 | ci:schema。e2e:`work.spec.mjs` の「同じ部品から出力される」 |
| REQ-001-008 | `src/styles/global.css`(`ui-samples/tokens.css` の写し) | ci:`scripts/checks/css.mjs` と `tests/unit/checks.test.mjs` の 7 つの違反例。e2e:`work.spec.mjs` の a 要素の計算後のスタイル |
| REQ-001-009 | 作品のデータの `get[].env`・`note`。`GetLinks.astro` がリンクの直後に置く | e2e:`work.spec.mjs` の鳩時計時報とマキョウ。事実の照合は受入の層 2 |
| REQ-001-010 | 作品のデータの `status`。`index.astro`・`Summary.astro`・`GetLinks.astro` が「現在は利用できない」を出す | ci:`tests/unit/build.test.mjs` の状態を直す試験。e2e:`top.spec.mjs`・`work.spec.mjs` |
| REQ-001-011 | `src/pages/[...path].astro` の YouTube の iframe(`youtube-nocookie.com`) | e2e:`work.spec.mjs` の動画の 2 ページ |
| REQ-001-012 | 作品のデータの `repo`。`src/components/Tail.astro` が「GitHub でソースコードを見る」を出す | e2e:`work.spec.mjs` のリポジトリのリンク |
| REQ-001-014 | `src/content/works/uma.yaml`・`jbdrawer.yaml` の `sections` | e2e:`work.spec.mjs` の記事の見出しと画像のパス(概要の図の差は deviations.md の D-1) |
| REQ-001-015 | 既存の URL の経路は作品のデータの `path`。画像は `public/assets/`。sitemap は `src/pages/sitemap.xml.ts` | ci:`scripts/checks/urls.mjs` と `scripts/legacy-paths.txt`(sha256 で同じバイト列を見る)、`checks.test.mjs` の削除する試験 |
| REQ-001-016 | `public/privacy/b2449b597dadec57/index.html`(PR #3 の HTML)。sitemap に入れない | e2e:`legacy-and-common.spec.mjs` の robots・sitemap・どこからもリンクしない |
| REQ-001-017 | `src/content/works/makyo.yaml` の `get[0].href` | e2e:`work.spec.mjs` のマキョウ |
| REQ-001-018 | `src/site.json` の `teasimulation`。`src/layouts/Base.astro` の足元 | ci:`build.test.mjs` の設定を替える試験。e2e:`top.spec.mjs` の全ページ |
| REQ-001-019 | `src/layouts/Base.astro` の頭の部分 | e2e:`top.spec.mjs` の全ページ |
| REQ-001-020 | `src/layouts/Base.astro` の og:*。画像は作品のデータの `og`(`public/og/`、`scripts/make-og.sh`) | e2e:`legacy-and-common.spec.mjs` の共有のカード。ci:`scripts/checks/images.mjs` |
| REQ-001-021 | `src/styles/global.css`(`min-width: 0`・`pre` の横送り) | e2e:`top.spec.mjs`・`work.spec.mjs` の 5 つの幅の scrollWidth と font-size の最小値 |
| REQ-001-022 | `scripts/allowed-images.txt` に入れた画像だけを参照する | ci:`scripts/checks/images.mjs` と `checks.test.mjs` の爆発の絵の試験 |
| REQ-001-023 | 作品のデータの各欄の `source`。`src/content.config.ts` が `_design/works/` のファイルと見出しの実在を確かめる | ci:`build.test.mjs` の出典を削除する試験・存在しない節の試験。文の照合は受入の層 2 |
| REQ-001-024 | `src/components/Tail.astro`(主語つきの SNS の文・リポジトリ・トップへのリンク) | e2e:`work.spec.mjs` の末尾 |
| REQ-001-025 | `GetLinks.astro`(1 行に 1 つ)と `global.css` の 600px 未満の `.get a.go`(上下 7px) | e2e:`work.spec.mjs` の 390×844 のリンクの高さ |
| REQ-001-030 | `src/pages/404.astro`(/ と /#works へのリンク) | ci:`scripts/checks/links.mjs` がアンカーを見る。e2e:`legacy-and-common.spec.mjs` の /others/ など |
| REQ-001-031 | `scripts/checks/links.mjs` | ci:`checks.test.mjs` の存在しない画像・ページ・アンカーの試験 |
| REQ-001-032 | `src/pages/[...path].astro` の iframe の直下の「YouTube で見る」 | e2e:`work.spec.mjs` の埋め込みを遮断する試験 |
| REQ-001-033 | JavaScript を出力しない(Astro の既定。島を使わない) | ci:`scripts/checks/nojs.mjs` と `checks.test.mjs` の試験。e2e:`legacy-and-common.spec.mjs` の JavaScript を無効にした場合 |
| REQ-001-034 | `Base.astro` の Google Fonts の読み込み(`display=optional`)と、`global.css` の代わりの書体の並び | e2e:`legacy-and-common.spec.mjs` のウェブフォントを遮断した場合 |
| REQ-001-035 | `src/components/SnsSentence.astro` | ci:`build.test.mjs` の X を空にする試験・X と YouTube を空にする試験 |
| REQ-001-036 | `src/content.config.ts` の `getLink.href`(URL の必須)と、研究以外の作品の入手先の必須 | ci:`build.test.mjs` の入手先を空にする試験 |

REQ-001-013 は非スコープで、実装していない(requirements.md の「非スコープ」)。
