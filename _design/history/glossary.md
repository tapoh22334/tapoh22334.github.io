# 用語集

記録に出てくる記号と呼び名を 1 語 1 行で定義する。規則は research-history の SKILL.md にある。

## ドメインの用語

| 呼び名 | 定義 | 初出 |
|---|---|---|
| SNS | X・YouTube などの、訪問者がフォローできる発信の場 | a-theme-constrains-layout |
| AI | 生成 AI。「AI っぽい」は、型どおりの角丸カードと塗りのボタンが並ぶ見た目を指す | ai-look-is-absence-of-choice |
| VOICEVOX | 無料の音声合成ソフト。作品の多くが、この声を使う | voice-runs-through-works |
| CORE | VOICEVOX CORE。VOICEVOX の音声合成の部分を、ほかのプログラムから呼び出せるようにしたライブラリ | voice-runs-through-works |
| BOOTH | pixiv の作品の販売と配布のサービス。デスクトップのアプリ 4 つを、ここで配布している | build-astro-site |
| URL | ページの所在を示す文字列。既存の URL は、現在のサイトが公開しているページと画像のパスを指す | build-astro-site |
| X | 短い投稿の SNS(旧 Twitter)。作者のアカウントは現在のサイトでコメントアウトされている | follow-links-provisional |
| 依頼者 | サイトの持ち主で、作り直しを頼んだ人。作品の作者と同じ人である | site-redesign |
| 作者 | 作品を作った人。サイトの文では「tapoh」と呼ぶ | art-is-owners-own |
| 訪問者 | サイトを見に来る人 | site-redesign |
| AWS | Amazon のクラウドのサービス。競馬の勝率予測のシステムの一部(EC2・S3)が、ここで動く | accept-jfact-fixes |

## 作業の途中で付けた呼び名

構築方法の比較(ab-mockups など)では、A と B は構築方法の案を指す。2 回目の見本(round2-pick-cast)では、A〜H は見本の記号を指す。対応は `_design/research/50-samples.md` にある。

| 呼び名 | 定義 | 初出 |
|---|---|---|
| A | 構築方法の比較では Jekyll のテーマを上書きする案。2 回目の見本では hour(時報の文と鳩) | a-theme-constrains-layout |
| B | 構築方法の比較では Astro で作り直す案。2 回目の見本では quiet(文字の一覧と小さな絵) | ab-mockups |
| C | 2 回目の見本の ink(絵の黒い輪郭線を枠の線にする) | round2-pick-cast |
| D | 2 回目の見本の previous(前回の試作。最悪の基準点の対照) | round2-pick-cast |
| E | 2 回目の見本の cast(作者の絵を 1 本の線の上に並べる) | round2-pick-cast |
| F | 2 回目の見本の maru(丸ゴシックと丸み。やわらかさの上限の対照) | round2-pick-cast |
| G | 2 回目の見本の bluefield(深い青の面) | round2-pick-cast |
| H | 2 回目の見本の appblue(アプリと同じ青の帯) | round2-pick-cast |
| VH-001 | 価値仮説:制作者に興味を持った人が、トップで何を作る人かを掴み、フォローか入手に進む | 001-astro-site |
| VH-002 | 価値仮説:特定の作品を目的に来た人が、その作品を理解し、入手するか遊ぶ | 001-astro-site |
| VH-003 | 価値仮説:既存の URL から来た人を失わない | 001-astro-site |
| E-026 | 分節の要素:全ページ共通のナビゲーションのメニュー(value/001-astro-site/articulation.md) | no-global-menu |
| CONF-012 | vf-intent の衝突の型:見つけさせることと味わわせること(没入)。再生中は案内を目立たなくする | video-page-without-feel |
| REQ-001-014 | 要求:/uma/ と /jbdrawer/ で、現在のサイトの記事の内容(文・図・リンク)を欠かさずに表示する(value/001-astro-site/requirements.md) | learn-keep-article-order |
| REQ-001-006 | 同じく要求。作品のページの最初の画面に、題・1 文・実物・入手先を収める | accept-value-layer-deviations |
| REQ-001-011 | 同じく要求。動画の作品のページに、YouTube の動画を埋め込みで表示する | accept-value-layer-deviations |
| REQ-001-012 | 同じく要求。ソースコードが公開のリポジトリにある作品のページに、リポジトリへのリンクを置く | accept-jfact-fixes |
| D-1 | 逸脱報告(value/001-astro-site/deviations.md)の 1 件目。概要の図の写真を外した版を使う | accept-value-layer-deviations |
| D-2 | 逸脱報告の 2 件目。/game/ に動画の埋め込みを置かない | accept-value-layer-deviations |
| D-3 | 逸脱報告の 3 件目。入手先のない研究の作品に、入手先を置かない | accept-value-layer-deviations |
| E-018 | value/001-astro-site/articulation.md の境界面の要素の 1 つ。鳩時計時報のページの時報の文 | drop-time-report |
| REQ-001-002 | value/001-astro-site/requirements.md の要求。390×844 のトップの最初の画面に SNS のリンクを入れる | review-r1-open-conflicts |
| REQ-001-013 | 同じく要求。鳩時計時報のページに時報の文を出す。design-review で非スコープに移した | drop-time-report |
| REQ-001-022 | 同じく要求。サイトの画像に作者の絵・実画面・記事の図だけを使う | makyo-art-scope |
| REQ-001-035 | 同じく要求。SNS の URL が空なら、その句を出さない | handoff-rules-after-review |
| UF-001-015 | value/001-astro-site/userflows.md のフロー。鳩時計時報のページで時報の文を見る。design-review で非スコープに移した | drop-time-report |
| E-013 | value/001-astro-site/articulation.md の要素。足元の著作権の表示。usecase-review で外した | drop-copyright-line |
| REQ-001-018 | 同じく要求。全ページの足元に Tea / Simulation へのリンクを置く | drop-copyright-line |
| JP | 書体の名前 Noto Serif JP・Noto Sans JP の一部。日本語用の字形を持つ版を示す | ui-type-one-family |
| J-FACT | value/001-astro-site/acceptance/judged-criteria.md の判断判定。作品の説明の文を、出典の節の事実と文ごとに照合する | acceptance-two-layers |
| REQ-001-015 | 同じく要求。既存の URL と /assets/images/・/assets/icon/ の全ファイルを、ビルドの出力の同じパスに置く | acceptance-two-layers |
| PR | GitHub の pull request。枝の変更を master に取り込む前に、検査とレビューを受ける単位 | harness-ci-on-pr |
| E2E | 端から端までの試験。ブラウザでページを開き、画面の要素の位置や幅を測る | harness-ci-on-pr |
| CI | 継続的な統合。PR や push のたびに、GitHub Actions でビルドと検査を自動で走らせる仕組み | harness-ci-on-pr |
| CSS | ページの見た目(色・余白・字の大きさ)を指定する言語 | harness-ci-on-pr |
