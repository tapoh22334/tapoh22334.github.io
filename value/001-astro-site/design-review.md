# tapoh.net を Astro で作り直す — 設計のレビュー(design-lenses)

feature-id: 001-astro-site
日付: 2026-12-16
段:企画と設計(plan)。成果物の種類:work-page。観点:owner・essence・visual・motion・writing・generic(`selection.json` の work-page)。
対象:orient.md・articulation.md・intent.md・ux/(ワイヤーフレームを含む)・ux-learn/・ux-motivate/。ループの上限は 2 回である(`docs/workflows/2026-12-16-astro-site.json` の loops)。

結論:1 回目の指摘を統合すると 46 項目で、重大度 3 以上の 22 項目はすべて設計の文書に反映した。2 回目は 4 つの観点で 38 項目を統合し、重大度 3 以上の 14 項目を反映した。上限の 2 回に達したため、残りは vf-ui と依頼者に渡す(下の「2 回目」の「残したもの」)。重大度 4 は 1 件(マキョウのサムネイルの爆発の絵)で、使わないと決めた。優先の順で決まらない衝突 4 件は、推奨で暫定に決め、依頼者の判断として残した(`_design/history/review-r1-open-conflicts.md`)。

## 進め方

- このリポジトリには `design/owner-principles.md` がない。そのため、`_design/history` の `decided_by: requester` の節点(owner-rejects-ai-look・owner-impression-words・own-art-only・owner-success-is-follow-or-install・accent-blue・no-new-works・works-facts-fixed・link-teasimulation)を、プロジェクトの原則の書式(OWN-NOT-AI-LOOK など 7 件)に写した。写したものを `select_lenses.py prompts --principles` で渡した。写しは作業用で、リポジトリには置いていない。
- 観点ごとに 1 体のレビュアーを起動し、指示のファイルとリポジトリの場所だけを渡した。作る側の意図は渡していない。
- 重大度は Nielsen の尺度(0〜4)である。オーナーの原則に反する指摘は 3 以上である。

## 1 回目の指摘と対処

同じ箇所への指摘は 1 行にまとめ、観点を併記した。重大度の高い順に並べた。「対処」の列の判断は、どれも AI の暫定の判断である。

| # | 重大度 | 観点 | 箇所 | 指摘 | 原則 | 対処 |
|---|---|---|---|---|---|---|
| 1 | 4 | owner | ux-learn/sequence.md(マキョウの実画面)、ux-motivate/design.md(U-15) | `makyo-thumbnail.jpg` を作者の絵としていたが、背景にきのこ雲の爆発の絵がある。共有のカードに使われるおそれがある | OWN-OWN-ART-ONLY | 画像を開いて確かめた。使わないと決め、REQ-001-022 と orient.md の非スコープに書いた。共有のカードはビーバーの切り抜きにした(makyo-art-scope) |
| 2 | 3 | owner・essence | sequence.md・check.md(`makyo-play-image.png`) | 煙と爆弾の絵の出所が確定しないまま実画面に採っている | OWN-OWN-ART-ONLY | 作者の回答の「爆発のイラスト」はきのこ雲を指すと解し、作者の絵として使う。違えば区画を外す(makyo-art-scope、check.md) |
| 3 | 3 | essence・writing | ux-motivate/chain.md の主題の一文 | 主張が 5 つ入り、「作り続けている」は no-new-works と食い違い、「一人で」に出典がない | ESS-THESIS、WRT-BACKED-CLAIM | 主張を「種類の違う作品が、同じ作者の手から出ている」に絞り、orient.md の冒頭と articulation の第 5 段の基準に置いた(thesis-same-hand) |
| 4 | 3 | owner・essence | orient.md・intent.md | 印象の 4 語のうち「洗練」「モダン」「やわらかい」を担う決定がない | OWN-IMPRESSION-WORDS | ux/README.md に、語ごとに担う決定の表を置いた |
| 5 | 3 | owner・essence・generic・writing | ux-motivate/design.md の自己紹介、ワイヤーフレームの自己紹介 | 目録の口調で硬い。「Windows のアプリ」が Mac 版と食い違う。件数と作品に依存する。ワイヤーフレームと文が違う | OWN-IMPRESSION-WORDS、OWN-DEPEND-DOWN、GEN-FILLER-COPY | 絵の列の作品の特徴を動詞で言う 2 文にし、件数と種類の一覧を外した。末尾のリンクからも「10 件」を外した |
| 6 | 3 | essence・visual | ワイヤーフレーム scr-top-m・scr-hato-* | 自己紹介と時報の文が見出しの大きさで、絵の列や 1 文より目立つ | VIS-HIERARCHY-ONE-FOCUS、VIS-TYPE-HIERARCHY | 自己紹介を本文の段に下げ、文字の段を 4 つに決めた(README) |
| 7 | 3 | essence | E-018 時報の文 | 作品にない見せ方をサイトが作っている。外しても失うものがない | WRT-QUOTE-WORK、ESS-REMOVE | E-018 を omittable にし、REQ-001-013・UF-001-015 を非スコープに移した(drop-time-report) |
| 8 | 3 | essence | sequence.md のマキョウの 8 段 | 作品のページが遊び方の教材になっている | ESS-REMOVE、ESS-THESIS | 1 文・条件・実画面・物語・4 段の遊び方の 5 段にした(trim-teaching-elements) |
| 9 | 3 | essence | goals.md、ワイヤーフレームの「Rust・Bevy・Rapier で作った」と「ソース」の節 | omittable にした使用技術を 1 行や節で戻している | ESS-REMOVE、OWN-FUNCTIONAL-COHESION | 技術の 1 行を外し、リポジトリへのリンクを末尾のまとまりに入れた |
| 10 | 3 | owner | design.md(X と YouTube を空にして公開する選択肢) | 空にするとフォローの経路がどのページからも消える | OWN-SUCCESS-FOLLOW-INSTALL | 空のときは GitHub の句を SNS の文の位置に出す規則を REQ-001-035 に足した。公開してよいかは依頼者に確かめる事実として残した |
| 11 | 3 | writing・essence・generic・owner | ワイヤーフレームの全画面と ia.md | 後の段で決め直した文がワイヤーフレームに反映されず、どれが正本か書かれていない | WRT-TERM、WLD-HOLO | 文言の正本を design.md と sequence.md と決め、README・design.md に書いた。ワイヤーフレームの文を正本にそろえ、冒頭に注記を置いた(handoff-rules-after-review) |
| 12 | 3 | writing | ワイヤーフレームの一覧(つくよみちゃんたち・最前面・ポモドーロ・走破タイム・強化学習) | 初出で定義していない語が残る | WRT-DEFINE | design.md に一覧の 1 行の表を置き、terms.md の言い換えで書いた。ワイヤーフレームもそろえた |
| 13 | 3 | writing | design.md のパターンの番号・Q1〜Q7、各文書の MOT-*・R-*・EVAL-*・族 | 記号の定義の場所が示されていない | WRT-DEFINE | design.md・intent.md・check.md に出典を書き、Q1〜Q7 を列挙した |
| 14 | 3 | writing | ワイヤーフレームの手書き風に描く AI の 1 行 | 「画像を描き直す」は 2023 年の結果を超える | WRT-BACKED-CLAIM | 「単純な図形を線で描き直させる」にした |
| 15 | 3 | writing(owner と衝突) | 見出し「何を予測したか」「使い始めると」「ソース」 | 問いの形と途中で切れた見出しは、オーナーが退けた形である | OWN-CONVENTIONAL-HEADING | 慣例の語(概要・機能)にし、「使い始めると」は見出しのない段落にした。owner の観点の「問いの形の見出しにする」案は採らなかった(衝突の表) |
| 16 | 3 | writing | 自己紹介・末尾・404・tail の文 | 語り手が三人称と一人称で揺れる | WRT-VOICE | サイトの三人称にし、作者を「tapoh」と呼ぶと design.md に書いた。404 の「ページを外した」を直した |
| 17 | 3 | generic | 対象の文書全体 | 書体と文字の大きさを選んだ理由がない | GEN-INTER-EVERYWHERE、OWN-NOT-AI-LOOK | README に書体の理由(`_design/research/04-type-and-color.md`)と 4 つの段を書いた。「図録」の書体とは比べていないと明記した |
| 18 | 3 | generic | intent.md・requirements.md の #1565C0 | 色の由来が書かれていない | GEN-PURPLE-BLUE-GRADIENT | 鳩時計時報の設定画面の青から取った由来(30-coverage-map の V3)を intent.md と README に書いた。値は変えない |
| 19 | 3 | visual | ワイヤーフレームの一覧の罫とフッターの線 | 区切りを線で表している | VIS-SEPARATION-BY-SPACE | 線を絵の列の地面の 1 本に限り、一覧の罫とフッターの線を外した(README、ワイヤーフレーム) |
| 20 | 3 | visual | intent.md・README・ワイヤーフレームのリンクの色 | 色と意味の対応表がなく、青が「リンクの一部」になっている | VIS-COLOR-MEANING、OWN-ACCENT-BLUE | 色と意味の表と、リンクの見た目の規則を README に置いた |
| 21 | 3 | visual | ワイヤーフレーム(1440 と 390 だけ) | タブレットの幅の構図と、切り替える幅がない | OWN-COMPOSITION | 390・820・1180・1440 の段の表を README に置いた。各幅の画像は画面の段で撮る |
| 22 | 3 | motion | journey.md・design.md・ワイヤーフレームの注記 | 動きを一律に置かないと決めた。主役の絵の列が作品の性格を動きで示さない | MOT-PURPOSE、MOT-SUBJECT-MATERIAL | 絵の列にだけ、ポインタかフォーカスで 1 回動く動きを置いた(one-motion-on-art-row) |
| 23 | 2 | motion | journey.md・requirements.md | 動きを減らす設定の扱いがない | MOT-REDUCED-PAUSE | journey.md と README に、減らす設定では動かさないと書いた |
| 24 | 2 | motion | states.md(font-display: swap) | 書体の差し替えで行がずれ、押す位置が動く | MOT-STATE | size-adjust で寸法をそろえ、そろえられなければ optional にすると書いた。画像に寸法を指定する |
| 25 | 2 | motion | 時報の文 | 声と正時を示す音がない | MOT-SUBJECT-MATERIAL | 採らない。時報の文を外したため(#7) |
| 26 | 1〜2 | motion・generic・visual・owner | ワイヤーフレームの部品集の CSS(藍・system-ui・角の丸み・ホバーで下線が消える) | 作図の既定値が製品の値に見える | MOT-CONSISTENT、GEN-*、OWN-ACCENT-BLUE | README とワイヤーフレームの冒頭に「製品の値ではない」と書いた。藍を #1565C0 に、ホバーを下線を太くする形に替えた |
| 27 | 2 | generic | ワイヤーフレームの作品のページの 2 列 | 等分の 2 列と固定の高さで、実画面を切り落とす | GEN-CENTERED-GRADIENT-HERO、GEN-THREE-CARD-GRID | 実画面の枠を作品ごとの縦横比から決め、390 では縮めると README に書いた |
| 28 | 2 | generic | 作品のページの種類の札 | 1 文が種類を言うページで同じことを 2 回言う | GEN-STOCK-PARTS | 研究のページだけに残した |
| 29 | 2 | visual | 内容の最大幅(892px と 1104px) | ページを移ると左端がずれる | VIS-ALIGN-GRID | 全ページで同じ最大幅と左端の軸にすると README に書いた |
| 30 | 2 | visual | 種類の印が行の右端にある | 作品名から離れる | VIS-GESTALT-PROXIMITY | 作品名の直後に置いた |
| 31 | 2 | visual | 「現在は利用できない」が 3 か所で違う | 同じ役割が違う見た目になる | VIS-ROLE-STYLE | 本文の色の太字にそろえ、作品のページでは入手先の行の隣に置いた |
| 32 | 2 | visual・owner | /works/ の入手先 | 作品のページと部品が違い、価格がない。SNS の文がない | VIS-ROLE-STYLE、OWN-SUCCESS-FOLLOW-INSTALL | 作品のページと同じ部品にし、末尾に SNS の文を置いた |
| 33 | 2 | visual | 鳩時計時報の実画面 | 白い地で画像の境界が消える | VIS-GESTALT-FIGURE-GROUND | ウィンドウの題の帯と外周を残して切り抜くと README に書いた |
| 34 | 2 | visual | 絵の列の置き方 | 足元・大きさ・切り抜きの縁の規則がない | VIS-ALIGN-GRID | README に 3 つの規則を書いた |
| 35 | 2 | essence | 「画面」の節、ついよみの「利用できない状態」の節 | 最初の画面と同じことを繰り返す | ESS-REMOVE | 外した |
| 36 | 2 | essence | 配布先の文の BOOTH | 入手先と重なる | OWN-FUNCTIONAL-COHESION | BOOTH を外し、「コードは GitHub に置いている。」にした |
| 37 | 2 | essence | /uma/・/jbdrawer/ の予測の問い | 既存の記事にない設問を持ち込む | ESS-UNITY | 外した(trim-teaching-elements) |
| 38 | 2 | essence | 一覧の並び | 利用できないついよみが 4 番目にある | ESS-ORGANIZE | ついよみを一覧の最後にした。絵の列はそのままにした |
| 39 | 2 | essence | /game/ の埋め込み | 作品のページと同じ埋め込みを 2 本並べる | ESS-REMOVE | /game/ は題と 1 行だけにした(requirements.md の URL の対応も直した) |
| 40 | 2 | owner | 作品のページの見出しと「© tapoh」 | どの製品のページにも置ける既定の型である | OWN-NOT-AI-LOOK | 一部を採った。見出しは慣例の語にした(#15)。作品の線画を題の隣に置く案は採らなかった。絵の列のほかに絵を増やすと、主役が 1 つでなくなる |
| 41 | 2 | owner | Tea / Simulation と見た目を分ける条件 | 書体と色の制約が vf-ui に渡っていない | OWN-LINK-TEASIM | README の色の節に、明朝・生成り・胡桃色を使わないと書いた。フッターの文を design.md の案にそろえた |
| 42 | 2 | writing | 「利用者」「Makyo」「minipomo」「紫の鳥」などの揺れ | 同じものを指す語が揺れる | WRT-TERM | 依頼者・作者・訪問者を `_design/history/glossary.md` に定義した。直した文書の中の揺れは直した。前の段の記録の文は書き換えていない |
| 43 | 2 | writing | orient.md・articulation.md の冒頭 | 先頭で結論が分からない | WRT-LEAD | 題の直下に結論を 1〜2 文で置いた |
| 44 | 2 | writing | /uma/ の注記の 2 通り | 同じ注記が違う | WRT-TERM | 「2010 年 7〜8 月の開催の一覧」にそろえた |
| 45 | 1 | writing | ux/ の英語の見出し | 本文と言語が違う | WRT-TERM | 採らない。vf-ux が使う雛形の見出しで、下流の工程がこの見出しで読むため |
| 46 | 1 | generic | フッターの上の 1px の線 | 飾りの線 | GEN-DECORATIVE-RULE | 外した(#19) |

## 衝突

| 組 | どこで | 採ったもの | 理由 |
|---|---|---|---|
| MOT-PURPOSE と MOT-CALM・MOT-ATTENTION-STAGES | 絵の列 | MOT-PURPOSE(オーナーの原則) | 動かすのは目を止める唯一の要素の絵の列だけで、出来事に連動した 1 回にすれば両立する |
| MOT-SUBJECT-MATERIAL と非スコープ(作品の画像の撮り直しをしない) | 絵の列の動き | 依頼者の判断として残し、推奨で暫定に決めた | 絵を部品に分けて描き直すかは作者だけが決められる。1 枚の絵の移動・回転・伸縮で作る(review-r1-open-conflicts) |
| VIS-HIERARCHY-ONE-FOCUS と REQ-001-002 | 390 のトップ | REQ-001-002 を保つ | 自己紹介を本文の段に下げれば、絵の列と SNS の文の両方が最初の画面に入る。essence の観点は絵を大きくする側を推したが、依頼者の到達点(フォロー)への経路を最初の画面に置く方を暫定で採った(review-r1-open-conflicts) |
| VIS-HIERARCHY-ONE-FOCUS と VH-002 の機械判定 | 390 の作品のページ | 依頼者の判断として残し、推奨で暫定に決めた | 文字を先に置き、実画面は切らずに縮める(review-r1-open-conflicts) |
| WRT-DEFINE と WRT-BACKED-CLAIM | フッターの Tea / Simulation | 依頼者の判断として残し、推奨で暫定に決めた | 関係は依頼者だけが知る事実である。行き先だけを言う「Tea / Simulation を YouTube で見る」にした |
| WRT-DEFINE と WRT-LABEL | 一覧の 1 行 | WRT-DEFINE | 定義を足さず、日常の語に置き換えて 1 行に収めた |
| OWN-CONVENTIONAL-HEADING と owner の観点の「見出しを問いの形に」 | 作品のページの見出し | OWN-CONVENTIONAL-HEADING | オーナーの発言を添えた項目である |
| OWN-IMPRESSION-WORDS と MOT-SPECIFIC-NOT-SUPERLATIVE | 自己紹介 | OWN-IMPRESSION-WORDS | 形容を足さず、作品の特徴を動詞で言う書き方で両方を満たした |
| VIS-SEPARATION-BY-SPACE と見本 E の罫(round2-pick-cast) | 一覧 | VIS-SEPARATION-BY-SPACE | オーナーの原則が、AI の暫定の判断より先である。generic の観点は表の行の罫を例外として残す側だったが、優先の順の 1 位を採った |
| GEN-PURPLE-BLUE-GRADIENT と accent-blue | 差し色 | accent-blue | 青系は依頼者の決定である。値の由来を作品の画面に求めて記録した |

## 2 回目

1 回目の反映のあとの文書を、owner・essence・visual・writing の 4 つの観点で読み直した。motion と generic の観点は、1 回目の指摘をすべて反映し、新しい要素を足していないため起動しなかった。2 回目の反映で動きを外したため、motion の観点の対象もなくなった。「対処」の列の判断は、どれも AI の暫定の判断である。

### 指摘と対処

| # | 重大度 | 観点 | 箇所 | 指摘 | 原則 | 対処 |
|---|---|---|---|---|---|---|
| 1 | 3 | essence | orient.md の主張 | 「種類の違う作品が、同じ作者の手から出ている」は、2 種類以上の作品を持つ制作者なら誰にでも当てはまり、「興味深いことをしている」を担わない | ESS-THESIS・OWN-IMPRESSION-WORDS | 主張を「どの作品も、身近な道具や遊びに、ひとつの仕掛けを入れて作られている」に替えた(thesis-one-twist)。上流の判断 |
| 2 | 3 | essence・writing | トップの自己紹介 | 作品名を挙げる 1 文目は作品を替えると書き換えが要る。2 文目「上の 4 匹は…」は絵の下の作品名と重なる。「読み合う」が通じない | ESS-THESIS・WRT-DEFINE | 主張を作者の行いとして言う 1 文にした。作品名・件数を書かない |
| 3 | 3 | owner | 作品のページの末尾の 1 文目(ほかの作品へ送る文) | 依頼者が teasimulation-site で外させた「末尾のほかの作品へのリンク」と同じ形である | OWN-NOT-AI-LOOK | 外した。末尾は SNS の文・ソースコード・トップへのリンクの 3 つにした |
| 4 | 3 | owner・essence | 絵の列の動き | 依頼者の言葉にも見本 E にも根拠がない。時報の文を外した判断と整合しない | OWN-NOT-AI-LOOK | 外した(no-motion が one-motion-on-art-row を置き換える) |
| 5 | 3 | writing | 画面の文の文末 | 依頼者は別のサイトで「文章はですますがいいですね」と述べている。「である」は硬い | WRT-VOICE | 画面の文を「です・ます」にした。文の案は構築の段で写すときに替える(design.md の語り手) |
| 6 | 3 | owner | マキョウの実画面 | ミサイルの煙と爆弾の絵の作者を確かめていない | OWN-OWN-ART-ONLY | 確かめるまで上半分だけを使う(makyo-art-scope を直した) |
| 7 | 3 | owner | 手書き風に描く AI の概要の図 | 左端のマヌルネコの写真の出所が分からない | OWN-OWN-ART-ONLY | 最初の画面の実物を結果の図にし、写真の部分を外す。確かめる事実に入れた |
| 8 | 3 | visual | 差し色 #1565C0 | Material Design の blue 800 の既定値と同じで、道具の既定値に見える | OWN-NOT-AI-LOOK・GEN-STOCK-PARTS | 値を仮にし、vf-ui が作者の絵の青から取り直すと決めた。上流の判断 |
| 9 | 3 | visual | 地の色 | 真っ白は道具の既定値に見える | OWN-NOT-AI-LOOK・GEN-FLAT-DEFAULT-BACKGROUND | わずかに冷たい白にすると決めた。値は vf-ui |
| 10 | 3 | visual・owner | 書体 | 依頼者が良いとした「図録」の書体と比べていない | OWN-IMPRESSION-WORDS | Zen Kaku Gothic New で暫定に進め、vf-ui の最初の見本で図録の書体と並べる。欧文と数字の書体も決める。上流の判断 |
| 11 | 3 | essence | 作品のページの 1 文と機能 | 1 文が作品の主張になっておらず、機能の行が仕掛けにかかわらない行を含む | ESS-THESIS | 1 文を作品の主張にし、機能を仕掛けにかかわる 3 行までにした(sequence.md) |
| 12 | 3 | owner | トップの配布先の文「コードは GitHub に置いている。」 | フォローの行き先が SNS の文と分かれ、まとまりが 2 つになる | OWN-FUNCTIONAL-COHESION | 外した。GitHub は作品のページの末尾と、SNS が空のときの代わりの文が受け持つ |
| 13 | 3 | visual | 本文の 1 行の長さ | 内容の最大幅と同じ値になっており、1 行が長すぎる | VIS-GRID-SWISS | 全角で約 40 字までと、最大幅とは別の値にした |
| 14 | 3 | visual | 画像の縦横比 | 極端な横長の図を 2 列に入れると小さくなる | VIS-GRID-SWISS | 横長・縦長・極端な横長の 3 つの型と、置き方の規則を決めた |
| 15 | 2 | visual | 余白 | 余白の値が箇所ごとに決まっていて、尺度がない | VIS-GESTALT-PROXIMITY | 4 段の名前の尺度にした。画像と説明の文は 1 つのまとまりにした |
| 16 | 2 | visual | /works/ の行と、トップの一覧の空の 3 列目 | 部品がページごとに違う。空の列が残る | VIS-CRAP-REPETITION | /works/ の行を縦に積み、作品のページと同じ部品にする。空の列を外す(ワイヤーフレームの注に書いた) |
| 17 | 2 | visual | 文字の太さ | 600 と 700 が混ざる | VIS-TYPE-HIERARCHY | 400・500・700 の 3 つにした |
| 18 | 2 | visual | 見出しの段の差 | 段の差が小さく、段に見えない | VIS-TYPE-HIERARCHY | 隣り合う段の比を 1.25 以上にした |
| 19 | 2 | visual | 390 の種類の印 | 作品名と別の行に落ちる | VIS-GESTALT-PROXIMITY | 作品名と同じ行に置く |
| 20 | 2 | essence | 一覧の 1 行と絵の列の作品名の色 | 「興味深い」を担う行が灰色で目立たなくなる | OWN-IMPRESSION-WORDS | 本文の色にした |
| 21 | 2 | visual | `beaver.png` の解像度 | 207×247 で、表示の高さに対して足りない | OWN-FINISH | 元の絵から切り直す。できなければ絵の列の高さを抑える |
| 22 | 2 | visual | 下線の色 | 文字と同じ濃さで重い | VIS-CRAP-CONTRAST | 文字より淡くし、ポインタを載せたら濃く太くする |
| 23 | 2 | writing | 一覧の 1 行の文末 | 文末が文と体言止めで混ざる | WRT-TERM | 体言止めにそろえた |
| 24 | 2 | writing | vvcore の 1 行 | 「VOICEVOX CORE」が一覧で定義されない | WRT-DEFINE | 「VOICEVOX の音声合成」にした。terms.md の初出も直した |
| 25 | 2 | writing | ついよみの 1 行 | 「Twitter」がいまの名前でない | WRT-BACKED-CLAIM | 「X(旧 Twitter)」にした |
| 26 | 2 | writing | カンパ版の語 | 語が画面に残る箇所がある | WRT-PLAIN | terms.md で、語を出さず注の行で言うと決めた |
| 27 | 2 | writing | 「利用者」 | 依頼者と訪問者のどちらを指すかが文ごとに違う | WRT-TERM | 依頼者か訪問者に替えた(9 か所) |
| 28 | 2 | writing | 見出しの名前 | 「使い始めると」「できること」「ソース」が、1 回目で決めた「機能」と段落に合っていない | WRT-TERM | sequence.md・design.md・chain.md を直した |
| 29 | 2 | writing | 記号の出典 | I6・見本 B〜G・spike-b・V10・VIS-* などの出典がない | WRT-DEFINE | orient.md・articulation.md・ux/README.md に出典の段落を足した |
| 30 | 2 | writing | 冒頭の結論 | design.md・sequence.md・goals.md・errors.md に結論がない | WRT-LEAD | 冒頭に結論を足した |
| 31 | 2 | writing | ia.md のラベル | 「BOOTH を見る」「サンプルサイトを見る」の規則がない | WRT-LABEL | 規則の行を足した |
| 32 | 2 | writing | ux/README.md の藍 | 「#4338ca」は使わないのに残っている | WRT-BACKED-CLAIM | 道具の既定の藍を差し色に替えたことと、残りの面の色が道具の既定であることを書いた |
| 33 | 2 | owner | SNS の文 | 「新しい作品ができると X で知らせ」は作者の行動で、確かめていない | OWN-SUCCESS-FOLLOW-INSTALL | 確かめる事実に入れた(check.md) |
| 34 | 2 | essence | ついよみを絵の列に置く | 利用できない作品を最初の画面に置く理由が書かれていない | ESS-THESIS | 作者の絵がある 4 作品であるため残すと、理由を design.md に書いた |
| 35 | 2 | writing | chain.md の U-06 と推奨の順序 | 外した単位と辺が残っている | WRT-BACKED-CLAIM | 外したと書き、順序から外した辺を除いた |
| 36 | 1 | writing | check.md の U-05 の例 | 外した時報の文を例にしている | WRT-BACKED-CLAIM | 正時の読み上げと設定の表にした |
| 37 | 2 | visual | 820・1180 の幅、マキョウと vvcore のワイヤーフレーム | 画面がない | VIS-ALIGN-GRID | 直さない。vf-ui の画面の段で作る(残したもの) |
| 38 | 2 | owner | uma・jbdrawer の「システム」の節 | 記事の節を保つ決定(REQ-001-014)と、教材にしない決定(trim-teaching-elements)がぶつかる | OWN-CONVENTIONAL-HEADING | 依頼者の決定(既存の記事の節を保つ)を保ち、依頼者の判断として残した |

### 衝突

| 組 | どこで | 採ったもの | 理由 |
|---|---|---|---|
| 1 回目の MOT-PURPOSE の行 | 絵の列 | 置き換えた | 2 回目で動きを外したため、1 回目の衝突の表の MOT-PURPOSE と MOT-SUBJECT-MATERIAL の 2 行は効力を失った(no-motion) |
| ESS-THESIS と REQ-001-014(記事の節を保つ) | uma・jbdrawer の「システム」の節 | REQ-001-014 | 依頼者の決定である。節を保ち、主張を支えるかは依頼者が見て決める |
| OWN-IMPRESSION-WORDS(やわらかい)と WRT-VOICE | 画面の文の文末 | WRT-VOICE | 依頼者の発言のある項目である。「です・ます」はやわらかさとも矛盾しない |

### 残したもの

上限の 2 回に達した(`docs/workflows/2026-12-16-astro-site.json` の loops)。続けずに打ち切り、次の項目を vf-ui と依頼者に渡す。理由は、残りが値と画面の段の項目と、依頼者だけが決められる事実で、3 回目の文書のレビューでは解決しないためである。

- vf-ui:差し色と地の色の値、図録の書体との比較と欧文の書体、余白の 4 段の値、820・1180 の幅とマキョウ・vvcore の画面、`beaver.png` の切り直し
- 依頼者が確かめる事実:X と YouTube のアカウントを公開してよいかと、新しい作品を X で知らせているか。マキョウの煙と爆弾の絵の作者。手書き風に描く AI の概要の図の写真の出所。tapoh と Tea / Simulation の関係の言い方。check.md の残りの事実
- 依頼者の判断:サイトの主張と自己紹介の 1 文(thesis-one-twist)。uma・jbdrawer の「システム」の節を残すか
