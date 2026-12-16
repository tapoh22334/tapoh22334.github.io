// GATE-ci-own-art(DEF-002、REQ-001-022):ページと共有のカードの画像が、許可の一覧(scripts/allowed-images.txt)にあるか。
// ずんだもんの画像と Makyo の爆発の絵(makyo-thumbnail.jpg・makyo-5.png・makyo-7.png)は、名前が HTML と CSS に出るだけで失敗にする。
// 既存の URL のために出力に残す makyo-thumbnail.jpg は、どこからも参照されなければよい。
import fs from "node:fs";
import path from "node:path";
import { htmlFiles, cssFiles, tags, cssUrls, inlineStyles, internalPath, rel } from "./lib.mjs";

const LIST = path.join(path.dirname(new URL(import.meta.url).pathname), "..", "allowed-images.txt");
export const BANNED = ["makyo-thumbnail.jpg", "makyo-5.png", "makyo-7.png", "marble-1.jpg", "marble-2.jpg", "ytimg.com"];
const IMAGE_EXT = /\.(png|jpe?g|gif|webp|avif|svg|ico)$/i;

export function checkImages(dist, list = LIST) {
  const allowed = new Set(fs.readFileSync(list, "utf-8").split("\n").map((l) => l.replace(/#.*$/, "").trim()).filter(Boolean));
  const problems = [];
  const seen = (from, url, what) => {
    if (!url) return;
    const p = internalPath(url, from, dist);
    if (p === null) return problems.push(`${rel(dist, from)}: ${what} が外部の画像 ${url} を指す`);
    const clean = p.split("#")[0].split("?")[0];
    if (!allowed.has(clean)) problems.push(`${rel(dist, from)}: ${what} ${clean} は許可の一覧にない`);
  };

  for (const f of htmlFiles(dist)) {
    const html = fs.readFileSync(f, "utf-8");
    for (const b of BANNED) if (html.includes(b)) problems.push(`${rel(dist, f)}: 使ってはならない画像の名前 ${b} がある`);
    for (const t of tags(html)) {
      if ((t.tag === "img" || t.tag === "source") && t.attrs.src) seen(f, t.attrs.src, `<${t.tag} src>`);
      if (t.attrs.srcset) for (const part of t.attrs.srcset.split(",")) seen(f, part.trim().split(/\s+/)[0], `<${t.tag} srcset>`);
      if (t.tag === "meta" && /^(og:image|twitter:image)$/.test(t.attrs.property ?? t.attrs.name ?? "")) seen(f, t.attrs.content, t.attrs.property ?? t.attrs.name);
      if (t.tag === "link" && /icon/.test(t.attrs.rel ?? "")) seen(f, t.attrs.href, `<link rel=${t.attrs.rel}>`);
      // ほかの要素(a・video の poster・object・SVG の image など)も、画像の拡張子の URL なら照合する
      for (const a of ["href", "src", "poster", "data", "xlink:href"]) {
        const u = t.attrs[a];
        if (u && !["img", "source"].includes(t.tag) && !(t.tag === "link" && /icon/.test(t.attrs.rel ?? "")) && IMAGE_EXT.test(u.split(/[?#]/)[0])) seen(f, u, `<${t.tag} ${a}>`);
      }
      if (t.attrs.style) for (const u of cssUrls(t.attrs.style)) seen(f, u, "style 属性の url()");
    }
    for (const css of inlineStyles(html)) for (const u of cssUrls(css)) seen(f, u, "CSS の url()");
  }
  for (const f of cssFiles(dist)) {
    const css = fs.readFileSync(f, "utf-8");
    for (const b of BANNED) if (css.includes(b)) problems.push(`${rel(dist, f)}: 使ってはならない画像の名前 ${b} がある`);
    for (const u of cssUrls(css)) seen(f, u, "CSS の url()");
  }
  return problems;
}
