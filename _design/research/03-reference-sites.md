# 参考サイト調査(原理による分析)

調査日は 2026-12-07 である。

## 0. 調査の限界(先に書く)

- WebFetch が返すのは本文のテキストだけである。配色・字体・余白・動きは取得できなかった。
- そのため、見た目の記述は 2 種類に分ける。「本文から確認」は構造・文言・リンクである。「CSS から確認」は、curl で取得した HTML・CSS に現れた font-family と色コードである。
- CSS の頻出色は、そのサイトの主役の色を意味しない(ライブラリの既定色が混じる)。参考値として扱う。
- 目視していない事項(余白の広さ、動き、質感)は「不明」と書く。推測では埋めない。
- 到達できなかったサイト: nigoro.jp(証明書の不一致)、uchida.fm・nanoha.me・www.zenn.dev(名前解決できず)、Codrops の Daiki Fujita の記事(403)。ryo.lu は名前だけが返り、構造を確認できなかった。
- 日本語の個人・インディーのサイトは、検索では実例がほとんど出なかった。既知の候補を直接取得して確認したため、日本側の標本は少ない(5 件)。

## 1. 調査の記録

検索語:
- 「個人サイト デザイン おしゃれ インディー 開発者 ポートフォリオ 参考 クリエイター」(一般的な記事ばかりで実例は出なかった)
- 「Japanese indie game developer personal site portfolio design inspiration siteinspire」(itch.io の個人ページ程度)
- 「best personal websites developers designers craft list Hacker News」(Product Hunt の HUMANS、kohzy/awesome-personalsites が出た)
- 「個人開発 Mac アプリ 公式サイト デザイン 美しい ランディングページ 日本人開発者」(成果なし)
- 「siteinspire personal portfolio Japanese designer developer site 個人 ポートフォリオ 日本語 ゴシック」(Jo Iijima、Daiki Fujita、Takuya Oshima などが出た)

取得して生きていた URL(16 件):
rauno.me / paco.me / emilkowal.ski / www.joshwcomeau.com / hajimehoshi.com / tatsuya-koyama.com / craftz.dog / catnose.me / www.lynnandtonic.com / maggieappleton.com / sindresorhus.com / panic.com / rogueamoeba.com / culturedcode.com/things/ / www.inkdrop.app / joiijima.com(本文はほぼ空。内容は Readymag のインタビュー記事による)

## 2. サイト別の記録

### 国際:開発者兼デザイナーの個人サイト

**rauno.me(Rauno Freiberg)**
- 本文から確認:名前と 1 行の自己紹介。続いて Devouring Details・Craft・History of Software Design・Projects・Field Notes への導線、SNS、メール(コピーすると「Copied」と出る)、7 行のマニフェスト。
- CSS から確認:Inter と JetBrains Mono、一部に Georgia。色は #000・#fafafa が中心。#ff484c・#ffef00 などの強い色も CSS にある。
- 不明:余白、動き、導線の見た目。
- 原理:売り込みの文言がなく、自己紹介と思想(マニフェスト)で興味を引く。CTA は「メールをコピー」という小さな動作だけである。

**paco.me(Paco Coursey)**
- 本文から確認:自己紹介、Building、Projects、Writing、Now、Connect の縦に積んだ節。作品と記事は、リンク付きの題と 1 行の説明だけの一覧である。画像はない。
- CSS から確認:sans・ui・mono・display の 4 系統のフォント変数。色は #000・#fff・#fcfcfc・#f9f9f9 とほぼ白黒で、アクセントは #ff9f0a(橙)が 1 つ見える。
- 原理:カードを使わず、文章の一覧だけで構成する。

**emilkowal.ski(Emil Kowalski)**
- 本文から確認:Today(いまの仕事)、Projects、Writing(7 本)、More の順。各項目は題と 1 行の説明(例:Sonner は「opinionated toast component」)。SNS は Twitter と GitHub のみ。
- CSS から確認:serif・sans・mono の 3 系統(serif を使う点が特徴)。色は #f5f4f4(わずかに温かい灰色)・#0b0b09(純黒でない黒)・#d6d6d6・#989898。
- 原理:色味のある中間色と、見出しに serif を入れる声の作り方である。

**www.joshwcomeau.com(Josh W. Comeau)**
- 本文から確認:記事フィードが主体で、カテゴリ、人気記事の番号付き一覧、コースへの外部リンク 3 件がある。ニュースレターの申し込み欄がある。フッターにテーマとサウンドの切り替え(「Disable sounds」)がある。ライトとダークで別の肖像画像を使う。記事の説明に絵文字がある。
- CSS から確認:Wotfard(丸みのある sans)と Cartograph CF(コード用)。色は #4242fa(青紫)が見える。
- 原理:遊びの細部(サウンド、肖像画像の出し分け、絵文字)で人柄を出す。ただし構造は一般的な記事フィードである。

**maggieappleton.com(Maggie Appleton)**
- 本文から確認:「visual essays about programming, design, and anthropology」という自己紹介。The Garden、Essays(サムネイル付きカード)、Notes(題だけ)、Patterns、Library(本の表紙)の節。更新時期を「almost 2 years ago」のように相対表記する。購読は RSS。
- CSS から確認:Lato、serif、body の各変数。色は #04a4ba(青緑)が多く、#fd8370(珊瑚色)、暖色寄りの暗色 #252420・#3a3835。
- 原理:項目の種類ごとに見せ方を変える(エッセイは画像、メモは題だけ、本は表紙)。「庭」という比喩で、未完成なものを置くことを肯定している。

**www.lynnandtonic.com(Lynn Fisher)**
- 本文から確認:名前、「Designer for the Web」、番号付きのナビ、「v. XIX」(年ごとに作り替えた版の番号)、「mode」。
- 不明:作品の見せ方、色、動き。本文では判断できなかった。「版の番号」と「mode」という文言から、サイト自体を作品にしていると読めるが、見た目は確認していない。

**joiijima.com(Jo Iijima、日本のデザイナー)**
- 本文はほぼ空で、サイトを直接は確認できなかった。以下は Readymag のインタビュー記事の記述による。
- 記事によると、左側に各プロジェクトを「背表紙」のように並べ、開くと作品が出る。5 年分の個人制作を横のグリッドに並べる Universe ページがある。sans serif で階層を作り、プロジェクトごとの色はホバーで切り替わる。「愛されることも嫌われることも前提に判断した」と語っている。
- CSS から確認:Nobel と system-ui、色は #0078ff(青)・#242424。

### 日本:個人・インディー

**hajimehoshi.com(星一、Ebitengine の作者)**
- 本文から確認:ロゴ、「Simple Abstractions. Powerful Game Dev Tools.」、11 件の作品の縦一覧(題と説明)。画像は Ebitengine のロゴだけである。フッターに GitHub・X・Bluesky・LinkedIn・Patreon・メール。
- CSS から確認:Noto Sans JP、SuisseIntl の condensed、色は #e47400(橙)。ライトとダークのロゴがある。
- 原理:日本語ゴシックの個人サイトで、カードを使わない一覧と、1 行の価値提案だけで成り立つ。

**catnose.me(catnose、日本のエンジニア兼デザイナー)**
- 本文から確認:猫の GIF のロゴ、短い自己紹介、旅行写真 2 枚、年ごとの変更履歴(Release・Writing・Misc の絞り込み)。各項目はアイコンと題と日付の 1 行で、一部は説明やツイートが展開される。年ごとに GitHub の貢献数も出る。フッターに「Last updated」。CTA のボタンはなく、SNS は X と GitHub。
- CSS から確認:Inter と手書き風の Grape Nuts。色は #fafafa・#eaeaea・#2c3538・#24afff(水色)・#ffbc47(橙)。
- 原理:作品・記事・つぶやきを同じ時間軸に並べ、活動の量と継続を見せる。人柄は手書き風の字と旅行写真で出す。

**tatsuya-koyama.com(小山、ゲーム・音楽・ブログなどの総合サイト)**
- 本文から確認:ナビが 12 項目(About、Works、Lab.、Docs、Articles、Blog、Vlog、Notes、Thoughts、Devlog、Reviews、Bookmarks)。Picks と Recent Posts はサムネイル付きカード。Discord、YouTube、X、Pixiv、note へのリンクと、はてブのボタン。
- CSS から確認:Bootstrap の既定色(#007bff など)が支配的で、フォントは Verdana・Meiryo。
- 原理(反面例として):活動の幅は伝わるが、入口が多すぎて何を見ればよいかが決まらない。tapoh.net が避けたい姿に近い。

**craftz.dog(Takuya Matsuyama、Inkdrop の作者)**
- 本文から確認:「Digital Craftsman (Artist / Developer / Designer)」、肖像 1 枚、Work、年表形式の Bio、「I ♥」、SNS、YouTube と Inkdrop の 2 枚のカード、ニュースレター。
- CSS から確認:Chakra UI の変数。#fffff0 などの象牙色系の指定が見える。
- 原理:自分の人物像を軸にして、自作アプリへ送る。

### アプリ制作者のサイト

**sindresorhus.com(Sindre Sorhus)**
- 本文から確認:ナビは Apps・Blog・Now・About・Contact・Donate。見出しの下は、Apps・Help・About・Follow の項目ごとのリンク一覧。アプリの個別表示はなく、分類へのリンクだけがある(All Apps、Free、Paid、Mac、Menu Bar、Wall of Love など)。SNS は X・Mastodon・Bluesky・Instagram・Unsplash・GitHub。末尾に引用文が 1 つ。
- CSS から確認:system-ui のみ。色は白黒が中心である。
- 原理:装飾を持たず、分類で探せるようにする。「Wall of Love」(利用者の声)を分類の 1 つに据える。

**panic.com(Panic)**
- 本文から確認:「We code apps, publish games, and make Playdate」。3 つの節(Mac アプリ、ゲームの発売、Playdate)。各項目はカードで、題・1 行の説明・対応機種を持つ。「Buy Now」が各ゲームにある。「Why not follow us online?」という節で Mastodon を案内する。日本語版へのリンクがある。
- CSS から確認:Hellix と Space Mono、Roobert。色は #ebebeb・#a12e32(暗い赤)・#fff332(黄)・#4a73b0(青)。スプライトシートの画像がある(ピクセル調の絵と推測できるが、見た目は未確認)。
- 原理:文言の口調が人間的である(「Buy Now!!」「Why not follow us online?」)。SNS への誘いを命令でなく問いかけにしている。

**rogueamoeba.com(Rogue Amoeba)**
- 本文から確認:「Strange name. Great software.」。Farrago 2.2 の大きな告知帯、7 つのアプリのカード(アイコン・名前・1 行の説明・Learn/Download/Purchase)、ニュース、サイト一覧。
- CSS から確認:色は #00b3ff(明るい青)・#4a5464(青みの灰色)・#728197。フォントは汎用の sans-serif。
- 原理:導入から購入までの経路を、全アプリで同じ 3 つのリンクに揃える。アクセントが青で、tapoh.net の方向と重なる。

**culturedcode.com/things/(Things)**
- 本文から確認:ヒーロー、「Simply Powerful」、機種別の 4 枚のカード(価格と動作条件つき)、世間の声、Apple Design Award の記述、ニュースレター。CTA は「Download Free Trial」と各ストアのバッジ。SNS は Bluesky・X・Threads・Instagram・Mastodon。
- CSS から確認:system の sans。色は #5c9cf5(青)・#fcf9cf(淡い黄)・#f2f5f7・#55606e。
- 原理:1 つの製品に絞り、スクリーンショットと受賞実績で信頼を作る。無料試用が最初の行動になる。

**www.inkdrop.app(Inkdrop)**
- 本文から確認:「Your context, beautifully organized.」。機能ごとの節。アプリの画面モックを 4 つのテーマ名(Kanagawa Lotus、Nord、Solarized Dark、Kanagawa Dragon)つきで見せる。CTA は「Start your 30-day free trial」。
- CSS から確認:色は #191816(暖色寄りの黒)・#4acfff・#00b8f0(水色)・#ffe500。
- 原理:アプリの実画面そのものを視覚の主役にし、テーマ名で好みの世界観を示す。

## 3. 原理による分類

1. **作品そのものが視覚になる**:Inkdrop(実画面)、Things(スクリーンショット)、Rogue Amoeba(アイコンと告知帯)、Jo Iijima(作品が背表紙として並ぶ。記事の記述による)。
2. **文章の声(タイポグラフィと語り)**:rauno.me(マニフェスト)、Emil(serif の見出し)、Maggie(視覚エッセイという自己定義)、Panic(口調)。
3. **カードでなく編集的な一覧**:paco.me、Emil、hajimehoshi、catnose(時間軸)、Sindre(分類リンク)。共通点は、題と 1 行の説明だけで並べ、図形の枠を作らないことである。
4. **遊びの細部と人柄**:Josh(サウンド・肖像画像の出し分け)、catnose(手書き風の字と猫の GIF)、Panic(ピクセル調の素材とくだけた文言)、rauno(メールのコピー表示)。
5. **色味のある中立色**:Emil(#f5f4f4 と #0b0b09)、Inkdrop(#191816)、Maggie(暖色寄りの暗色)。純白・純黒を避けている。
6. **導線の統一**:Rogue Amoeba(Learn/Download/Purchase)、Things(試用→ストア)、Panic(Buy Now)。アプリを入れてもらう目的のサイトは、行動を 1〜3 種類に絞っている。
7. **反面例(入口の過多)**:tatsuya-koyama.com(ナビ 12 項目)。

## 4. 三つ組みによる軸の抽出

各行は「3 サイトのうち似た 2 つ」と「異なる 1 つ」である。

| # | 三つ組み | 似た 2 つ | 異なる 1 つ | 軸(両極) |
|---|---|---|---|---|
| 1 | paco / Emil / Inkdrop | paco・Emil(文字だけ) | Inkdrop(実画面が主役) | 言葉が主役 ↔ 画面が主役 |
| 2 | Things / Rogue Amoeba / Sindre | Things・Rogue Amoeba(1〜3 種の行動に誘導) | Sindre(分類を並べるだけ) | 誘導する ↔ 並べて任せる |
| 3 | Josh / catnose / paco | Josh・catnose(人柄の遊びがある) | paco(遊びがない) | 人柄が出る ↔ 無機質 |
| 4 | Emil / Maggie / hajimehoshi | Emil・Maggie(serif や視覚エッセイで声がある) | hajimehoshi(価値提案の 1 行だけ) | 語る ↔ 黙って示す |
| 5 | catnose / paco / Maggie | catnose・Maggie(更新の経過や相対日付が見える) | paco(静的な一覧) | 活動が続いている ↔ 完成した陳列 |
| 6 | Inkdrop / Things / Panic | Inkdrop・Things(製品 1 つに絞る) | Panic(複数の製品とゲームを並べる) | 1 点集中 ↔ 複数の作品群 |
| 7 | Panic / Rogue Amoeba / Sindre | Rogue Amoeba・Sindre(口調が中立) | Panic(くだけた口調) | 親しみのある口調 ↔ 事務的な口調 |
| 8 | tatsuya-koyama / hajimehoshi / catnose | hajimehoshi・catnose(入口が少ない) | tatsuya-koyama(ナビ 12 項目) | 入口を絞る ↔ 全部並べる |
| 9 | Emil / Rogue Amoeba / Inkdrop | Emil・Inkdrop(色に温度がある暗色・淡色) | Rogue Amoeba(白地に鮮やかな青) | 温かい中立色 ↔ 冷たい鮮色 |
| 10 | Maggie / Emil / Things | Maggie・Emil(項目ごとに見せ方が違う、または統一した一覧) | Things(信頼の材料を積む:受賞・報道) | 自分の言葉で信頼を作る ↔ 他者の評価で作る |

整理すると、次の 8 軸に収束した(軸 5 と軸 10 は、軸 4 と軸 2 に吸収できるため最後に統合した)。

- A. 言葉が主役 ↔ 画面(作品)が主役
- B. 誘導する ↔ 並べて任せる
- C. 人柄が出る ↔ 無機質
- D. 語る ↔ 黙って示す
- E. 1 点集中 ↔ 作品群
- F. 親しみのある口調 ↔ 事務的な口調
- G. 入口を絞る ↔ 全部並べる
- H. 温かい中立色 ↔ 冷たい鮮色

11 組目以降を考えたが、既存の軸の言い換えになった。この時点で新しい軸は出ていない。ただし標本は 16 件であり、軸の網羅を保証するものではない。

## 5. 四つの形容に合うサイト

- **興味深いことをしている**:rauno.me(マニフェスト)、Maggie(視覚エッセイと庭)、catnose(変更履歴で活動量を見せる)、Inkdrop(実画面)。原理は、活動の経過と思想を見せ、売り込みの語を使わないことである。
- **洗練**:paco.me、Emil、Sindre、hajimehoshi。原理は、カードを使わず、題と 1 行の説明だけで並べることである。
- **やわらかい**:Emil(#f5f4f4 と #0b0b09)、Maggie(暖色寄り)、Inkdrop(#191816)、Josh(丸みのある Wotfard、サウンド)、catnose(手書き風の字)。原理は、純白・純黒を避けた色味のある中立色と、人柄の出る細部である。目視はしていないため、「やわらかさ」の実感は未確認である。
- **モダン**:Things、Rogue Amoeba(青のアクセント)、Inkdrop、hajimehoshi(Noto Sans JP と condensed の組み合わせ)。原理は、システムフォントまたは中立的な sans、1 色のアクセント、導線の統一である。

アプリを入れてもらう導線の見本は、Rogue Amoeba(3 つのリンクに統一)、Things(無料試用→ストア)、Panic(Buy Now と SNS を問いかけで誘う)である。

## 6. tapoh.net への示唆(原理のみ)

- 作品の並べ方は、カードでなく「題+1 行の説明+小さな画像」の編集的な一覧にする(paco、Emil、hajimehoshi、catnose の共通点)。
- アプリ(時報)には実画面または実際の使用の様子を 1 つ主役として置く(Inkdrop、Things)。行動は「入れる」と「フォロー」の 2 種類に絞る。
- 色は純白・純黒を避けた温かい中立色にし、アクセントは青を 1 色にする(Emil、Rogue Amoeba、Things の組み合わせ)。
- 日本語ゴシックは Noto Sans JP 系で足りる(hajimehoshi)。声の個性は、見出しの 1 か所または手書き風の細部で出す(Emil の serif、catnose の手書き風の字)。
- 活動の経過(更新履歴や Now)を置くと、「いま何かをしている」ことが伝わる(catnose、paco の Now、Maggie)。
- 避ける:入口の過多(tatsuya-koyama)。
