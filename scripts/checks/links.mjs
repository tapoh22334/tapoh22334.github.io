// GATE-ci-links(DEF-008、REQ-001-031):出力の HTML と CSS が指す、サイトの中のページ・画像・アンカーが出力にあるか。
// 外部のリンクは見ない(makyo.tapoh.net が落ちるたびに公開が止まるため。ux/states.md)。
import fs from "node:fs";
import path from "node:path";
import { htmlFiles, cssFiles, tags, cssUrls, inlineStyles, internalPath, resolveFile, rel } from "./lib.mjs";

const URL_ATTRS = ["href", "src", "poster", "data"];

export function checkLinks(dist) {
  const problems = [];
  const idsCache = new Map();
  const idsOf = (file) => {
    if (!idsCache.has(file)) {
      const ids = new Set();
      for (const t of tags(fs.readFileSync(file, "utf-8"))) {
        if (t.attrs.id) ids.add(t.attrs.id);
        if (t.tag === "a" && t.attrs.name) ids.add(t.attrs.name);
      }
      idsCache.set(file, ids);
    }
    return idsCache.get(file);
  };
  const check = (from, url) => {
    const p = internalPath(url, from, dist);
    if (p === null) return;
    const [, hash] = p.split("#");
    const target = resolveFile(dist, p);
    if (!target) return problems.push(`${rel(dist, from)} → ${p}(出力にない)`);
    let h = hash;
    try { h = hash && decodeURIComponent(hash); } catch { /* 壊れた % はそのまま照合する */ }
    if (hash && target.endsWith(".html") && !idsOf(target).has(h)) {
      problems.push(`${rel(dist, from)} → ${p}(アンカー #${hash} が ${rel(dist, target)} にない)`);
    }
  };

  for (const f of htmlFiles(dist)) {
    const html = fs.readFileSync(f, "utf-8");
    for (const t of tags(html)) {
      for (const a of URL_ATTRS) if (t.attrs[a] !== undefined) check(f, t.attrs[a]);
      if (t.attrs.srcset) for (const part of t.attrs.srcset.split(",")) check(f, part.trim().split(/\s+/)[0]);
      if (t.tag === "meta" && /^(og:image|og:url|twitter:image)$/.test(t.attrs.property ?? t.attrs.name ?? "")) check(f, t.attrs.content);
    }
    for (const css of inlineStyles(html)) for (const u of cssUrls(css)) check(f, u);
  }
  for (const f of cssFiles(dist)) for (const u of cssUrls(fs.readFileSync(f, "utf-8"))) check(f, u);
  return problems;
}
