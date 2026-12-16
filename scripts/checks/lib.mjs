// 検査の script が共有する道具。ビルドの出力(dist/)のファイルを読み、HTML と CSS から参照を集める。
// 依存を増やさないため、HTML は正規表現で読む。Astro が出力する HTML は属性を二重引用符で囲む。
import fs from "node:fs";
import path from "node:path";

export const SITE_ORIGIN = "https://tapoh.net";

export function walk(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

export const rel = (dist, p) => "/" + path.relative(dist, p).split(path.sep).join("/");
export const htmlFiles = (dist) => walk(dist).filter((p) => p.endsWith(".html"));
export const cssFiles = (dist) => walk(dist).filter((p) => p.endsWith(".css"));

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'");

/** タグごとに属性を読む。[{ tag, attrs }] */
export function tags(html) {
  const out = [];
  // 注釈と <script>・<style> の中身はタグとして読まない。属性の値の中の「>」で切らない
  const body = html.replace(/<!--[\s\S]*?-->/g, "").replace(/<(script|style)\b([^>]*)>[\s\S]*?<\/\1>/gi, "<$1$2></$1>");
  const TAG = /<([a-zA-Z][\w-]*)((?:\s+[^\s"'>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'>]+))?)*)\s*\/?>/g;
  for (const m of body.matchAll(TAG)) {
    const attrs = {};
    for (const a of (m[2] ?? "").matchAll(/([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)) {
      attrs[a[1].toLowerCase()] = decode(a[2] ?? a[3] ?? a[4] ?? "");
    }
    out.push({ tag: m[1].toLowerCase(), attrs });
  }
  return out;
}

/** HTML の <style> の中身 */
export const inlineStyles = (html) => [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]);

/** CSS の url(...) */
export const cssUrls = (css) =>
  [...css.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)\s]*))\s*\)/g)].map((m) => m[1] ?? m[2] ?? m[3]).filter((u) => !u.startsWith("data:"));

/** サイトの中を指す URL なら、サイトの根からのパス(#以降を含む)を返す。外部なら null */
export function internalPath(url, fromFile, dist) {
  if (!url || url.startsWith("data:") || url.startsWith("mailto:") || url.startsWith("tel:") || url.startsWith("javascript:")) return null;
  if (url.startsWith(SITE_ORIGIN + "/") || url === SITE_ORIGIN) return url.slice(SITE_ORIGIN.length) || "/";
  if (/^[a-z][a-z0-9+.-]*:/i.test(url) || url.startsWith("//")) return null;
  if (url.startsWith("/")) return url;
  // 相対パスと「#」だけのアンカー
  const base = rel(dist, fromFile);
  const u = new URL(url, "https://x" + base);
  return u.pathname + u.hash;
}

/** サイトの根からのパスを、dist の中のファイルに解決する。見つからなければ null */
export function resolveFile(dist, p) {
  let clean = p.split("#")[0].split("?")[0];
  try { clean = decodeURIComponent(clean); } catch { return null; }
  const cands = clean.endsWith("/") ? [clean + "index.html"] : [clean, clean + "/index.html", clean + ".html"];
  for (const c of cands) {
    const f = path.join(dist, c);
    if (fs.existsSync(f) && fs.statSync(f).isFile()) return f;
  }
  return null;
}

export function report(name, problems) {
  if (problems.length === 0) {
    console.log(`✓ ${name}`);
    return true;
  }
  console.log(`✗ ${name}: ${problems.length} 件`);
  for (const p of problems) console.log(`  - ${p}`);
  return false;
}
