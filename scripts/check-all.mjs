// npm run check:ビルドの出力に対して、harness.md の GATE-ci-links・urls・own-art・no-default-look と、JavaScript の不在(REQ-001-033)を見る。
// 作品のデータの検査(GATE-ci-build の後半)は、astro build の content collection の schema が受け持つ。
// 使い方:node scripts/check-all.mjs [dist]
import fs from "node:fs";
import { checkLinks } from "./checks/links.mjs";
import { checkUrls } from "./checks/urls.mjs";
import { checkImages } from "./checks/images.mjs";
import { checkCss } from "./checks/css.mjs";
import { checkNoJs } from "./checks/nojs.mjs";
import { report } from "./checks/lib.mjs";

const dist = process.argv[2] ?? "dist";
if (!fs.existsSync(dist)) {
  console.error(`${dist} がない。先に npm run build を実行する`);
  process.exit(2);
}
const results = [
  report("内部のリンク・画像・アンカー(check-links)", checkLinks(dist)),
  report("既存の URL と画像(check-urls)", checkUrls(dist)),
  report("画像の許可の一覧(check-images)", checkImages(dist)),
  report("禁じた CSS(check-css)", checkCss(dist)),
  report("JavaScript を出力しない(check-nojs)", checkNoJs(dist)),
];
process.exit(results.every(Boolean) ? 0 : 1);
