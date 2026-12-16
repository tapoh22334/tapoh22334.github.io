// 作品のデータの型。作品は src/content/works/<slug>.yaml に 1 件 1 ファイルで書く。
// 文を持つ欄には、どれも出典(_design/works/<作品>.md の節の見出し)を付ける(REQ-001-023、harness.md の DEF-003)。
// 出典の欠け・存在しない節・空の入手先の URL は、ビルドを失敗させる(REQ-001-036)。
import fs from "node:fs";
import path from "node:path";
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const WORKS_DOCS = path.resolve(process.env.WORKS_DOCS ?? "_design/works");
const headingsCache = new Map<string, Set<string>>();

function headingsOf(file: string): Set<string> | undefined {
  if (!headingsCache.has(file)) {
    const p = path.join(WORKS_DOCS, file);
    if (!fs.existsSync(p)) return undefined;
    const hs = new Set(
      fs.readFileSync(p, "utf-8").split("\n")
        .filter((l) => /^#{1,6}\s/.test(l))
        .map((l) => l.replace(/^#{1,6}\s+/, "").trim()),
    );
    headingsCache.set(file, hs);
  }
  return headingsCache.get(file);
}

/** 出典:「<作品>.md#<節の見出し>」。ファイルと見出しが _design/works/ に実在すること */
const source = z.string({ error: "出典(source)の欄が要る" }).refine((s) => {
  const m = /^([\w-]+\.md)#(.+)$/.exec(s);
  if (!m) return false;
  return headingsOf(m[1])?.has(m[2]) ?? false;
}, { error: (iss) => `出典が _design/works/ にない: ${String(iss.input)}(書式は <作品>.md#<節の見出し>)` });

const sourced = z.object({ text: z.string().min(1), source }).strict();

const image = z.object({
  src: z.string().startsWith("/"),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  alt: z.string().min(1),
});

// 入手先のリンク。文は「<行き先> で <入手|遊ぶ|見る>」か「<行き先> を見る」(ux/ia.md のラベルの規則)
const getLink = z.object({
  label: z.string().regex(/^.+ ?(で(入手|遊ぶ|見る)|を見る)$/, "入手先の文の形が ia.md の規則に合わない"),
  href: z.url({ error: "入手先の URL(href)が空か、URL でない" }).refine((u) => u.startsWith("https://"), "入手先の URL(href)は https:// で始める"),
  env: z.string().optional(),
  source,
});

const media = z.discriminatedUnion("type", [
  z.object({ type: z.literal("image"), ...image.shape, caption: sourced }),
  z.object({ type: z.literal("youtube"), id: z.string().regex(/^[\w-]{11}$/), title: z.string().min(1) }),
  z.object({ type: z.literal("code"), code: z.string().min(1), caption: sourced }),
]);

const block = z.union([
  z.object({ h2: z.string().min(1) }).strict(),
  z.object({ h3: z.string().min(1) }).strict(),
  z.object({ p: z.string().min(1), source }).strict(),
  z.object({ ul: z.array(z.string().min(1)).min(1), source }).strict(),
  z.object({ ol: z.array(z.string().min(1)).min(1), source }).strict(),
  z.object({ figure: image, caption: z.string().optional(), source }).strict(),
]);

const works = defineCollection({
  loader: glob({ pattern: "*.{yaml,yml}", base: process.env.WORKS_DIR ?? "./src/content/works" }),
  schema: z.object({
    order: z.number().int(),
    path: z.string().regex(/^\/[a-z0-9/-]+\/$/),
    title: z.string().min(1),
    kind: z.enum(["アプリ", "ゲーム", "動画", "研究", "ライブラリ"]),
    one: sourced,
    lede: sourced,
    status: z.object({ value: z.enum(["available", "unavailable"]), source }).strict(),
    get: z.array(getLink),
    note: sourced.optional(),
    media,
    intro: z.array(sourced).optional(),
    features: z.object({ items: z.array(z.string().min(1)).min(1).max(3), source }).strict().optional(),
    sections: z.array(block).optional(),
    repo: z.object({ href: z.url().refine((u) => u.startsWith("https://")), source }).optional(),
    og: z.string().regex(/^\/og\/[\w-]+\.png$/),
  }).strict().superRefine((w, ctx) => {
    if (["/", "/works/", "/game/"].includes(w.path)) ctx.addIssue({ code: "custom", path: ["path"], message: "まとめのページとトップの経路は使えない" });
    if (w.kind !== "研究" && w.get.length === 0) {
      ctx.addIssue({ code: "custom", path: ["get"], message: "入手先(get)が 1 つもない" });
    }
  }),
});

export const collections = { works };
