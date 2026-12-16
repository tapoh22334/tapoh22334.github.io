// GATE-ci-urls(DEF-007、REQ-001-015):requirements.md の「置く」とした URL と、origin/master の
// assets/images/・assets/icon/ の全ファイル(simplechat-arch.svg を除く)が、出力の同じパスに同じバイト列であるか。
// 一覧の正本は scripts/legacy-paths.txt(1 行 1 件。「<パス> [sha256]」。「!<パス>」は出力にあってはならないもの)。
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { resolveFile } from "./lib.mjs";

const LIST = path.join(path.dirname(new URL(import.meta.url).pathname), "..", "legacy-paths.txt");

export function checkUrls(dist, list = LIST) {
  const problems = [];
  for (const raw of fs.readFileSync(list, "utf-8").split("\n")) {
    const line = raw.replace(/#.*$/, "").trim();
    if (!line) continue;
    if (line.startsWith("!")) {
      const p = line.slice(1);
      if (fs.existsSync(path.join(dist, p))) problems.push(`${p}(出力にあってはならない)`);
      continue;
    }
    const [p, sha] = line.split(/\s+/);
    const f = resolveFile(dist, p);
    if (!f) { problems.push(`${p}(既存の URL が出力にない)`); continue; }
    if (sha) {
      const got = crypto.createHash("sha256").update(fs.readFileSync(f)).digest("hex");
      if (got !== sha) problems.push(`${p}(origin/master と中身が違う)`);
    }
  }
  return problems;
}
