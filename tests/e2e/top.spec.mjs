// acceptance/01-top.feature
import { test, expect } from "@playwright/test";
import { expectInFirstScreen, box, layoutMetrics, WIDTHS, WORK_PAGES, SUMMARY_PAGES } from "./helpers.mjs";

const ORDER = ["鳩時計時報", "マキョウ", "sstimer", "ミニポモ", "ゾンビvsずんだもん", "ずんだもん大戦争", "競馬の勝率予測", "手書き風に描く AI", "vvcore", "ついよみ"];
const HREFS = ["/works/hatodokei/", "/online-game/", "/works/sstimer/", "/works/minipomo/", "/game/zombie-vs-zundamon/", "/game/zundamon-battle/", "/uma/", "/jbdrawer/", "/oss/", "/works/tuiyomi/"];
const INTRO = "tapoh は、身近な道具や遊びに、ひとつ仕掛けを入れたものを作っています。";

test("390×844 で、絵の列・自己紹介・SNS の文が最初の画面に入る", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const imgs = page.locator(".stage img");
  await expect(imgs).toHaveCount(4);
  const bottoms = [];
  for (let i = 0; i < 4; i++) {
    await expectInFirstScreen(page, imgs.nth(i));
    const b = await box(imgs.nth(i));
    bottoms.push(b.y + b.height);
  }
  expect(Math.max(...bottoms) - Math.min(...bottoms)).toBeLessThanOrEqual(3);
  await expectInFirstScreen(page, page.locator(".intro p", { hasText: INTRO }));
  await expectInFirstScreen(page, page.locator(".intro a", { hasText: /^X$/ }));
  await expectInFirstScreen(page, page.locator(".intro a", { hasText: /^YouTube$/ }));
});

test("1440×900 で、絵の列と自己紹介が最初の画面に入る", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  for (let i = 0; i < 4; i++) await expectInFirstScreen(page, page.locator(".stage img").nth(i));
  await expectInFirstScreen(page, page.locator(".intro p", { hasText: INTRO }));
});

test("SNS のリンクは文の中の文字のリンクで、ボタンの形をしていない", async ({ page }) => {
  await page.goto("/");
  for (const [name, href] of [["X", "https://twitter.com/tapoh22334"], ["YouTube", "https://www.youtube.com/@tapoh"]]) {
    const a = page.locator(".intro a", { hasText: new RegExp(`^${name}$`) });
    await expect(a).toHaveAttribute("href", href);
    const s = await a.evaluate((el) => { const c = getComputedStyle(el); return [c.backgroundColor, c.boxShadow, c.borderRadius, c.textDecorationLine]; });
    expect(s).toEqual(["rgba(0, 0, 0, 0)", "none", "0px", "underline"]);
  }
  await expect(page.locator("body")).not.toContainText(/フォローして|登録して/);
});

test("一覧で 10 件の作品を、題・1 行・種類の印つきで見渡せる", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const rows = page.locator("#works .list li");
  await expect(rows).toHaveCount(10);
  expect(await page.locator("#works .name a").allTextContents()).toEqual(ORDER);
  for (const k of await page.locator("#works .kind").allTextContents()) expect(["アプリ", "ゲーム", "動画", "研究", "ライブラリ"]).toContain(k);
  for (const one of await page.locator("#works .one").allTextContents()) expect(one.length).toBeGreaterThan(5);
  const first = await box(page.locator("#works .name a").first());
  expect(first.y).toBeLessThan(900);
});

test("390×844 で、一覧の先頭がスクロール 1 画面分以内にある", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  expect((await box(page.locator("#works .name a").first())).y).toBeLessThan(1688);
});

test("一覧の題と絵の列から、作品のページへ移れる", async ({ page }) => {
  await page.goto("/");
  expect(await page.locator("#works .name a").evaluateAll((as) => as.map((a) => a.getAttribute("href")))).toEqual(HREFS);
  expect(await page.locator(".stage a").evaluateAll((as) => as.map((a) => a.getAttribute("href"))))
    .toEqual(["/works/hatodokei/", "/online-game/", "/works/sstimer/", "/works/tuiyomi/"]);
  await page.locator("#works .name a", { hasText: "sstimer" }).click();
  await expect(page).toHaveURL(/\/works\/sstimer\/$/);
  await expect(page.locator("h1")).toHaveText("sstimer");
});

for (const w of WIDTHS) {
  test(`幅 ${w} で、トップが横にはみ出さず、文字が 12px 以上である`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: 900 });
    await page.goto("/");
    const m = await layoutMetrics(page);
    expect(m.scrollWidth).toBe(w);
    expect(m.minFont).toBeGreaterThanOrEqual(12);
  });
}

test("ついよみの行にだけ「現在は利用できない」がある", async ({ page }) => {
  await page.goto("/");
  const rows = page.locator("#works .name");
  for (let i = 0; i < 10; i++) {
    const t = await rows.nth(i).textContent();
    if (t.startsWith("ついよみ")) expect(t).toContain("現在は利用できない");
    else expect(t).not.toContain("現在は利用できない");
  }
});

test("全ページの頭にサイト名、足元に Tea / Simulation へのリンクがある", async ({ page }) => {
  for (const p of ["/", ...WORK_PAGES, ...SUMMARY_PAGES]) {
    await page.goto(p);
    await expect(page.locator("header a", { hasText: /^tapoh$/ })).toHaveAttribute("href", "/");
    await expect(page.locator("footer a", { hasText: "Tea / Simulation" })).toHaveAttribute("href", "https://www.youtube.com/@teasimulation");
  }
});
