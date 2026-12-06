// サーバーを立てずに、ビルド結果のファイルを page.route で返して撮影する
import { chromium } from "playwright";
import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";

const [out, aRoot, bRoot, mockRoot] = process.argv.slice(2);
const roots = { "a.test": aRoot, "b.test": bRoot, "m.test": mockRoot };
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".png": "image/png",
  ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".woff": "font/woff" };

const jobs = [
  ["a-top", "http://a.test/"], ["a-works", "http://a.test/works/"], ["a-work", "http://a.test/works/hatodokei/"],
  ["b-top", "http://b.test/"], ["b-works", "http://b.test/works/"], ["b-work", "http://b.test/works/hatodokei/"],
  ["b-top-teal", "http://b.test/?accent=teal"], ["b-top-dark", "http://b.test/?theme=dark"],
  ["b-works-teal", "http://b.test/works/?accent=teal"], ["b-works-dark", "http://b.test/works/?theme=dark"],
];

const browser = await chromium.launch();
for (const [name, url] of jobs) {
  for (const [w, h, tag] of [[1440, 900, "pc"], [390, 844, "sp"]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    await page.route("**/*", async (route) => {
      const u = new URL(route.request().url());
      const root = roots[u.hostname];
      if (!root) return route.continue();
      let p = decodeURIComponent(u.pathname);
      if (p.endsWith("/")) p += "index.html";
      try {
        const body = await readFile(join(root, p));
        await route.fulfill({ body, contentType: types[extname(p)] || "application/octet-stream" });
      } catch {
        await route.fulfill({ status: 404, body: "" });
      }
    });
    await page.goto(url, { waitUntil: "load" });
    await page.waitForTimeout(1200);
    await page.screenshot({ path: `${out}/${name}-${tag}.png`, fullPage: true });
    await page.close();
  }
}
await browser.close();
