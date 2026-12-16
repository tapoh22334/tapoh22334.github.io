import { chromium } from "playwright";
import { readFileSync } from "node:fs";
const img = (f) => "data:image/png;base64," + readFileSync(`shots/${f}`).toString("base64");
const pair = (title, l, r, lt, rt, w) => `<!doctype html><meta charset=utf-8><body style="margin:0;font-family:sans-serif;background:#e5e7eb">
<h1 style="font-size:22px;margin:16px 24px">${title}</h1><div style="display:flex;gap:24px;padding:0 24px 24px;align-items:flex-start">
<figure style="margin:0"><figcaption style="font-size:18px;margin:0 0 8px;font-weight:700">${lt}</figcaption><img src="${img(l)}" style="width:${w}px;border:1px solid #9ca3af"></figure>
<figure style="margin:0"><figcaption style="font-size:18px;margin:0 0 8px;font-weight:700">${rt}</figcaption><img src="${img(r)}" style="width:${w}px;border:1px solid #9ca3af"></figure></div>`;
const b = await chromium.launch();
for (const [name, html, width] of [
  ["compare-pc", pair("トップページ(PC 幅 1440px)", "a-top-pc.png", "b-top-pc.png", "A 案:Jekyll + minimal-mistakes", "B 案:Astro", 720), 1520],
  ["compare-sp", pair("トップページ(スマートフォン 幅 390px)", "a-top-sp.png", "b-top-sp.png", "A 案:Jekyll + minimal-mistakes", "B 案:Astro", 390), 880],
  ["compare-color", pair("B 案の色違い", "b-top-teal-pc.png", "b-top-dark-pc.png", "差し色を青緑にした場合", "ダークモード(OS の設定に従う)", 720), 1520],
]) {
  const p = await b.newPage({ viewport: { width, height: 800 } });
  await p.setContent(html); await p.waitForTimeout(200);
  await p.screenshot({ path: `shots/${name}.png`, fullPage: true }); await p.close();
}
await b.close();
