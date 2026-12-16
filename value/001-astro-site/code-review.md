# コードのレビュー — tapoh.net を Astro で作り直す

レビューは code-practice-reviewer が 2026-12-16 に 1 回行った。対象は astro.config.mjs・package.json・src/・scripts/・tests/・.github/workflows/ である。

| 番号 | 確かさ・重大度 | 指摘 | 対処 |
|---|---|---|---|
| 1 | CONFIRMED・高 | Pages の source が legacy のままで、このままマージすると公開が壊れる | コードでは直せない。切り替えとマージの順序を PR の本文と needs-human の Issue に書いた |
| 2 | PLAUSIBLE・中 | pages.yml の build のジョブにも `pages: write` と `id-token: write` が付く | 権限を deploy のジョブにだけ付けた |
| 3 | CONFIRMED・低〜中 | 既存の URL の一覧に、Jekyll の部品(`/assets/css/main.css`・`/assets/js/*`・`/banner.js` など)を置かない旨が書かれていない | 直していない。PR の本文に、意図して置かないと書いた |
| 4 | CONFIRMED・低 | Google Fonts に依存し、外部の CSS を検出する検査がない | 直していない。残るリスクとして報告に書いた |
| 5 | CONFIRMED・低 | E2E が CI に入っていない | 設計どおりである(harness.md)。PR の本文に書いた |
| 6 | CONFIRMED・低 | 禁じた CSS の検査が `scroll-behavior` と SVG の中を見ない | 直していない。動きを足す変更が出たときに検査を足す |
| 7 | CONFIRMED・軽微 | 単体テストの名前が「4 つの検査」だが、実際は 5 つである | 名前を直した |
| 8 | CONFIRMED・軽微 | Pages の「Enforce HTTPS」が無効である | 切り替えのあとに有効にすることを needs-human の Issue の手順に入れた |
