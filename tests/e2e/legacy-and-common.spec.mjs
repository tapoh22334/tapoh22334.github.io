// acceptance/03-legacy-urls.feature・04-own-art-and-facts.feature・05-common-and-updates.feature のうち、画面で測るもの
import { test, expect } from "@playwright/test";
import { expectInFirstScreen, layoutMetrics, WORK_PAGES, SUMMARY_PAGES } from "./helpers.mjs";

test("/works/ から、目的のアプリの入手先か作品のページへ進める", async ({ page }) => {
  await page.goto("/works/");
  const names = page.locator(".summary .name a");
  expect(await names.allTextContents()).toEqual(["鳩時計時報", "sstimer", "ミニポモ", "ついよみ"]);
  expect(await names.evaluateAll((as) => as.map((a) => a.getAttribute("href"))))
    .toEqual(["/works/hatodokei/", "/works/sstimer/", "/works/minipomo/", "/works/tuiyomi/"]);
  const hato = page.locator(".summary section").first();
  expect(await hato.locator(".get a").allTextContents()).toEqual(["Microsoft Store で入手", "BOOTH で入手"]);
  await expect(page.locator(".tail p").first()).toHaveText(/^作者の tapoh は、新しい作品ができると X で知らせ、動画は YouTube に載せています。$/);
});

test("存在しない URL を開くと、トップへ戻れる 404 のページが返る", async ({ page }) => {
  for (const p of ["/others/", "/sample-post/", "/categories/"]) {
    const r = await page.goto(p);
    expect(r.status(), p).toBe(404);
    await expect(page.locator("h1")).toHaveText("ページが見つかりません");
    await expect(page.locator('a[href="/"]').first()).toBeVisible();
    await expect(page.locator('a[href="/#works"]')).toBeVisible();
  }
});

test("プライバシーポリシーが同じ URL にあり、検索から外れている", async ({ page, request }) => {
  await page.goto("/privacy/b2449b597dadec57/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow, noarchive");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).not.toContain("privacy");
  for (const p of ["/", ...WORK_PAGES, ...SUMMARY_PAGES, "/404.html"]) {
    await page.goto(p);
    expect(await page.content(), p).not.toContain("/privacy/");
  }
});

test("共有のカードに、題・説明・作者の絵が出る", async ({ page }) => {
  const want = { "/works/hatodokei/": "/og/hato.png", "/online-game/": "/og/beaver.png", "/uma/": "/og/site.png", "/oss/": "/og/site.png", "/game/zundamon-battle/": "/og/site.png" };
  for (const p of ["/", ...WORK_PAGES]) {
    await page.goto(p);
    const og = async (k) => page.locator(`meta[property="og:${k}"]`).getAttribute("content");
    expect(await og("title"), p).toBeTruthy();
    expect(await og("image"), p).toMatch(/^https:\/\/tapoh\.net\/og\/[\w-]+\.png$/);
    if (p !== "/") {
      expect(await og("title")).toBe(`${await page.locator("h1").textContent()} — tapoh`);
      expect(await og("description")).toBe(await page.locator(".lede").textContent());
    }
    if (want[p]) expect(await og("image")).toBe(`https://tapoh.net${want[p]}`);
  }
});

test("Twitter は単独で出ず、出るときは「X(旧 Twitter)」の形である", async ({ page }) => {
  for (const p of ["/", ...WORK_PAGES, ...SUMMARY_PAGES]) {
    await page.goto(p);
    const text = await page.locator("body").innerText();
    expect(text.replaceAll("X(旧 Twitter)", ""), p).not.toContain("Twitter");
  }
});

test.describe("JavaScript を止める", () => {
  test.use({ javaScriptEnabled: false });
  test("JavaScript を止めても、全ページの内容とリンクが同じに表示される", async ({ page, browser }) => {
    const on = await browser.newContext();
    const onPage = await on.newPage();
    for (const p of ["/", ...WORK_PAGES, ...SUMMARY_PAGES, "/404.html"]) {
      const read = async (pg) => {
        await pg.goto(p);
        return { hrefs: await pg.locator("a").evaluateAll((as) => as.map((a) => a.getAttribute("href"))), text: await pg.locator("body").innerText() };
      };
      expect(await read(page), p).toEqual(await read(onPage));
    }
    await on.close();
  });
});

test.describe("ウェブフォントを遮る", () => {
  test.beforeEach(async ({ page }) => { await page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort()); });
  for (const w of [390, 1440]) {
    test(`幅 ${w} で、はみ出さず、入手先が最初の画面に入る`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: w === 390 ? 844 : 900 });
      for (const p of ["/", "/works/hatodokei/"]) {
        await page.goto(p);
        expect((await layoutMetrics(page)).scrollWidth, p).toBe(w);
      }
      const gets = page.locator(".get a");
      for (let i = 0; i < (await gets.count()); i++) await expectInFirstScreen(page, gets.nth(i));
    });
  }
});
