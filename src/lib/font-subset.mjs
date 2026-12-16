// Zen Kaku Gothic New を、サイトで使う文字だけを含む 1 つのファイル(太さごと)で読み込ませる Astro の統合。
// ビルドの後に dist/ の全ページの本文の文字を集め、Google Fonts の読み込みの URL に text= を付けて書き換える。
//
// 理由:Google Fonts の和文は、文字の範囲ごとに 100 個以上のファイルに分かれる。font-display: optional では、
// 100ms で届いたファイルの文字だけが Zen Kaku Gothic New になり、残りの文字は端末の書体のまま、そのページの間ずっと残る。
// トップから作品のページへ移ると、同じ行の中で書体が混ざった(value/001-astro-site/screen-review.md の指摘 S1)。
// 全ページで同じ 1 つの URL にすると、2 ページ目からはキャッシュから全文字が Zen Kaku Gothic New で揃い、
// 1 ページ目で間に合わないときは全文字が端末の書体で揃う。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const FONT_CSS = "https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New:wght@400;500;700&display=optional";

function htmlFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? htmlFiles(p) : e.name.endsWith(".html") ? [p] : [];
  });
}

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
function decode(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) =>
    e[0] === "#" ? String.fromCodePoint(e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : Number(e.slice(1))) : ENTITIES[e.toLowerCase()] ?? m);
}

/** ページの本文に出る文字(head・script・style・等幅の pre は除く) */
export function textOf(html) {
  return decode(html
    .replace(/<head[\s>][\s\S]*?<\/head>/i, " ")
    .replace(/<(script|style|pre)[\s>][\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " "));
}

/** 文字の集合から、読み込みの URL を作る。欧文の印字できる文字は、本文になくても常に含める */
export function subsetUrl(texts) {
  const chars = new Set();
  for (let c = 0x21; c <= 0x7e; c++) chars.add(String.fromCharCode(c));
  for (const t of texts) for (const ch of t) if (!/\s/.test(ch)) chars.add(ch);
  return `${FONT_CSS}&text=${encodeURIComponent([...chars].sort().join(""))}`;
}

export default function fontSubset() {
  return {
    name: "font-subset",
    hooks: {
      "astro:build:done": ({ dir }) => {
        const files = htmlFiles(fileURLToPath(dir));
        const url = subsetUrl(files.map((f) => textOf(fs.readFileSync(f, "utf-8"))));
        for (const f of files) {
          const html = fs.readFileSync(f, "utf-8");
          // 属性の中の & は &amp; で書かれる
          const before = `href="${FONT_CSS.replaceAll("&", "&amp;")}"`;
          if (html.includes(before)) fs.writeFileSync(f, html.split(before).join(`href="${url.replaceAll("&", "&amp;")}"`));
        }
      },
    },
  };
}
