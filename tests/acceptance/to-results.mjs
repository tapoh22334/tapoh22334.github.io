// 受入の段の結果を、vf-acceptance の results.json の形式に変換する。
// 使い方:node tests/acceptance/to-results.mjs <結果のディレクトリ>
// 入力:<dir>/evidence/e2e.json(Playwright の json)・unit.tap(node --test の TAP)・check.log(check-all.mjs の出力)
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const dir = process.argv[2];
const ev = join(dir, "evidence");
const map = JSON.parse(readFileSync("tests/acceptance/map.json", "utf8"));

// 検査の結果を { 種類: [{ title, ok }] } に集める
const results = { e2e: [], unit: [], check: [] };
const walk = (s) => {
  for (const sp of s.specs ?? []) for (const t of sp.tests) results.e2e.push({ title: sp.title, ok: t.status === "expected" });
  for (const c of s.suites ?? []) walk(c);
};
try { for (const s of JSON.parse(readFileSync(join(ev, "e2e.json"), "utf8")).suites) walk(s); } catch {}
try {
  for (const l of readFileSync(join(ev, "unit.tap"), "utf8").split("\n")) {
    const m = l.match(/^(not ok|ok) \d+ - (.*)$/);
    if (m) results.unit.push({ title: m[2], ok: m[1] === "ok" });
  }
} catch {}
try {
  for (const l of readFileSync(join(ev, "check.log"), "utf8").split("\n")) {
    const m = l.match(/^([✓✗]) (.*)$/);
    if (m) results.check.push({ title: m[2], ok: m[1] === "✓" });
  }
} catch {}

// シナリオの名前とタグを feature から読む
const accDir = process.env.VF_ACCEPTANCE_DIR ?? "value/001-astro-site/acceptance";
const scenarios = [];
for (const f of readdirSync(accDir).filter((f) => f.endsWith(".feature")).sort()) {
  let tags = [];
  for (const l of readFileSync(join(accDir, f), "utf8").split("\n")) {
    const t = l.trim();
    if (t.startsWith("@")) tags = t.split(/\s+/);
    const m = t.match(/^シナリオ:\s*(.*)$/);
    if (m) {
      const name = m[1];
      const evidence = (map[name] ?? []).map((e) => {
        const [kind, ...rest] = e.split(":");
        const key = rest.join(":");
        const hits = results[kind].filter((r) => r.title.includes(key));
        return { evidence: e, matched: hits.length, ok: hits.length > 0 && hits.every((h) => h.ok) };
      });
      const pass = evidence.length > 0 && evidence.every((e) => e.ok);
      scenarios.push({
        name, file: f, status: pass ? "pass" : "fail",
        requirements: tags.filter((x) => x.startsWith("@REQ-")).map((x) => x.slice(1)),
        userflow: tags.find((x) => x.startsWith("@UF-"))?.slice(1),
        priority: tags.find((x) => ["@core", "@important", "@peripheral"].includes(x))?.slice(1),
        evidence,
        ...(map._note?.[name] ? { note: map._note[name] } : {}),
      });
      tags = [];
    }
  }
}
const out = {
  run: new Date().toISOString(), runner: "tests/acceptance/run.sh(npm run build・check-all・node --test・playwright)",
  counts: Object.fromEntries(Object.entries(results).map(([k, v]) => [k, { total: v.length, pass: v.filter((x) => x.ok).length }])),
  scenarios,
};
writeFileSync(join(dir, "results.json"), JSON.stringify(out, null, 2) + "\n");
console.log(`シナリオ ${scenarios.length} 件、通過 ${scenarios.filter((s) => s.status === "pass").length} 件。検査:`, JSON.stringify(out.counts));
