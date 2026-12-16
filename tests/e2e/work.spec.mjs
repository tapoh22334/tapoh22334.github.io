// acceptance/02-work-pages.feature
import { test, expect } from "@playwright/test";
import { expectInFirstScreen, box, layoutMetrics, WIDTHS, WORK_PAGES, SUMMARY_PAGES } from "./helpers.mjs";

const realThing = (page) => page.locator(".shot img, .shot pre, .video iframe").first();

for (const [w, h] of [[1440, 900], [390, 844]]) {
  for (const p of WORK_PAGES) {
    test(`${w}×${h} の ${p} で、題・1 文・入手先・実物が最初の画面に入る`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await page.goto(p);
      await expectInFirstScreen(page, page.locator("h1"));
      await expectInFirstScreen(page, page.locator(".lede"));
      const gets = page.locator(".get a");
      for (let i = 0; i < (await gets.count()); i++) await expectInFirstScreen(page, gets.nth(i));
      await expectInFirstScreen(page, realThing(page), { topOnly: true });
    });
  }
}

// 入手先のない研究の作品は、題・1 文・実物だけを置く(REQ-001-006、deviations.md の D-3)
test("入手先がないのは、研究の作品で入手先が記録にない /jbdrawer/ だけである", async ({ page }) => {
  for (const p of WORK_PAGES) {
    await page.goto(p);
    const n = await page.locator(".get a").count();
    if (p === "/jbdrawer/") expect(n, p).toBe(0);
    else expect(n, p).toBeGreaterThan(0);
  }
});

test("マキョウのページで、遊ぶ先と条件を知って遊びに行く", async ({ page }) => {
  await page.goto("/online-game/");
  const li = page.locator(".get li").first();
  await expect(li.locator("a")).toHaveText("ブラウザで遊ぶ");
  await expect(li.locator("a")).toHaveAttribute("href", "https://makyo.tapoh.net");
  for (const t of ["登録不要", "無料", "2〜4 人"]) await expect(li.locator(".env")).toContainText(t);
  await expect(page.locator("h2", { hasText: "遊び方" }).locator("xpath=following-sibling::ol[1]/li")).toHaveCount(4);
  expect(await page.content()).not.toContain("makyo.iwasete.tokyo");
});

test("390×844 の鳩時計時報のページで、OS に合う入手先を 1 つ選べる", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/works/hatodokei/");
  const lis = page.locator(".get li");
  await expect(lis).toHaveCount(2);
  await expect(lis.nth(0).locator("a")).toHaveText("Microsoft Store で入手");
  await expect(lis.nth(0).locator(".env")).toHaveText("Windows・無料");
  await expect(lis.nth(1).locator("a")).toHaveText("BOOTH で入手");
  await expect(lis.nth(1).locator(".env")).toHaveText("Windows・Mac(Apple シリコン)・無料");
  const note = page.locator(".note");
  await expect(note).toContainText("300 円");
  await expect(note).toContainText("応援できる版");
  await expect(note).not.toContainText("カンパ");
  for (let i = 0; i < 2; i++) expect((await box(lis.nth(i).locator("a"))).height).toBeGreaterThanOrEqual(44);
});

test("入手先のリンクは、全作品で同じ部品から出力される", async ({ page }) => {
  for (const p of [...WORK_PAGES, ...SUMMARY_PAGES]) {
    await page.goto(p);
    const labels = await page.locator("a.go").evaluateAll((as) => as.filter((a) => a.closest("ul.get")).map((a) => a.textContent));
    for (const l of labels) expect(l, p).toMatch(/^.+ ?(で(入手|遊ぶ|見る)|を見る)$/);
    // 入手先の形のリンクは、どれも ul.get の中にある
    const outside = await page.locator("a").evaluateAll((as) => as.filter((a) => /で(入手|遊ぶ)$/.test(a.textContent) && !a.closest("ul.get")).length);
    expect(outside, p).toBe(0);
  }
});

test("リンクとボタンに、塗り・影・角の丸みが付いていない", async ({ page }) => {
  for (const p of ["/", ...WORK_PAGES, ...SUMMARY_PAGES, "/404.html"]) {
    await page.goto(p);
    const bad = await page.locator("a, button").evaluateAll((els) => els.map((el) => {
      const c = getComputedStyle(el);
      return { t: el.textContent, bg: c.backgroundColor, sh: c.boxShadow, r: c.borderRadius };
    }).filter((s) => s.bg !== "rgba(0, 0, 0, 0)" || s.sh !== "none" || s.r !== "0px"));
    expect(bad, p).toEqual([]);
  }
});

test("作品のページの末尾から、SNS と作品の一覧に進める", async ({ page }) => {
  for (const p of WORK_PAGES) {
    await page.goto(p);
    const tail = page.locator(".tail");
    await expect(tail.locator("p").first(), p).toHaveText(/^作者の tapoh は/);
    await expect(tail.locator("a", { hasText: /^X$/ })).toHaveCount(1);
    await expect(tail.locator("a", { hasText: /^YouTube$/ })).toHaveCount(1);
    await expect(tail.locator("a", { hasText: "tapoh の作品の一覧を見る" })).toHaveAttribute("href", "/");
    const internal = await tail.locator("a").evaluateAll((as) => as.map((a) => a.getAttribute("href")).filter((h) => h.startsWith("/") && h !== "/"));
    expect(internal, p).toEqual([]);
  }
});

test("ついよみのページで、入手先の隣に利用できないことが示される", async ({ page }) => {
  await page.goto("/works/tuiyomi/");
  const li = page.locator(".get li").first();
  await expect(li.locator("a")).toHaveText("BOOTH を見る");
  await expect(li.locator("a")).not.toContainText("入手");
  const state = li.locator(".state");
  await expect(state).toHaveText("現在は利用できない");
  expect(await state.evaluate((el) => getComputedStyle(el).fontWeight)).toBe("700");
  // 「機能」の見出しの前に、使い始めの段落がない
  expect(await page.locator(".body > *").first().textContent()).toBe("機能");
});

test("動画の作品のページで、動画を埋め込みで見られる。/game/ には埋め込みがない", async ({ page }) => {
  const ids = [];
  for (const p of ["/game/zombie-vs-zundamon/", "/game/zundamon-battle/"]) {
    await page.goto(p);
    const src = await page.locator("iframe").getAttribute("src");
    const id = src.split("/embed/")[1];
    expect(["GZLR9-YuBlY", "f6W94tydvJI"]).toContain(id);
    ids.push(id);
  }
  expect(ids[0]).not.toBe(ids[1]);
  await page.goto("/game/");
  await expect(page.locator("iframe")).toHaveCount(0);
  await expect(page.locator(".summary .name a")).toHaveCount(2);
  await expect(page.locator(".summary .one")).toHaveCount(2);
});

for (const [p, id] of [["/game/zombie-vs-zundamon/", "GZLR9-YuBlY"], ["/game/zundamon-battle/", "f6W94tydvJI"]]) {
  test(`埋め込みが遮られても、${p} から YouTube のページへ行ける`, async ({ page }) => {
    await page.route(/youtube(-nocookie)?\.com/, (r) => r.abort());
    await page.goto(p);
    const a = page.locator(".video + .get a");
    await expect(a).toHaveText("YouTube で見る");
    await expect(a).toHaveAttribute("href", `https://www.youtube.com/watch?v=${id}`);
    const ib = await box(page.locator("iframe")); const ab = await box(a);
    expect(ab.y).toBeGreaterThan(ib.y + ib.height);
    expect(ab.y - (ib.y + ib.height)).toBeLessThan(40);
  });
}

// origin/master の _pages/uma.md と _pages/jbdrawer.md の見出しと画像のパス(2026-12-16 に読んだ)
const ARTICLES = {
  "/uma/": { heads: ["サンプルサイト", "概要", "仕組み", "予測", "システム"], imgs: ["/assets/images/uma-screenshot.png", "/assets/images/uma-architecture.svg"] },
  // 概要の図は、写真を外した版に替えた(deviations.md の D-1)
  "/jbdrawer/": { heads: ["概要", "仕組み", "システム", "結果"], imgs: ["/img/jbdrawer-abstract-no-photo.svg", "/assets/images/jbdrawer-logic.svg", "/assets/images/jbdrawer-architecture.svg", "/assets/images/jbdrawer-result.svg"] },
};
test("記事の作品のページに、現在の記事の内容が欠けずにある", async ({ page }) => {
  for (const [p, a] of Object.entries(ARTICLES)) {
    await page.goto(p);
    const html = await page.content();
    for (const h of a.heads) expect(html, `${p} ${h}`).toContain(h);
    for (const i of a.imgs) expect(html, `${p} ${i}`).toContain(i);
  }
  await page.goto("/uma/");
  const li = page.locator(".get li").first();
  await expect(li.locator("a")).toHaveText("サンプルサイトを見る");
  await expect(li.locator(".env")).toHaveText("2010 年 7〜8 月の開催の一覧");
  await page.goto("/jbdrawer/");
  await expect(page.locator("main")).toContainText("2023 年の版");
  await expect(page.locator("main")).not.toContainText("2026");
});

const README_SAMPLE = `use std::io::Write;
use vvcore::*;

fn main() {
    let dir = std::ffi::CString::new("open_jtalk_dic_utf_8-1.11").unwrap();
    let vvc = VoicevoxCore::new_from_options(AccelerationMode::Auto, 0, true, dir.as_c_str()).unwrap();

    let text: &str = "こんにちは";
    let speaker: u32 = 1;
    let wav = vvc.tts_simple(text, speaker).unwrap();

    let mut file = std::fs::File::create("audio.wav").unwrap();
    file.write_all(&wav.as_slice()).unwrap();
}`;
test("vvcore のページで、コードの例を見てリポジトリへ行ける", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/oss/");
  const pre = page.locator(".shot pre");
  await expectInFirstScreen(page, pre, { topOnly: true });
  expect(await pre.textContent()).toBe(README_SAMPLE);
  await expect(page.locator(".get a", { hasText: "crates.io で見る" })).toHaveAttribute("href", "https://crates.io/crates/vvcore");
  await expect(page.locator(".tail a", { hasText: "GitHub でソースコードを見る" })).toHaveAttribute("href", "https://github.com/tapoh22334/voicevox-core-rs");
});

const REPOS = {
  "/works/hatodokei/": "https://github.com/tapoh22334/hatodokei", "/works/tuiyomi/": "https://github.com/tapoh22334/twradio",
  "/works/minipomo/": "https://github.com/tapoh22334/minipomo", "/works/sstimer/": "https://github.com/tapoh22334/sstimer",
  // 動画の 2 件は、zunkoro がソースかを記録が断定していないため、リンクを置かない(ux-learn/check.md)
  "/oss/": "https://github.com/tapoh22334/voicevox-core-rs",
};
test("ソースコードが公開されている作品にだけ、リポジトリへのリンクがある", async ({ page }) => {
  for (const p of WORK_PAGES) {
    await page.goto(p);
    const a = page.locator("a", { hasText: "GitHub でソースコードを見る" });
    if (REPOS[p]) await expect(a, p).toHaveAttribute("href", REPOS[p]);
    else await expect(a, p).toHaveCount(0);
  }
});

for (const w of WIDTHS) {
  test(`幅 ${w} で、作品のページとまとめのページが横にはみ出さない`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: 900 });
    for (const p of [...WORK_PAGES, ...SUMMARY_PAGES]) {
      await page.goto(p);
      const m = await layoutMetrics(page);
      expect(m.scrollWidth, p).toBe(w);
      expect(m.minFont, p).toBeGreaterThanOrEqual(12);
    }
    await page.goto("/oss/");
    const scrolls = await page.locator(".shot pre").evaluate((el) => getComputedStyle(el).overflowX);
    expect(scrolls).toBe("auto");
  });
}
