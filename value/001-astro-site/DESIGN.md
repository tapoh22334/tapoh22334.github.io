---
version: alpha
name: tapoh.net
description: 作者の手描きの 4 匹を 1 本の線に立たせ、作品を文字の一覧と文字のリンクで示す、個人の制作サイトの見た目
---

# tapoh.net の見た目

結論:地はわずかに冷たい白 #f8f9fd、差し色はついよみの鳥の影の青から取った #4c5ca7、書体は Zen Kaku Gothic New の 1 系統にする。題は 34px、本文は 17.5px にする。余白は 4/16/40/72px の 4 段、内容の最大幅は 1040px で、全ページの左端をそろえる。値はどれも AI の暫定の判断であり、依頼者は完成した画面を見て直せる。

見た目の基は見本 E(`_design/tiles/r2-cast.html`)と、その選別の判断基準 4 つ(`_design/research/50-samples.md` の「2 回目の選別の結果」)である。画面の構成と、値を決める前の決まりは `ux/README.md` の「作る側に渡す決まり」にある。この文書はその決まりに値を入れたもので、決まりと食い違う箇所はない。見本の画面は `ui-samples/` にあり、レビューの指摘と対処は `ui-review.md` にある。

## Overview

訪問者は 2 種類である。制作者に興味を持った人はトップで作者の絵と一覧を見て、フォローか作品へ進む。特定の作品を目的に来た人は作品のページで、何をするものかと入手先を最初の画面で知る(`orient.md`)。

見た目が担うのは、依頼者の 4 つの語(興味深い・やわらかい・洗練されている・モダン)である(`_design/history/owner-impression-words.md`)。主役は作者の絵の列の 1 つだけで、ほかの要素は文字と余白で組む。ボタン・面・影・角の丸み・動きは置かない。

| 語 | 担う値 |
|---|---|
| 興味深いことをしている | 絵の列の高さ(最大 160px、390 で 82px)。一覧の 1 行を本文の色で組む |
| やわらかい | 作者の絵の線。本文の行間 1.85。Zen Kaku Gothic New の 400 を本文に使う |
| 洗練されている | 差し色を文の中のリンクに限る。線は地面の 1 本だけ。灰色は 1 種 |
| モダン | わずかに冷たい白の地 #f8f9fd。4 段の余白。文字の段を 4 つに絞る |

## Colors

```yaml
colors:
  surface: "#f8f9fd"
  on-surface: "#1d2125"
  muted: "#5a6169"
  primary: "#4c5ca7"
  ground: "#252524"
  underline: "#8b9097"
  underline-primary: "#838ec3"
```

| トークン | 値 | 意味 | 使う場所 | 地との比 |
|---|---|---|---|---|
| surface | #f8f9fd | 地 | 全ページの背景 | — |
| on-surface | #1d2125 | 読む文字 | 本文・題・見出し・作品名・一覧の 1 行・状態「現在は利用できない」 | 15.40:1 |
| muted | #5a6169 | 補う情報 | 種類の印・動作環境と価格・注の行・画像の説明・フッター | 5.96:1 |
| primary | #4c5ca7 | 文の中で行き先を言うリンク | SNS の文の X と YouTube・入手先・末尾のリンク・404 の戻り・フォーカスの輪郭 | 5.88:1 |
| ground | #252524 | 4 匹が立つ地面 | 絵の列の下の線 1 本だけ | 14.58:1 |
| underline | #8b9097 | 名前のリンクとフッターのリンクの下線 | 一覧の作品名・絵の下の作品名・フッター | 3.05:1 |
| underline-primary | #838ec3 | 差し色のリンクの下線 | primary のリンク | 3.01:1 |

- 差し色は、作者の絵の青から取った。鳩時計時報の鳩は灰色と薄紫の羽で、青を持たない(画像の色を減色して確かめた)。青を持つ絵はついよみの鳥だけである。鳥の体は #9C9CFE(OKLCH の色相 282)で、紫に寄る。そこで影の部分の #99ACF2(色相 272)の色相を採り、明度 0.50・彩度 0.12 に下げて #4c5ca7 にした。
- 道具の既定値(Material Design の blue 800 #1565C0・indigo 500 #3f51b5、Tailwind の blue-600 #2563eb・indigo-700 #4338ca など 16 色)から、OKLab の距離で 0.029 以上離れている。彩度を 0.12 に抑え、既定の青より彩度の低い色にした。
- 地は差し色と同じ色相 272 の、明度 0.983・彩度 0.005 にした。真っ白 #fff と生成りを避け、GitHub の #f6f8fa と Tailwind の #f8fafc・#f9fafb とも違う値にした。
- 地面の線は、作者の絵の輪郭の色(鳩の絵の輪郭 #252524)にした。線が絵の一部に見えるためである。
- 下線は、文字の色を地に混ぜた淡い色にし、地との比を 3:1 以上にした(`ux/README.md` の「下線の色は文字の色より淡く」)。本文の色の下線と灰色の下線は近い値になるため、1 つ(#8b9097)にまとめた。
- Tea / Simulation の見た目(明朝・生成り・胡桃色)は使わない(`_design/history/link-teasimulation.md`)。

## Typography

```yaml
typography:
  title:
    fontFamily: Zen Kaku Gothic New
    fontSize: 34px
    fontWeight: 700
    lineHeight: 1.45
    letterSpacing: 0.03em
    fontFeature: '"palt"'
  heading:
    fontFamily: Zen Kaku Gothic New
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.5
    fontFeature: '"palt"'
  body:
    fontFamily: Zen Kaku Gothic New
    fontSize: 17.5px
    fontWeight: 400
    lineHeight: 1.85
    letterSpacing: 0em
    fontFeature: '"palt"'
  body-strong:
    fontFamily: Zen Kaku Gothic New
    fontSize: 17.5px
    fontWeight: 500
    lineHeight: 1.85
  small:
    fontFamily: Zen Kaku Gothic New
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.7
  code:
    fontFamily: ui-monospace
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.7
  md:
    title:
      fontFamily: Zen Kaku Gothic New
      fontSize: 28px
      fontWeight: 700
      lineHeight: 1.45
  sm:
    title:
      fontFamily: Zen Kaku Gothic New
      fontSize: 26.5px
      fontWeight: 700
      lineHeight: 1.45
    heading:
      fontFamily: Zen Kaku Gothic New
      fontSize: 21px
      fontWeight: 500
      lineHeight: 1.5
    body:
      fontFamily: Zen Kaku Gothic New
      fontSize: 16.5px
      fontWeight: 400
      lineHeight: 1.85
    small:
      fontFamily: Zen Kaku Gothic New
      fontSize: 13px
      fontWeight: 400
      lineHeight: 1.7
```

- 段は 4 つ(題・見出し・本文・補足)である。隣り合う段の比は、1024px 以上で 1.55・1.26・1.25、600〜1023px で 1.27・1.26・1.25、600px 未満で 1.26・1.27・1.27 で、どれも 1.25 以上である。`md` は 600〜1023px、`sm` は 600px 未満の値である。
- 題は 1024px 以上で 34px にする。2 列の作品のページで、題が右の列の実画面より弱く見えないためである(`ui-review.md` の指摘 4)。
- 太さは 400・500・700 の 3 つにする。本文は 400、作品名とリンクとサイト名は 500、題は 700 にする。状態「現在は利用できない」は、隣の文と同じ大きさの 700 にする。600 は使わない。
- 本文の 1 行は 40em(全角で約 40 字)までにする。内容の最大幅とは別の値である。
- 本文の字間は 0 にする。Zen Kaku Gothic New の仮名は字面が小さく、0.02em を足すと「マ キ ョ ウ」のように字が離れて読みにくかった(見本の 1 枚目)。サイト名だけは 0.04em にする。
- 本文・題・見出しに `palt` を指定し、約物の前後を詰める。Zen Kaku Gothic New は仮名の字幅を `palt` でほとんど詰めないため、仮名の空きはこの書体の字形として受け入れる(`ui-review.md` の指摘 1)。
- 文・見出し・一覧の項目には `word-break: auto-phrase` と `line-break: strict` を指定し、語の途中で折り返さない。`auto-phrase` に対応しないブラウザでは、普通の折り返しになる。

### 書体の比較(図録の書体)

依頼者が別の案件で良いとした「図録」の書体は、teasimulation-site の `research/history/adopt-zuroku-font.md` と `design/plan/mockups/sites/zuroku/NOTES.md` から、Noto Serif JP の 1 系統で組み、数字を tabular-nums で桁をそろえる組み方であると確かめた(依頼者の言葉は「「図録」のフォントを取り入れる」。teasimulation-site#17(https://github.com/tapoh22334/teasimulation-site/issues/17))。

Zen Kaku Gothic New と Noto Serif JP を、同じ文と同じ値で並べた見本が `ui-samples/type.html` にある(画像は `ui-samples/shots/type-1440.png`)。Zen Kaku Gothic New を採った。理由は次の 2 つである。

- 図録の書体は、いまの Tea / Simulation のサイトの書体である(teasimulation-site の `src/styles/tokens.css`)。依頼者は、tapoh.net の見た目を Tea / Simulation の明朝と分けると決めている(link-teasimulation)。Noto Serif JP を使うと、2 つのサイトが同じ見た目になる。
- 見本で並べると、明朝の細い横画は、作者の太い輪郭の絵と線の太さが合わない。ゴシックの均一な線は、絵の輪郭と同じ太さの調子になる。

図録の組み方のうち、1 系統の書体で和文・欧文・数字を組む点は取り入れた。欧文と数字(「2〜4 人」「300 円」「Windows」「Apple シリコン」)は、Zen Kaku Gothic New に含まれる欧文の字形で組み、別の欧文書体を足さない。Inter などの別の欧文書体を足すと、どこにでもある組み方になり(GEN-INTER-EVERYWHERE)、和文との線の調子もずれる。表の数字を桁でそろえる箇所はこのサイトにないため、tabular-nums は指定しない。コードの例(vvcore)だけは、端末の等幅の書体(ui-monospace)で組む。

### 読み込み

Zen Kaku Gothic New は Google Fonts から 400・500・700 の 3 つの太さを読み込み、`font-display: swap` にする。構築の段で、代わりの書体の寸法を `size-adjust` でそろえ、差し替えで行が動かないことを確かめる。そろえられないときは `font-display: optional` にする(`ux/states.md`)。

## Layout

```yaml
spacing:
  row: 4px
  group: 16px
  between: 40px
  section: 72px
  content-max: 1040px
  measure: 40em
  gutter: 48px
  split: 1024px
  sm:
    row: 4px
    group: 12px
    between: 32px
    section: 56px
    gutter: 20px
  md:
    section: 64px
    gutter: 40px
```

余白の 4 段の名前と使う場所は `ux/README.md` の「余白の尺度」の表に従う。値は次のとおりである。

| 段 | 1024px 以上 | 600〜1023px | 600px 未満 | 例 |
|---|---|---|---|---|
| 行の内(row) | 4px | 4px | 4px | 作品名と 1 行の間(1 段のとき)、画像と説明の間 |
| まとまりの内(group) | 16px | 16px | 12px | 一覧の行と行の間、題と 1 文の間 |
| まとまりの間(between) | 40px | 40px | 32px | 絵の列と自己紹介の間、1 文と入手先の間 |
| 節の間(section) | 72px | 64px | 56px | 一覧とフッターの間、機能と末尾の間 |

段の比はおよそ 1:4:10:18 で、段の差が隣の段と見分けられる大きさにした。値は見本 E の余白(行の内 4px・行の上下 14px・節の間 48〜64px)を 4 段に丸めたものである。

### 画面幅の段

| 幅 | 左右の余白 | 内容の幅 | トップの一覧 | 作品のページ | 絵の列の高さ |
|---|---|---|---|---|---|
| 390 | 20px | 350px | 2 段(作品名と種類の印 / 1 行) | 1 列。文字を先に、実画面を後に | 82px |
| 820 | 40px | 740px | 1 段 | 1 列 | 160px |
| 1180 | 48px | 1040px | 1 段 | 2 列(文字 1:実画面 1、間 56px) | 160px |
| 1440 | 48px 以上(中央に置く) | 1040px | 1 段 | 2 列 | 160px |

- 内容の最大幅 1040px と左端の軸は、トップ・作品のページ・まとめのページで同じにする。1180 で左右に 70px が残り、左右の余白 48px に収まる。2 列にしたときに、文字の列と実画面の列が約 490px になる幅として決めた。鳩時計時報の設定画面(1081×766)は、490px でも行の文字が読める。2 列を 1:1 にしたのは、実画面が題・1 文・入手先より強く見えないためである(`ui-review.md` の指摘 4)。
- 2 列と 1 列を切り替える幅は 1024px にする(`ux/README.md`)。1180 と 1440 は 2 列、820 と 390 は 1 列である。
- 一覧を 1 段から 2 段に切り替える幅は 820px にする。820 では 1 段に収まり、600px を切ると 1 行が作品名の列の右に入らないためである。1 段のときの作品名の列は、最も長い作品名(状態の語を含む)の幅に合わせ、1 行の列との間を 32px にする。
- 絵の列の高さは `clamp(72px, 21vw, 160px)`(600px 未満では `clamp(64px, 21vw, 96px)`)にする。390 で 82px になり、4 匹が内容の幅 350px にほぼ収まる。4 匹の元の絵は、どれも高さ 320px(表示の 2 倍)以上を持つ。

## Elevation & Depth

影と重なりは使わない。要素は地の上に並ぶだけで、浮かせない。実画面は画像自身の縁(ウィンドウの題の帯と外周)で地から分ける。枠・影・面を足さない(`ux/README.md` の「実画面と絵」)。

## Shapes

```yaml
rounded:
  none: 0px
```

角の丸みは使わない。やわらかさは作者の絵の線と余白で出す(判断基準 1)。フォーカスの輪郭も角を丸めない。

## Motion & Micro-interaction

動きは置かない(`_design/history/no-motion.md`)。トークンを持たないため、`motion` の YAML を書かない。

リンクの応答は 1 つだけである。ポインタを載せると、下線が文字の色になり、太さが 1px から 2px になる。トランジションは付けない。絵の列では、絵の下の作品名の下線が同じように変わる。サイト名(左上の「tapoh」)は下線なしで、ポインタを載せると 2px の下線が出る。

## Voice & Content Strategy

画面の文は「です・ます」にする。一覧の 1 行・動作環境と価格・リンクの文は、体言止めか語の並びにする(`ux-motivate/design.md` の語り手)。サイトが三人称で語り、作者を「tapoh」と呼ぶ。文言の正本は `ux-motivate/design.md` と `ux-learn/sequence.md` で、見本の文はそこから写した。

## Components

```yaml
components:
  link-primary:
    textColor: "{colors.primary}"
    typography: "{typography.body-strong}"
  link-name:
    textColor: "{colors.on-surface}"
    typography: "{typography.body-strong}"
  link-footer:
    textColor: "{colors.muted}"
    typography: "{typography.small}"
  site-name:
    textColor: "{colors.on-surface}"
    typography: "{typography.body-strong}"
  kind-mark:
    textColor: "{colors.muted}"
    typography: "{typography.small}"
  state-unavailable:
    textColor: "{colors.on-surface}"
  art-row:
    height: 160px
  get-link-sm:
    height: 44px
  focus-ring:
    textColor: "{colors.primary}"
    size: 2px
```

部品の見本は `@ui-samples/tokens.css` と、それを使う `@ui-samples/index.html`(トップ)・`@ui-samples/hatodokei.html`(アプリの作品のページ)・`@ui-samples/makyo.html`(ゲーム)・`@ui-samples/vvcore.html`(ライブラリ)にある。構築の段では、`tokens.css` の変数の名前のまま Astro の全体の CSS に移す。

| 部品 | 決まり |
|---|---|
| 差し色のリンク(link-primary) | 文字は primary の 500、下線は underline-primary の 1px、下線の位置は 0.22em 下 |
| 名前のリンク(link-name) | 一覧の作品名と絵の下の作品名。文字は on-surface の 500、下線は underline |
| フッターのリンク(link-footer) | 文字は muted の補足、下線は underline |
| 種類の印(kind-mark) | 作品名の直後に 0.6em 空けて同じ行に置き、折り返さない |
| 状態(state-unavailable) | 「現在は利用できない」。一覧では作品名の行(種類の印の後)に、補足の大きさの 700 で置く。1 行の説明の折り返しに左右されないためである。作品のページでは入手先の行の隣に置く |
| 入手先の行 | 1 行に 1 つ。600px 以上では、リンクの直後に 0.8em 空けて動作環境と価格を muted の補足で置く。600px 未満では、動作環境をリンクの下の行に置き、左端をリンクにそろえる。600px 未満のリンクは上下に 7px を足し、押せる高さを 44px 以上にする(REQ-001-025。見本で 44.5px を測った) |
| 実画面(shot) | 画像の直下 4px に、何の画面かを muted の補足で書く。幅は列いっぱいにし、高さは画像の縦横比に任せる。`width` と `height` を指定する |
| 絵の列(art-row) | 4 匹の足元を地面の線(2.5px、600px 未満で 2px)に乗せ、高さをそろえる。絵と、その下 4px の作品名を 1 つのリンクにする。線は列の背景として絵の下端に引き、絵を線の上に重ねて、足元の切れ目を見せない |
| コードの例 | 面を付けず、左に 1em 下げて ui-monospace の補足の大きさ(390 で 13px)で組む。横にはみ出す行は、その要素の中だけで横に送る。説明の行はコードの下 16px に置く |
| フォーカスの輪郭(focus-ring) | primary の 2px の実線を、3px 離して置く |

### 絵の素材

| 作品 | ファイル | 元の大きさ | 由来 |
|---|---|---|---|
| 鳩時計時報 | `_design/tiles/img2/hato.png` | 496×424 | 見本 E と同じ |
| マキョウ | `_design/tiles/img2/beaver-hi.png` | 844×1001 | makyo のリポジトリの `publicity/Untitled_Artwork 1(1).png`(2048×2048、透過)から切り直した。見本 E の `beaver.png`(207×247)と同じ絵である |
| sstimer | `_design/tiles/img2/chick.png` | 460×535 | 見本 E と同じ |
| ついよみ | `_design/tiles/img2/tuiyomi-bird.png` | 504×627 | 見本 E と同じ。元の絵(`assets/images/tuiyomi-thmbnail.jpg`)で、鳥の右と下が画像の縁で切れている。全身の絵はない |

ついよみの鳥は、元の絵に全身がないため、切り直せなかった。切れた下の縁は地面の線に重ねて隠し、切れた右の縁は地面の線の右端にそろえる。絵を描き足すことはしない(own-art-only)。全身の絵は作者だけが用意できる。

マキョウの実画面は、`assets/images/makyo-play-image.png` の上から 612px(4 人の情報の帯と上の 2 区画)を切り出した `ui-samples/img/makyo-play-top.png` にする(makyo-art-scope)。

## Do's and Don'ts

- 差し色は文の中のリンクとフォーカスの輪郭だけに使う。差し色の面・帯・塗りのボタンを置かない
- 線は地面の 1 本だけにする。一覧の罫・節の区切りの線・フッターの上の線を置かない
- 灰色は muted の 1 種だけにする。見本 E の #8a9097 と #dfe2e5 は使わない
- 角の丸み・影・動き・グラデーションを使わない
- 作者の手描き以外の絵(ずんだもんの画像、マキョウのサムネイルの爆発の絵)を使わない
- 明朝・生成り・胡桃色を使わない
- 本文の 1 行を 40em より長くしない

## アクセシビリティ

WCAG 2.2 AA を、トークンの値で確かめた。

| 組み合わせ | 比 | 基準 | 判定 |
|---|---|---|---|
| on-surface / surface | 15.40:1 | 4.5:1(文字) | 満たす |
| muted / surface | 5.96:1 | 4.5:1(補足の文字は 13〜14px) | 満たす |
| primary / surface | 5.88:1 | 4.5:1 | 満たす |
| underline / surface | 3.05:1 | 3:1(名前のリンクは下線だけでリンクと分かる。1.4.1・1.4.11) | 満たす |
| underline-primary / surface | 3.01:1 | 3:1 | 満たす |
| primary(フォーカスの輪郭)/ surface | 5.88:1 | 3:1(2.4.11 の輪郭) | 満たす |
| primary / on-surface | 2.62:1 | — | 色だけで区別しない。差し色のリンクにも常に下線を付ける |

- リンクは色だけでなく常に下線で示す(1.4.1)。
- フォーカスは `:focus-visible` で、2px の輪郭を 3px 離して出す(2.4.7・2.4.11)。輪郭は要素を覆わない。
- 押す対象の大きさ(2.5.8、24×24px 以上か、間隔を保つ):文の中のリンクは例外に当たる。入手先のリンクは 390 で高さ 44px 以上にする(REQ-001-025)。末尾のリンクは 1 行に 1 つで、行の間に 12〜16px を空けるため、間隔の条件を満たす。絵の列の 1 匹のリンクは、390 で幅 約 70〜96px・高さ 約 105px(絵と作品名)である。
- 文字の最小は 390 の補足の 13px で、REQ-001-021 の 12px 以上を満たす(見本で測った)。
- 絵の列は、絵と作品名を 1 つのリンクにする(`ux/ia.md`)。絵は `alt=""` にし、リンクの名前は作品名の文字が受け持つ。そのため、同じ行き先を 2 回読ませない。
- 実画面の画像には、何の画面かを言う `alt` を付ける。
