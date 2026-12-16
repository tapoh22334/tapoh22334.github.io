// REQ-001-033:JavaScript を出力しない。.js のファイル・<script>(JSON-LD を除く)・on* の属性・javascript: の URL があれば失敗にする。
import fs from "node:fs";
import { walk, htmlFiles, tags, rel } from "./lib.mjs";

export function checkNoJs(dist) {
  const problems = [];
  for (const f of walk(dist)) if (/\.(m?js)$/.test(f)) problems.push(`${rel(dist, f)}(JavaScript のファイル)`);
  for (const f of htmlFiles(dist)) {
    for (const t of tags(fs.readFileSync(f, "utf-8"))) {
      if (t.tag === "script" && t.attrs.type !== "application/ld+json") problems.push(`${rel(dist, f)}: <script>`);
      for (const [k, v] of Object.entries(t.attrs)) {
        if (/^on[a-z]+$/.test(k)) problems.push(`${rel(dist, f)}: <${t.tag} ${k}>`);
        if (/^\s*javascript:/i.test(v)) problems.push(`${rel(dist, f)}: <${t.tag} ${k}="javascript:…">`);
      }
    }
  }
  return problems;
}
