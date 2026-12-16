// 検査の試験の道具。dist/ の写しを壊して検査を走らせ、検査が失敗することを確かめる(harness.md のテスト戦略の結合)。
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

export const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..", "..");
export const DIST = path.join(ROOT, "dist");
export const TMP = path.join(ROOT, "tests", ".tmp");

export function copyDist(name) {
  if (!fs.existsSync(DIST)) throw new Error("dist/ がない。先に npm run build を実行する");
  const dst = path.join(TMP, name);
  fs.rmSync(dst, { recursive: true, force: true });
  fs.cpSync(DIST, dst, { recursive: true });
  return dst;
}

export function edit(file, fn) {
  const before = fs.readFileSync(file, "utf-8");
  const after = fn(before);
  if (after === before) throw new Error(`${file} を書き換えられなかった(置き換える文が見つからない)`);
  fs.writeFileSync(file, after);
}

/** 作品のデータかサイトの設定を差し替えて astro build を走らせる。{ code, out, dist } */
export function buildWith(name, { works, site } = {}) {
  const dir = path.join(TMP, name);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.rmSync(dir + "-cache", { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const env = { ...process.env, OUT_DIR: path.join(dir, "dist") };
  if (works) {
    const wd = path.join(dir, "works");
    fs.cpSync(path.join(ROOT, "src", "content", "works"), wd, { recursive: true });
    works(wd);
    env.WORKS_DIR = wd;
  }
  if (site) {
    const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, "src", "site.json"), "utf-8"));
    site(cfg);
    env.SITE_CONFIG = path.join(dir, "site.json");
    fs.writeFileSync(env.SITE_CONFIG, JSON.stringify(cfg));
  }
  const r = spawnSync(process.execPath, [path.join(ROOT, "node_modules", "astro", "bin", "astro.mjs"), "build"], {
    cwd: ROOT, env, encoding: "utf-8",
  });
  return { code: r.status, out: (r.stdout ?? "") + (r.stderr ?? ""), dist: env.OUT_DIR };
}

export const readAllHtml = (dist) => {
  const out = {};
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (p.endsWith(".html")) out["/" + path.relative(dist, p)] = fs.readFileSync(p, "utf-8");
    }
  };
  walk(dist);
  return out;
};
