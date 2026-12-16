# トレーサビリティ報告 — 001-astro-site

> この文書は `generate-trace.py` の生成物。**手で編集しない。**
> 直したくなったら元の ID かスクリプトを直す。

- 要求 31 件 / ユーザフロー 16 件 / シナリオ 42 件
- 実行結果: 20261216-160840
- 穴: **0 件**

## 追跡表

| 要求 | 型 | 由来 | UF | シナリオ | 実装 | 結果 |
|---|---|---|---|---|---|---|
| REQ-001-001 | Event-driven | VH-001 / E-001 / round2-pick-cast | UF-001-001,UF-001-002 | 4 | `src/pages/index.astro` の絵の列(`.stage`)… | 通過 |
| REQ-001-002 | Event-driven | VH-001 / E-002 | UF-001-001 | 2 | `src/pages/index.astro` の `.intro` の 1… | 通過 |
| REQ-001-003 | Event-driven | VH-001 / VH-002 / E-003 / no-new-works / works-facts-fixed | UF-001-002,UF-001-012 | 2 | `src/pages/index.astro` の `#works`。行は … | 通過 |
| REQ-001-004 | Ubiquitous | VH-001 / E-003 / 50-samples の判断基準 4 | UF-001-002 | 2 | `src/styles/global.css` の `.works`・`.l… | 通過 |
| REQ-001-005 | Event-driven | VH-001 / E-006 / owner-success-is-follow-or-install / a-theme-constrains-layout | UF-001-001,UF-001-017 | 2 | `src/components/SnsSentence.astro`(トップ… | 通過 |
| REQ-001-006 | Event-driven | VH-002 / E-004 / round2-pick-cast の判断基準 3 | UF-001-002,UF-001-003,UF-001-005,UF-001-006,UF-001-011 | 2 | `src/pages/[...path].astro` の `.work-t… | 通過 |
| REQ-001-007 | Ubiquitous | VH-002 / E-005 / 20-structure の「行動の種類の数」「係留」 | UF-001-002,UF-001-003,UF-001-004,UF-001-006,UF-001-011 | 4 | `src/components/GetLinks.astro`(作品のページ… | 通過 |
| REQ-001-008 | Ubiquitous | VH-001 / owner-rejects-ai-look / round2-pick-cast の判断基準 1・2 | UF-001-002 | 2 | `src/styles/global.css`(`ui-samples/to… | 通過 |
| REQ-001-009 | Event-driven | VH-002 / E-009 / `_design/works/*.md` | UF-001-002,UF-001-003,UF-001-012 | 4 | 作品のデータの `get[].env`・`note`。`GetLinks.a… | 通過 |
| REQ-001-010 | State-driven | VH-002 / E-009 / tuiyomi.md の「現在利用不可」/ works-facts-fixed | UF-001-007,UF-001-012,UF-001-016 | 3 | 作品のデータの `status`。`index.astro`・`Summar… | 通過 |
| REQ-001-011 | Event-driven | VH-002 / E-010 / own-art-only | UF-001-006 | 1 | `src/pages/[...path].astro` の YouTube … | 通過 |
| REQ-001-012 | Optional | VH-001 / E-017 | UF-001-011 | 2 | 作品のデータの `repo`。`src/components/Tail.as… | 通過 |
| REQ-001-014 | Event-driven | VH-002 / VH-003 / E-008 / works-facts-fixed | UF-001-004,UF-001-005 | 1 | `src/content/works/uma.yaml`・`jbdrawer… | 通過 |
| REQ-001-015 | Ubiquitous | VH-003 / E-007 / E-015 | UF-001-004,UF-001-014 | 4 | 既存の URL の経路は作品のデータの `path`。画像は `public… | 通過 |
| REQ-001-016 | Ubiquitous | VH-003 / E-014 | UF-001-014 | 1 | `public/privacy/b2449b597dadec57/index… | 通過 |
| REQ-001-017 | Ubiquitous | VH-002 / PR #4 / makyo.md | UF-001-003 | 1 | `src/content/works/makyo.yaml` の `get[… | 通過 |
| REQ-001-018 | Ubiquitous | link-teasimulation / E-011 | UF-001-013,UF-001-017 | 2 | `src/site.json` の `teasimulation`。`src… | 通過 |
| REQ-001-019 | Ubiquitous | E-012 | UF-001-003,UF-001-008 | 1 | `src/layouts/Base.astro` の頭の部分 e2e:`to… | 通過 |
| REQ-001-020 | Ubiquitous | VH-001 / E-021 / own-art-only | UF-001-010 | 1 | `src/layouts/Base.astro` の og:*。画像は作品の… | 通過 |
| REQ-001-021 | Ubiquitous | VH-001 / VH-002(画面を持つ要求) | UF-001-001,UF-001-003 | 2 | `src/styles/global.css`(`min-width: 0`… | 通過 |
| REQ-001-022 | Ubiquitous | own-art-only / design-review の 1 回目(makyo-thumbnail.jpg の背景に爆発の絵があると確かめた) | UF-001-001,UF-001-006,UF-001-010 | 3 | `scripts/allowed-images.txt` に入れた画像だけを… | 通過 |
| REQ-001-023 | Ubiquitous | VH-002 / works-facts-fixed / round1-made-without-works | UF-001-002,UF-001-003,UF-001-012,UF-001-016 | 3 | 作品のデータの各欄の `source`。`src/content.confi… | 通過 |
| REQ-001-024 | Event-driven | VH-001 / VH-002 / E-006 / UF-001-003・UF-001-007(vf-userflows の突き合わせで足した) | UF-001-003,UF-001-005,UF-001-007 | 1 | `src/components/Tail.astro`(主語つきの SNS … | 通過 |
| REQ-001-025 | Ubiquitous | VH-002 / E-005 / E-009 / ux/evaluation.md の指摘 3・4(vf-ux の評価で足した) | UF-001-002 | 2 | `GetLinks.astro`(1 行に 1 つ)と `global.cs… | 通過 |
| REQ-001-030 | Unwanted | VH-003 / E-022 | UF-001-008 | 1 | `src/pages/404.astro`(/ と /#works へのリン… | 通過 |
| REQ-001-031 | Unwanted | VH-002 / VH-003 / E-004 / E-007 | UF-001-016 | 3 | `scripts/checks/links.mjs` ci:`checks.… | 通過 |
| REQ-001-032 | Unwanted | VH-002 / E-010 | UF-001-009 | 2 | `src/pages/[...path].astro` の iframe の… | 通過 |
| REQ-001-033 | Unwanted | VH-002(時報の文 E-018 を design-review の 1 回目で外したため、時報の文の代わりの文の条項を消した) | UF-001-003 | 1 | JavaScript を出力しない(Astro の既定。島を使わない) ci… | 通過 |
| REQ-001-034 | Unwanted | VH-001 | UF-001-001 | 1 | `Base.astro` の Google Fonts の読み込み(`dis… | 通過 |
| REQ-001-035 | Unwanted | VH-001 / E-006(SNS は未定。AI の暫定の判断で載せるものを決め、利用者が設定で替える) | UF-001-001,UF-001-017 | 2 | `src/components/SnsSentence.astro` ci:… | 通過 |
| REQ-001-036 | Unwanted | VH-002 / E-005 | UF-001-016 | 2 | `src/content.config.ts` の `getLink.hre… | 通過 |

## 穴

なし。全要求が UF・シナリオ・実装・実行結果まで繋がっている。

## 中核フローの要求

中核 19 件中 **19 件が通過**。

## 矛盾点検の条件の確認(生成の後に追記)

`generate-trace.py` の出力に、GATE-trace の最後の項目の結果を足した。`requirements.md` の「矛盾点検の記録」の 5 つの判断が、配信する出力(実行結果 20261216-160840)で成り立つかを確かめた。

| 組 | 確かめたこと | 結果 |
|---|---|---|
| REQ-001-006 × REQ-001-021 | 縦長の実画面(ついよみ・minipomo・sstimer)を含む 10 件の作品のページで、390×844 の最初の画面に題・1 文・入手先・実物の上端が入る(E2E の 20 件) | 成り立つ |
| REQ-001-008 × REQ-001-011 | 禁じた CSS の検査は、サイトの CSS だけを見る。YouTube の埋め込みの中は対象外である | 成り立つ |
| REQ-001-015 × 非スコープ | /others/ を開くと 404 のページが返り、トップへ戻れる(E2E) | 成り立つ |
| REQ-001-001 × REQ-001-022 | 絵の列にビーバーの絵があり、画像の許可の一覧の検査が通る。爆発の絵を参照するページはない | 成り立つ |
| REQ-001-005 × 未定の SNS | X と YouTube の URL を空にした試験で、句が消えるか GitHub の句に替わる(単体の試験 2 件) | 成り立つ |

GATE-trace は合格である。穴は 0 件である。中核フローの 19 件の要求はすべて通過した。穴を消すために、受入の段で userflows.md の UF-001-003 の関連要求に REQ-001-033 を足した。REQ-001-033 は、JavaScript を止めた端末でも同じ経路をたどれることを求める要求である。シナリオは UF-001-003 に付いていた。

この段で確かめていない部分は、`acceptance/results/20261216-160840/results.json` の `note` にある 2 件である。期限は ship の段とする。
