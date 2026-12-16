# 構築の設計記録 — tapoh.net を Astro で作り直す

構築契約の O2 である。何をなぜそう作ったかを、従った設計の入力(I7)ごとに書く。エンジンは native(superpowers の手順)で、spec-kit は使っていない。静的なサイトの 1 つのリポジトリで、spec-kit の設計記録の構造が見合わないためである。

## 構成

Astro をリポジトリの根に置いた。Jekyll のファイルはすべて外した(一覧は tasks.md の T-01)。

| 場所 | 中身 |
|---|---|
| `src/content/works/*.yaml` | 作品のデータ。1 作品 1 ファイルで、経路(`path`)・題・種類・1 行・1 文・状態・入手先・実物・本文・リポジトリ・共有のカードの画像を持つ |
| `src/content.config.ts` | 作品のデータの型(zod)。文の欄の出典と、入手先の URL を検査する |
| `src/site.json` | サイトの設定。SNS の URL と、Tea / Simulation のリンク |
| `src/pages/index.astro` | トップ |
| `src/pages/[...path].astro` | 作品のページ 10 件(経路は作品のデータの `path`) |
| `src/pages/works/index.astro`・`src/pages/game/index.astro` | まとめのページ(`src/components/Summary.astro`) |
| `src/pages/404.astro`・`src/pages/sitemap.xml.ts` | 404 と sitemap |
| `src/components/` | 入手先の行(`GetLinks`)・SNS の文(`SnsSentence`)・末尾(`Tail`)・まとめ(`Summary`) |
| `src/styles/global.css` | 全体の CSS。`ui-samples/tokens.css` を変数の名前のまま移し、末尾に構築の段で足した部品を置いた |
| `public/` | 既存の画像(`assets/images/`・`assets/icon/`)・プライバシーポリシー・CNAME・絵と実画面(`img/`)・共有のカード(`og/`) |
| `scripts/` | 検査(`check-all.mjs` と `checks/`)・既存の URL の一覧・画像の許可の一覧・共有のカードの画像を作る script・E2E 用の配信 |
| `tests/unit/`・`tests/e2e/` | 検査の試験と、受入シナリオの E2E |
| `.github/workflows/` | PR の検査(`ci.yml`)と Pages への公開(`pages.yml`) |

spike-b から引き継いだのは、作品を 1 件 1 項目のデータに書き、トップ・まとめ・作品のページをそこから作る形だけである。見た目と文は引き継いでいない。

## 従った設計の入力

### ux/(画面の構成)

- サイトの木(`ux/ia.md`):既存の URL のうち 1 作品を載せていたもの(/online-game/・/oss/・/uma/・/jbdrawer/)は作品のページにし、/works/ と /game/ はまとめのページにした。作品のページの経路は作品のデータの `path` に書き、1 つのページの型から作る。
- ナビゲーション:頭の部分はサイト名だけにした。まとめのページへのリンクはトップからも作品のページからも置かない。
- 最初の画面(`ux/wireframes/`):作品のページは、題・1 文・入手先を左に、実物を右に置く(1024px 以上)。1024px 未満では文字を先に置く。動画のページは、埋め込みの直下に「YouTube で見る」を置くため、どの幅でも 1 列にし、埋め込みの幅を 720px までにした。
- 状態(`ux/states.md`):JavaScript を出力しない。外部のリンクの応答は検査しない。存在しない URL は 404.html で受ける。

### DESIGN.md(見た目)

- 色・書体・余白・幅の値は、`ui-samples/tokens.css` の変数をそのまま使った。足した部品(研究の種類の印・動画・記事の図・まとめのページ・404)も、既存の変数だけで組み、新しい色と余白の値を足していない。
- 線は絵の列の地面の 1 本だけで、角の丸み・影・動き・面を使っていない。`scripts/checks/css.mjs` が出力の CSS で確かめる。
- 絵の列の 4 匹は、元の絵を高さ 320px(表示の 2 倍)に縮め、`public/img/` に置いた。`width` と `height` を指定した。マキョウは `beaver-hi.png` から縮めた。
- 実画面は、鳩時計時報が `ui-samples/img/hatodokei-ui-1.png`、マキョウが `ui-samples/img/makyo-play-top.png`(上半分)、sstimer とついよみが BOOTH の窓だけの画像、ミニポモが既存の `minipomo-window-capture.png` である。
- 書体の読み込みは、決まりが認めた代わりの手(`font-display: optional`)を採った(deviations.md の D-4)。

### ux-motivate/design.md と ux-learn/sequence.md(文言)

- 画面の文は 2 つの文書の文の案を「です・ます」に替えて写した。それを作品のデータに入れた。事実は `_design/works/` の節だけから取り、各欄に出典を書いた。
- SNS の文は、URL を空にした SNS の句を出さない。X と YouTube がどちらも空のときは GitHub の句を出す。X だけ・YouTube だけのときの文は要求に書かれていないため、残る句だけの文にした(「新しい作品ができると X で知らせています。」「動画を YouTube に載せています。」)。
- 記事の 2 件は、旧サイトの節(概要・仕組み・システム・結果)の順と文を保ち、最初の画面に結果の図を置いた。結果の図は最初の画面にだけ置き、結果の節は「最初の図」を指す文にした。

### harness.md(品質の制約)

- `npm run ci` は、astro build(作品のデータの型の検査を含む)・4 つの検査(リンク・既存の URL・画像・CSS)・検査の試験を順に実行する。CI と Pages の workflow は同じ `npm run ci` を通す。
- E2E は Playwright で `tests/e2e/` に置き、CI に入れない。`astro preview` は、Astro 7 では端末のない環境で背景のプロセスとして残るため、E2E の配信には GitHub Pages と同じ規則で dist/ を配信する `scripts/serve-dist.mjs` を使った。
- 既存の画像は、origin/master の sha256 を `scripts/legacy-paths.txt` に固定し、同じバイト列であることを見る。

## 構築の段のレビュー

上限は 1 回にした(レビューを 1 回実施して指摘を直し、終える)。

- product-design-reviewer(画面。1440 と 390 の全ページ):実画面の拡大と暗い背景(D-5・D-11)、記事の図の文字の小ささ(D-12)、/works/ のついよみの状態の重複(入手先の行の状態を、まとめのページでは出さないようにした)、コードの例のキーボードでの横送り(`tabindex="0"` とフォーカスの輪郭)、動画の埋め込みの幅(本文の幅 40em にそろえた)を直した。「非公式」の行の途中での折り返しと、ついよみの鳥の右端の欠け(見本と同じ)は直していない。
- code-practice-reviewer(コードと試験):JavaScript の不在の検査(`scripts/checks/nojs.mjs`)を足した。CSS の検査で、クラスで指すリンクの背景・接頭辞つきの影・変数の角の丸み・差し色の別名・入れ子を検出するようにした。HTML の読み方で、注釈と属性の値の「>」に誤って解釈しないようにした。画像の検査で、style 属性と a などから指す画像も照合するようにした。作品のデータの型で、知らない欄と https でない URL を失敗にした。PR の CI が 2 回実行されないよう、ci.yml の契機を pull_request だけにした。それぞれに試験を足した(合計 32 件)。直していない指摘は、HTML の本物のパーサの導入、作品の経路と順の重複の検査、見出しと動画の題の出典の欄、出力の SVG のファイルの中に埋め込まれた画像の照合である。

## 技術の選択

- Astro は、作業の時点の最新の 7.5.2 にした。spike-b は 5 系で作ったが、5 系には `npm audit` で重大の勧告が多数ある。7 系の内容の型(content layer と zod)は 5 系と同じ書き方で動いた。Node.js は 22.23.4 以上が要り、CI は 24 にした。
- sitemap は、統合の部品を足さず、`src/pages/sitemap.xml.ts` で作った。旧サイトと同じ /sitemap.xml の URL に置くためである(既定の部品は /sitemap-index.xml を出す)。
- 依存は astro と @playwright/test(開発用)だけである。
