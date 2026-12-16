# 作業記録 — tapoh.net を Astro で作り直す

構築契約の O3 である。実施した作業と、対応する要求を並べる。

| ID | 作業 | 要求 |
|---|---|---|
| T-01 | Jekyll のファイルを削除した:`_config.yml`・`_layouts/`・`_includes/`・`_sass/`・`_pages/`・`_posts/`・`_data/`・`Gemfile`・`Rakefile`・`staticman.yml`・`banner.js`・`.travis.yml`・`index.md`・`assets/js/`・`assets/css/`・テーマの `package.json` と `package-lock.json`・テーマの `LICENSE`(Minimal Mistakes の著作権表示で、テーマを外したため不要になった) | — |
| T-02 | `assets/images/` と `assets/icon/` を `public/assets/` に移し、PR #4 が削除する `simplechat-arch.svg` を削除した。`CNAME` を `public/CNAME` に移した | REQ-001-015 |
| T-03 | PR #3 のプライバシーポリシーを `public/privacy/b2449b597dadec57/index.html` に置いた(front matter を削除した。deviations.md の D-10) | REQ-001-016 |
| T-04 | Astro 7 の骨組み(`package.json`・`astro.config.mjs`・`tsconfig.json`・`.gitignore`)を作った | — |
| T-05 | 作品のデータの型を `src/content.config.ts` に書き、出典の実在と入手先の URL を検査させた | REQ-001-023・REQ-001-036 |
| T-06 | 作品のデータ 10 件を `src/content/works/` に書いた。文は ux-motivate/design.md と ux-learn/sequence.md から、事実は `_design/works/` から取った。マキョウの入手先は https://makyo.tapoh.net にした(PR #4) | REQ-001-003・006・007・009・010・012・014・017・023・025 |
| T-07 | `ui-samples/tokens.css` を `src/styles/global.css` に移し、足りない部品を足した | REQ-001-008・021 |
| T-08 | 共通の枠(`Base.astro`)・入手先の行・SNS の文・末尾・まとめの部品を作った | REQ-001-005・007・018・019・020・024・035 |
| T-09 | トップ・作品のページ・まとめのページ・404・sitemap を作った | REQ-001-001〜006・011・015・016・030・032・033 |
| T-10 | 絵の列の 4 匹と実画面を `public/img/` に複製した(元は git の管理外の `_design/tiles/img2/` と `ui-samples/img/`)。概要の図の写真を除いた版を作った | REQ-001-001・006・022 |
| T-11 | 共有のカードの画像を `scripts/make-og.sh` で作り、`public/og/` に置いた | REQ-001-020・022 |
| T-12 | 検査 4 つ(`scripts/checks/`)と、既存の URL の一覧・画像の許可の一覧を作った | REQ-001-008・015・022・031 |
| T-13 | 検査の試験(`tests/unit/checks.test.mjs`)と、データと設定を替えたビルドの試験(`tests/unit/build.test.mjs`)を作った | REQ-001-010・018・023・031・035・036 |
| T-14 | 受入シナリオの E2E(`tests/e2e/`、58 件)を作った | REQ-001-001〜012・014・016・017・019〜022・024・025・030・032〜034 |
| T-15 | PR の検査(`ci.yml`)と Pages への公開(`pages.yml`)の workflow を作った | REQ-001-031 |
| T-17 | 構築の段のレビュー(画面とコード)の指摘を直した(design.md の「構築の段のレビュー」) | REQ-001-008・021・022・033・036 |
| T-16 | 設計の判断 3 件を `_design/history/` に書いた(construct-font-optional・construct-jbdrawer-overview・construct-og-cards) | — |
