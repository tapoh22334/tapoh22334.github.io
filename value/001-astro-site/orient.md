# tapoh.net を Astro で作り直す — 方向付け

feature-id: 001-astro-site
日付: 2026-12-16

結論:作る。価値仮説は VH-001(トップからフォローか入手へ)・VH-002(作品のページで理解して入手へ)・VH-003(既存の URL を失わない)の 3 つである。

サイトの主張(1 文):どの作品も、身近な道具や遊びに、ひとつの仕掛けを入れて作られている。
要素を残すかどうかと、その要素が全体を強めるかは、この 1 文を支えるかで判定する(articulation.md の第 5 段)。design-review の 1 回目で主張を置き、2 回目で文を替えた(AI の暫定の判断。上流の判断であり、依頼者が見て直せる。`_design/history/thesis-one-twist.md`)。

記号の出典:VH-* は下の価値仮説、E-* は articulation.md、REQ-* は requirements.md、UF-* は userflows.md の ID である。「構築契約の I6」は vf-construct が非スコープを受け取る項目の名前である。節点の id(adopt-astro など)は `_design/history/` のファイル名である。

## 根拠

研究の結論と依頼者の決定は `_design/research/` と `_design/history/` にある。推測で書き直さず、節点の id と題を写す。

依頼者の言葉(claim、`role: value`):

- site-redesign(goal)— tapoh.net を、制作者に興味を持った人と特定の作品を目的に来た人の両方が満足する形にする
- owner-success-is-follow-or-install — 制作者に興味を持った人が満足した状態は、SNS のフォローかアプリのインストールである
- owner-impression-words — 見た人に、興味深いことをしている・洗練されている・やわらかい・モダンと感じてほしい
- owner-rejects-ai-look — 試作は AI っぽい印象で、ボタンが浮いて見えた
- owner-delegates-round2-pick — 2 回目の見本は推奨の案で決め、実装の判断は聞かずに作り切る

依頼者の決定(decision、`decided_by: requester`)。この feature では覆さない。

- adopt-astro — Astro で作り直す(B 案)
- accent-blue — 差し色は青系にする
- link-teasimulation — tapoh.net から Tea / Simulation へリンクを置く
- no-new-works — 新しい作品(claude-tower など)は載せない
- own-art-only — サイトの絵には作者の絵だけを使い、ずんだもんの画像と Makyo の爆発の絵は使わない
- works-facts-fixed — ついよみは残し、マーブルランの 2 本は別の作品として載せ、手書き風に描く AI は 2023 年版のままにする
- redo-with-design-process — 試作から作らず、印象の設計から順に決め直す

研究の結果:

- a-theme-constrains-layout(confirmed)— A 案はテーマの配置に制限され、本文が狭く、スマートフォンで SNS が隠れる
- b-fits-design(confirmed)— B 案は設計どおりの配置になるが、公開の仕組みを作り直す必要がある
- art-is-owners-own(confirmed)— アプリ 4 つの絵は作者が描き、Makyo の絵も爆発のイラスト以外は作者が作った
- works-art-is-own-look(confirmed)— 作品のサムネイルは手描き調の動物と強い色で描かれ、サイトに固有の見た目の材料になる
- ai-look-is-absence-of-choice(暫定)— AI っぽさは特定の要素ではなく、既定値が重なって選んだ形跡がないことから生じる
- voice-runs-through-works(暫定)— 合成音声のキャラクターが、アプリ・ライブラリ・動画の作品に共通している
- round2-pick-cast(decision、AI の暫定)— 見本 E を基にし、作品のページには A の実画面を使う。判断基準 4 つ(`_design/research/50-samples.md` の「2 回目の選別の結果」)を実装に引き継ぐ

作品の事実の正本は `_design/works/*.md` である。作品は 10 件(鳩時計時報・ついよみ・ミニポモ・sstimer・マキョウ・マーブルランの 2 本・競馬の勝率予測・手書き風に描く AI・vvcore)である。
no-new-works の本文は「既存の 9 作品」と書くが、そのあとの works-facts-fixed でマーブルランが 2 作品に分かれ、10 件になった。

依頼に挙がった例が記録に実在するかを確かめた。

- 現在の URL(/uma/・/jbdrawer/・/game/・/online-game/・/works/・/oss/)は、origin/master の `_pages/` の permalink に実在する。
- PR #3(https://github.com/tapoh22334/tapoh22334.github.io/pull/3)は `privacy/b2449b597dadec57/index.html` を足す。PR #4(https://github.com/tapoh22334/tapoh22334.github.io/pull/4)は `/others/` と `simplechat-arch.svg` を外し、Makyo のリンクを https://makyo.tapoh.net に替える。
- Tea / Simulation の URL は、link-teasimulation の本文にも sources にも書かれていない。teasimulation.com は名前の候補として business の `decisions/2026-12-02-homepage-site.md` に出るだけで、取得されていない(2026-12-16 に HTTP の応答がなかった)。サイトは未公開で、仮の公開先は ts.tapoh.net である(teasimulation-site の `astro.config.mjs`)。確かな公開先は YouTube の @teasimulation(business の `now/brand.md`)だけである。扱いは vf-motivate で決める。

作る・作らないの判断の記録: `_design/history/build-astro-site.md`(decision、`scope: design`)。goal は `_design/history/001-astro-site.md`。

## 解こうとしている問題

制作者に興味を持って tapoh.net に来た人が、何を作る人かを最初の画面で把握できず、フォローもインストールもせずに離れる。
特定の作品を目的に来た人が、その作品が何をするもので、どこで入手できるかを、テーマの配置と古い情報の中から探さなければならない。

現在のサイト(origin/master)の観察:

- トップは「About this site」と「このサイトではtapohが開発したソフトウェアを紹介しています」の 1 文だけで、作品が見えない。
- プロフィールは「I am a tori.」で、X と YouTube のリンクはコメントアウトされ、GitHub だけが有効である。
- Makyo のリンクは旧 URL(makyo.iwasete.tokyo)である。ついよみは BOOTH で「現在利用不可」だが、サイトはその状態に触れていない。
- テーマの見本のページ(/sample-post/・/sample-single/・/categories/・/year-archives/)が公開されている。
- テーマの配置では本文が狭く、スマートフォンで SNS がボタンの奥に隠れる(a-theme-constrains-layout)。

想定利用者:

- 制作者に興味を持った人。X・YouTube・GitHub のプロフィール、BOOTH のショップ、作品の告知から tapoh.net のトップに来る。
- 特定の作品を目的に来た人。検索や告知のリンクから、作品のページ(/works/・/game/ など)に直接来る。

今どうしているか:

- 作品ごとの入手先(BOOTH・Microsoft Store・ブラウザ・YouTube・crates.io)へ、直接リンクで送られている。作品どうしのつながりと作者は見えない。
- アクセス解析は無効で(`_config.yml` の analytics)、どの段で離れているかは測れない。

## 作らない選択肢

### 案1: 何もしない

棄却理由:上の観察のとおり、トップで作品が見えず、SNS は GitHub しか出ない。古い URL と利用不可の作品の説明が残り、テーマの見本のページが公開されている。
依頼者は 2 種類の訪問者の満足を目的にし(site-redesign)、前回の試作も退けた(owner-rejects-ai-look)。放置すると、訪問者がトップから作品にもフォローにも進めない状態が続く。

### 案2: 既存のもので代用する(Jekyll と minimal-mistakes のテーマを上書きする)

棄却理由:A 案として試作した。テーマの配置に制限され、本文が狭く、スマートフォンで SNS が隠れた(a-theme-constrains-layout)。直すにはレイアウトの上書きが要り、手間の少なさが失われる。依頼者は比較のページを見て B 案(Astro)を選んだ(adopt-astro)。
外部の制作者向けのサービス(lit.link などのリンク集、note のプロフィール)も検討した。作品ページを持てず、/uma/・/jbdrawer/ の記事と既存の URL を置けないため、2 種類目の訪問者の目的に合わない。

### 案3: 問題の方を変える(サイトをやめ、プロフィールから BOOTH と GitHub へ直接送る)

棄却理由:BOOTH はデスクトップのアプリ 4 つしか扱わない。Makyo(ブラウザのゲーム)・マーブルランの動画・競馬の勝率予測と手書き風に描く AI の記事・vvcore は置き場がない。
作品が同じ作者のものだと分かる場所がなくなり、「興味深いことをしている」を伝える面が失われる。既存の URL を参照しているリンク元(BOOTH・ストアの説明・過去の告知)も切れる。
Tea / Simulation のサイトに載せる案もあるが、tapoh はブランドの発信に使わない方針である(business の `now/brand.md`)。依頼者はリンクを置くことだけを決めた(link-teasimulation)。

## 価値仮説

```
VH-001: 制作者に興味を持った人が、トップで何を作る人かを把握し、フォローか入手に進む
  誰が    : X・YouTube・GitHub のプロフィールや BOOTH のショップから、tapoh.net のトップに来た人
  いつ    : tapoh.net を初めて開いた最初の 1 画面
  今は    : 作品が見えない 1 文のトップとテーマの左欄が出る。SNS は GitHub しか出ない
  これで  : 最初の画面で作者の手描きの 4 匹と自己紹介の 1 文を見て、すぐ下で 10 件の作品を 1 行の説明つきで見渡せる。
            SNS と作品の入手先へ、文字のリンクで進める
  その結果: トップから SNS のリンクか作品のページへ進む訪問者が増える。依頼者が見て 4 つの印象を受け、AI っぽい・ボタンが浮くと言わない
  外れ判定: 公開から 1 か月の間に、SNS(GitHub・YouTube・X)のフォロー数と BOOTH の作品ページの閲覧数が、公開前の 1 か月と比べて増えない。
            または依頼者が完成したものを見て、AI っぽい・ボタンが浮く・何を作る人か分からないと指摘する
```

```
VH-002: 特定の作品を目的に来た人が、その作品を理解し、入手するか遊ぶ
  誰が    : 検索・告知・BOOTH の説明から、作品のページに直接来た人
  いつ    : 作品のページを開いた最初の 1 画面と、その下の説明を読む間
  今は    : 作品の説明がテーマの feature_row の短い文で、入手のボタンは塗りで浮く。動作環境・価格・利用不可の状態が書かれていない
  これで  : 最初の画面で、作品が何をするものか(1 文)・実画面・入手先(文字のリンク)・動作環境が分かる。
            記事の作品(/uma/・/jbdrawer/)は、仕組みを図とともに順に読める
  その結果: 作品のページから入手先(BOOTH・Microsoft Store・makyo.tapoh.net・YouTube・crates.io)へのリンクが押される
  外れ判定: 作品のページの最初の画面に入手先のリンクが入らない(機械判定)。
            または、公開から 1 か月の間に、BOOTH の作品ページの閲覧数が公開前より減る
```

```
VH-003: 既存の URL から来た人を失わない
  誰が    : BOOTH・ストアの説明・過去の告知・検索結果にある tapoh.net の URL から来た人
  いつ    : 作り直したサイトの公開の直後から
  今は    : Jekyll の permalink で /uma/・/jbdrawer/・/game/・/online-game/・/works/・/oss/ と画像の URL が公開されている
  これで  : 同じ URL が同じ作品の内容を返し、画像・favicon・sitemap も同じパスに残る
  その結果: 既存の URL の 404 が 0 件である
  外れ判定: astro build の出力に、既存の URL のどれかの index.html か画像がない
```

## 価値の検証可能性

| 仮説 | 区分 | 受入での扱い |
|---|---|---|
| VH-001 | 判断必要(印象)+ 観測可(フォロー数・閲覧数) | 印象は分解した判断基準を画面のレビューで判定し、依頼者が見て確かめる。数値はサイトの外の値(SNS のフォロー数・BOOTH の閲覧数)で、依頼者が公開の前後を比べる |
| VH-002 | 機械判定可(最初の画面の要素)+ 観測可(閲覧数) | 1440px と 390px で、作品のページの最初の画面に、1 文の説明・実画面・入手先のリンクがあるかを E2E で判定する |
| VH-003 | 機械判定可 | ビルドの出力に既存の URL と画像のパスがあるかを検査する |

「判断必要」に分類したものの分解を試みた記録:

- 「何を作る人か分かる」→「最初の画面(1440×900 と 390×844)に、自己紹介の 1 文と作品の絵があり、スクロール 1 回以内に 10 件の作品の題と 1 行の説明がある」に分解でき、機械判定に置き換えられた。
- 「AI っぽくない・ボタンが浮かない」→ round2-pick-cast の判断基準のうち、「角の丸み・影・塗りのボタンを使わない」「青の面を置かない」は CSS の検査で機械判定に置き換えられた。
- 「洗練されている・やわらかい・モダン・興味深い」は、値の検査に分解しきれなかった。印象は要素の組み合わせから生じ、どの値の組がその印象になるかの検証済みの対応がないためである(`_design/research/20-structure.md` の判断基準も、見本の比較で確かめる形になっている)。画面のレビュー(design-lenses)と依頼者の確認で判定する。
- アクセス解析がないため、トップからの遷移率は測れない。代わりに、依頼者が持つサイトの外の数値で観測する。解析を入れるかは非スコープに書いた。

## 非スコープ

**今回作らないもの。** 構築契約の I6 としてそのまま渡る。

- 新しい作品(claude-tower など)の掲載(no-new-works)
- 手書き風に描く AI の 2026 年の研究の結果の掲載(works-facts-fixed)
- ずんだもんの画像と Makyo の爆発の絵の使用。マーブルランは動画の埋め込みだけで見せる(own-art-only)
- テーマの見本のページ /categories/・/year-archives/・/sample-post/・/sample-single/。中身がないため作らない
- /feed.xml。記事がないため作らない
- /others/(チャットサイト)。PR #4 で外す
- アクセス解析の導入。第三者のサービスとプライバシーポリシーの判断を伴うため、依頼者が決める(AI の暫定の判断)
- 多言語(英語)の版。現在のサイトも日本語だけである
- 作品の画面写真や動画の撮り直し。手元の画像(`assets/images/` と `_design/works/img/`)の範囲で作る
- マキョウのサムネイル `makyo-thumbnail.jpg` の使用。背景にきのこ雲の爆発の絵がある(own-art-only、design-review の 1 回目)
- 作品のページの使用技術の 1 行(「Rust・Bevy・Rapier で作った」など)。E-016 と同じ理由で作らない(design-review の 1 回目)
- マキョウのページのコマンドの一覧・勝ち方のモデル・予測の問いと、/uma/・/jbdrawer/ の予測の問い。ゲームの中に遊び方があり、記事にない設問の要素を持ち込むためである(design-review の 1 回目)
- 自己紹介と作品の経緯を、作者の言葉で書き直すこと。仮の文を置き、依頼者が確かめる事実の一覧に入れる
- Pages の source を GitHub Actions に切り替える操作とマージ。依頼者が行う

vf-articulate の分節で omittable と判定した要素(`articulation.md`):

- E-016 使用技術のタグ:第 3 段で、無くしても入手と理解の判断が変わらないと判定した(vf-articulate)。作り方への関心はソースコードへのリンクで満たす
- E-019 種類による絞り込み:10 件は一覧で見渡せる(vf-articulate)
- E-020 プロフィールの写真・所在地・「I am a tori.」:何を作る人かを伝えず、自己紹介の 1 文が同じ役を持つ(vf-articulate)
- E-023 ダークモード:見本 E の調子は白い地で決めた。暗い配色は別の設計になる(vf-articulate)
- E-024 新着と更新日の表示:新しい作品を載せないため、日付は活動の停止を示してしまう(vf-articulate)
- E-025 問い合わせの手段:依頼者が求めていない(vf-articulate)
- E-026 全ページ共通のナビゲーションのメニュー:トップの一覧と、頭の部分のトップへのリンクで全作品に行ける(vf-articulate)
- E-018 時報の文:作品にない見せ方をサイトが作っており、外しても作品の理解は 1 文と実画面で変わらない(design-review の 1 回目で omittable に替えた)。REQ-001-013 と UF-001-015 を非スコープに移した
- E-013 フッターの著作権の表示「© tapoh」:訪問者がこの表示で行動を変える場面を指させない(usecase-review で fiction と判定した)。REQ-001-018 の著作権の句を非スコープに移した

## 判断

- [x] 作る / [ ] 作らない

理由:作らない選択肢の 3 つは、どれも 2 種類の訪問者の片方か両方の目的に届かない。テーマの上書きは試作で配置の制限が確かめられ、依頼者が Astro を選んだ(adopt-astro)。
作品の絵が作者の手描きと確定し(art-is-owners-own)、見た目の基準(round2-pick-cast)も決まったため、作り直しで「興味深いことをしている」を伝える材料がそろっている。
