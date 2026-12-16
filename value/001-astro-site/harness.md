# tapoh.net を Astro で作り直す — 品質ハーネス

feature-id: 001-astro-site

結論:自動の検査を 6 つ、pull_request で GitHub のランナーの 1 つの job に置く(astro build・リンクの検査・既存の URL・画像の許可の一覧・CSS の禁止の検査・作品のデータの検査)。Pages に置く job は master への push でだけ動かす。判断のゲートは、コミットごとの ja-review、作品の事実の照合、画面のレビューの 3 つにした。

> ゲートは「防ぐ欠陥クラス」に対応づけられていなければ形だけのものである。対応づけられないものは外す。

## 検知したい欠陥クラス

一覧の正本は `docs/process/defect-classes.jsonl` である(この段で新しく作った)。先例の app-flood と game-flood の登録簿から、この案件に当てはまる DEF-006(game-flood の unmeasured-treated-as-pass)を継承した。ほかの先例のクラス(採点の母集団・SwiftUI の文字列の鍵など)は、静的なサイトに当てはまらないため写していない。

| ID | 名称 | 症状 | 実績 | 検知する工程 | 費用 |
|---|---|---|---|---|---|
| DEF-001 | 道具の既定の見た目 | 塗りのボタン・角丸・影・既定の色が残る | 2 回(前回の試作を依頼者が退けた。仮の差し色が Material の既定値であった) | vf-ui + CI の CSS の検査 | 低・自動 |
| DEF-002 | 作者の絵でない画像の混入 | ずんだもんの画像・爆発の絵がページや OGP に入る | 1 回(design-review で makyo-thumbnail.jpg の爆発の絵を見つけた) | vf-requirements + CI の画像の許可の一覧 | 低・自動 |
| DEF-003 | 作品の事実との食い違い | 説明・動作環境・価格・状態が `_design/works/` と合わない | 3 回(作品を見ずに作った試作、Mac 版との食い違い、旧名の Twitter) | 文の案の出典(vf-learn・vf-motivate)+ CI の出典の検査 + 受入の照合 | 中 |
| DEF-004 | 文体の揺れ | 画面の文の文末が混ざる。文書に話し言葉が残る | 2 回(design-review の 2 回目の WRT-VOICE、writing の観点の指摘) | コミットごとの ja-review | 中 |
| DEF-005 | 390px での横のはみ出し | 横スクロールが出る | 1 回(vf-ui の見本の vvcore) | E2E の scrollWidth の計測 | 低・自動 |
| DEF-006 | 計測しないまま合格とする | スクリーンショットを目で見ただけで合格にする | game-flood から継承 | 受入シナリオに数値の判定を書く | 低 |
| DEF-007 | 既存の URL・画像の欠落 | 外部のリンク元が 404 になる | 0 回(VH-003 の外れ判定。検査は自動で費用がほぼない) | CI の URL の検査 | 低・自動 |
| DEF-008 | 内部のリンク切れ | 存在しないページ・画像・アンカーを指す | 0 回(teasimulation-site の `scripts/check-links.mjs` の先例) | CI のリンクの検査 | 低・自動 |

## ゲート配置

| ゲート | 位置 | 判定方法 | 防ぐ欠陥クラス | 守る要素(タグ) | 費用 | 採否 |
|---|---|---|---|---|---|---|
| GATE-value-falsifiable | orient 出口 | 外れ判定の有無 | — | — | 低 | 通過済み(orient.md の VH-001〜003 に外れ判定がある) |
| GATE-req-lint | requirements 出口 | `lint-requirements.py` | DEF-003・DEF-007(要求の検証の書き方) | 全要素 | 低・自動 | 採用 |
| GATE-flow-coverage | userflows 出口 | 要求とフローの双方向 | — | core | 低・自動 | 採用 |
| GATE-ci-build | PR ごと(CI) | `astro build` が成功する。作品のデータの型の検査で、入手先の URL の空と出典の欠けを失敗にする(REQ-001-036) | DEF-003・DEF-007 | E-003・E-005(core) | 低・自動 | 採用 |
| GATE-ci-links | PR ごと(CI) | `scripts/check-links.mjs` が、出力の HTML の内部のリンク・画像・アンカーの先がすべて出力にあるかを見る。外部のリンクは見ない(makyo.tapoh.net が停止するたびに公開が止まるため。`ux/states.md`) | DEF-008 | E-004・E-005・E-007(core) | 低・自動 | 採用 |
| GATE-ci-urls | PR ごと(CI) | `scripts/check-urls.mjs` が、`requirements.md` の「置く」とした URL と、origin/master の `assets/images/`・`assets/icon/` の全ファイル(simplechat-arch.svg を除く)が出力にあるかを見る。一覧は `scripts/legacy-paths.txt` に固定する | DEF-007 | E-007(core)・E-014・E-015 | 低・自動 | 採用 |
| GATE-ci-own-art | PR ごと(CI) | `scripts/check-images.mjs` が、出力の画像(OGP の画像を含む)を許可の一覧 `scripts/allowed-images.txt` と照合する。makyo-thumbnail.jpg・makyo-5.png・makyo-7.png・ずんだもんの画像があれば失敗にする | DEF-002 | E-001(core)・E-021 | 低・自動 | 採用 |
| GATE-ci-no-default-look | PR ごと(CI) | `scripts/check-css.mjs` が、出力の CSS に `box-shadow`・0 を超える `border-radius`・リンクとボタンの背景色・差し色の面・`transition`・`animation` がないかを見る。YouTube の埋め込みの中は対象外 | DEF-001 | E-005・E-006(core) | 低・自動 | 採用 |
| GATE-ja-review | コミットごと(判断) | 日本語の文書(value/・_design/・docs/ の .md)か、画面の文言(作品のデータ・ページの文)を変えたコミットの前に、ja-review スキルを実行し、指摘を反映してからコミットする | DEF-004 | E-002・E-003・E-004(core) | 中 | 採用(ワークフローの vf-harness の段の指示) |
| GATE-contract | construct 出口 | `verify-contract.sh`(PROJECT=リポジトリの根、FEATURE=001-astro-site) | — | 全要素 | 低・自動 | 採用 |
| GATE-review | construct 出口 | code-practice-reviewer と、screen-review の段の design-lenses・product-design-reviewer | DEF-001・DEF-005 | core | 中 | 採用 |
| GATE-acceptance | acceptance 出口 | `acceptance/` のシナリオをビルドの出力に対して実行する。最初の画面とはみ出しは数値で判定する | DEF-002・DEF-003・DEF-005・DEF-006・DEF-007 | core・supporting | 高 | 採用 |
| GATE-trace | trace 出口 | 穴ゼロ | — | 全要素 | 低・自動 | 採用 |

> 自動のゲートは限界費用がほぼないため、すべて通す。判断のゲートだけが費用の判断の対象である。

外したゲート:
- 外部のリンクの応答の検査:makyo.tapoh.net の Cloudflare Tunnel の停止(2026-12-07 に観測)のたびに CI が失敗し、サイトの側では直せない。防ぐ欠陥クラスがサイトの側にない。
- 画面のスクリーンショットの差分の検査(視覚の回帰):作り直しの最初の版で、比べる基準の画像がない。DEF-001 は CSS の検査と画面のレビューで検出する。
- Lighthouse などの性能の検査:性能の要求を置いていない(`requirements.md` の矛盾点検)。画像の重さは構築の段で扱う。

### CI と Pages の job

公開リポジトリのため、CI は GitHub のランナー(`ubuntu-latest`)で動かし、セルフホストのランナーを使わない。フォークからの PR が家庭内のマシンでコードを実行できるためである(`~/.claude/CLAUDE.md`)。既定の枝は master である。

| workflow | 契機 | ランナー | 中身 |
|---|---|---|---|
| `.github/workflows/ci.yml` | `pull_request`(全枝)と `push`(master 以外) | `ubuntu-latest` | `npm ci` → `npm run ci`(`astro build` と、上の GATE-ci-* の 5 つの検査の script) |
| `.github/workflows/pages.yml` | `push`(`branches: [master]`)と `workflow_dispatch` | `ubuntu-latest` | `npm ci` → `npm run ci` → `actions/upload-pages-artifact`(`dist/`)→ `actions/deploy-pages`。`permissions: pages: write, id-token: write`。`concurrency: pages` |

- Pages の job は、検査が通ったときだけ公開する(同じ `npm run ci` を通す)。pull_request では公開しない。
- `public/CNAME` に `tapoh.net` を置く。Pages の source を「GitHub Actions」に切り替えるのは依頼者で、マージの前に行う(ワークフローの ship の段)。切り替えの前に master に入ると、旧来の Jekyll のビルドが Astro のファイルを公開し、本番が壊れる(`ux/states.md` の Critical の行)。
- `.travis.yml`・`Gemfile`・`_config.yml` など Jekyll のファイルは、構築の段で外す(ワークフローの vf-construct の段)。

## レビューエージェントの選定

| エージェント | 採否 | 理由 |
|---|---|---|
| architecture-reviewer | 不採用 | 静的なサイトの 1 つのリポジトリで、部品が複数のサービスにまたがらない。作品のデータとページの経路は spike-b から引き継ぐ |
| code-practice-reviewer | 採用 | 既定。ワークフローの code-review の段 |
| test-pyramid-reviewer | 採用 | 検査の script と E2E を書いたあとに必ず回す |
| product-design-reviewer | 採用 | 画面を持つ。vf-ui で 1 回回した(`ui-review.md`)。構築のあとの screen-review の段で 1440 と 390 を見る |
| document-reviewer | 不採用 | 訪問者向けの文書(README など)を新しく出さない。value/ の文書は ja-review が見る |
| natural-language-reviewer | 不採用 | 画面の文言は ja-review(言葉の観点を含む)と brand の観点が見る。同じ文を 2 つのレビュアーで重ねて見ない |

## 構築層への要求(契約の I4)

### テスト戦略

- 単体:作品のデータの検査(入手先の URL の空、出典の欠け、種類の印が 5 語のどれか、状態の値)を、Astro の content collection の schema(zod)で書く。ビルドが失敗することを、壊したデータの fixture で 1 回ずつ確かめる。
- 結合:`scripts/check-*.mjs` の 5 つを、ビルドの出力(`dist/`)に対して実行する。それぞれ、壊した出力(リンク先を消す・禁止の画像を置く・box-shadow を足す・既存の URL を消す)で失敗することを 1 回ずつ確かめる(REQ-001-031・REQ-001-036)。
- E2E:Playwright で、1440×900・1180×820・820×1180・390×844 の 4 つの幅について、最初の画面の要素の位置・scrollWidth・計算後の font-size の最小値・入手先のリンクの高さを測る。JavaScript を止めた回(REQ-001-033)と、ウェブフォントの読み込みを止めた回(REQ-001-034)を含める。E2E は CI に入れず、受入の段で手元で実行する(ブラウザの導入が CI の時間を延ばすため。ビルドの出力の静的な検査で DEF-007・DEF-008 は検出する)。
- 比率の方針:静的な検査(ビルドと script)を厚く、E2E は受入シナリオの数値の判定に絞る。

### 禁止する手法・ライブラリ

- 塗りのボタン・角丸・影・グラデーション・動き(`transition`・`animation`)を使わない(DEF-001。`DESIGN.md` の Do's and Don'ts)。
- UI の部品集(Tailwind の既定のテーマ・shadcn など)と、Inter などの別の欧文書体を足さない。トークンは `ui-samples/tokens.css` の変数の名前のまま使う。
- JavaScript を、内容とリンクの表示に使わない(REQ-001-033)。アクセス解析を入れない(orient.md の非スコープ)。
- 作者の手描き以外の絵を使わない。マキョウの実画面は `makyo-play-image.png` の上半分だけを使う(makyo-art-scope)。

### 守るべき既存規約

- 文言の正本は `ux-motivate/design.md` と `ux-learn/sequence.md` で、画面の文は「です・ます」に替えて写す。作品の事実は `_design/works/*.md` だけから取る。
- 作品のデータの各文に、出典(`_design/works/<作品>.md` の節)を欄として持たせる。受入で文ごとに照合するためである(DEF-003)。
- 見た目は `DESIGN.md` に従う。決まりから外れるときは、外れた理由を構築の逸脱報告(O6)に書く。
- 既存の URL は `requirements.md` の「URL の対応」の表に従う。`/assets/images/` の画像は同じパスで `public/` に置く。
- コミットの前に ja-review を実行する(GATE-ja-review)。`_design/history` を変えたら `rh.py check _design/history` を違反 0 件に保つ。

### 非機能要求

- 性能:要求は置かない。絵の列の 4 枚は表示の 2 倍の解像度までに縮めて置き、`width` と `height` を指定する。
- セキュリティ:入力のない静的なサイトである。CI は公開リポジトリのため GitHub のランナーで動かす。Pages の job の権限は `pages: write` と `id-token: write` に限る。プライバシーポリシーのページは `noindex, nofollow, noarchive` にし、sitemap から外す(REQ-001-016)。

### 模擬実装に置き換えた外部依存

- なし。Pages への公開は、依頼者が source を切り替えたあとの最初の master への push で、実物で確かめる(ship の段の手順)。

### 「動けばよい」を許す範囲

- なし。作り直しの本番の版である。ただし、依頼者が確かめる事実(`ux-learn/check.md`。SNS のアカウントを公開してよいか、マキョウの煙と爆弾の絵の作者など)は、仮の文と仮の範囲で作り、データの 1 か所で替えられるようにする。

## 計測

VH-001 と VH-002 の観測可の指標は、サイトの外の数値である(orient.md)。サイトに計測の仕組みは置かない。

| 指標 | 何を記録するか | どこに残すか | 誰がいつ |
|---|---|---|---|
| SNS のフォロー数 | X・YouTube・GitHub のフォロー数を、公開の日と 1 か月後に記録する | 実装の Issue #6(https://github.com/tapoh22334/tapoh22334.github.io/issues/6)のコメント | 依頼者。公開の日と 1 か月後 |
| BOOTH の作品ページの閲覧数 | BOOTH の管理画面の、鳩時計時報・ミニポモ・sstimer・ついよみの閲覧数の、公開の前後 1 か月 | 同じ Issue のコメント | 依頼者。公開から 1 か月後 |

## 費用対効果の点検

- [x] 前工程で防げるものを、後工程の高いゲートで検出していないか
- [x] 同じ欠陥クラスを複数ゲートで重複して見ていないか
- [x] 実績ゼロの欠陥クラスに高いゲートを張っていないか

- DEF-003(作品の事実)は、受入の照合(高い)だけでなく、作品のデータの出典の欄と schema の検査(低い)で先に検出する。受入では、出典の欄が指す節に、その事実があるかだけを見る。
- DEF-001 は、CSS の検査(自動)と画面のレビュー(判断)の 2 か所で見る。CSS の検査は値の有無しか見られず、画面のレビューは「どこにでもある見た目か」を見るため、見るものが重ならない。
- DEF-007・DEF-008 は実績が 0 回だが、検査は自動で、費用が低い。高いゲート(受入)では、CI の検査が通っていることを確かめるだけにする。

上流に移した判断:

| 欠陥クラス | 元の検知工程 | 移した先 | 理由 |
|---|---|---|---|
| DEF-003 | design-review・受入 | 作品のデータの出典の欄と schema(構築の段の CI) | 文ごとに出典を持てば、出典の欠けはビルドで検出される |
| DEF-005 | 受入の目視 | vf-ui の見本の撮影で scrollWidth を測る(済み)+ 受入の数値の判定 | 見本の段で 1 件を検出し、`min-width: 0` の決まりを tokens.css に入れた |
| DEF-002 | design-review | CI の画像の許可の一覧 | 一覧と照合すれば、画像を足すたびに自動で検出される |
