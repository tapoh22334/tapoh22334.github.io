// E2E の道具。「最初の画面に入る」は、要素ごとに上端と下端がビューポートの中にあることで判定する
// (外接矩形の全体では判定しない。acceptance/01-top.feature の注)。
import { expect } from "@playwright/test";

export const WORK_PAGES = [
  "/works/hatodokei/", "/online-game/", "/works/sstimer/", "/works/minipomo/", "/game/zombie-vs-zundamon/",
  "/game/zundamon-battle/", "/uma/", "/jbdrawer/", "/oss/", "/works/tuiyomi/",
];
export const SUMMARY_PAGES = ["/works/", "/game/"];
export const WIDTHS = [1440, 1180, 820, 390, 320];

export async function box(locator) {
  const b = await locator.boundingBox();
  expect(b, "要素が表示されていない").not.toBeNull();
  return b;
}

export async function expectInFirstScreen(page, locator, { topOnly = false } = {}) {
  const vh = page.viewportSize().height;
  const b = await box(locator);
  expect(b.y, "上端が最初の画面の中にない").toBeGreaterThanOrEqual(0);
  expect(b.y, "上端が最初の画面の中にない").toBeLessThan(vh);
  if (!topOnly) expect(b.y + b.height, "下端が最初の画面の中にない").toBeLessThanOrEqual(vh);
}

/** 文字を持つ要素の計算後の font-size の最小値と、横のはみ出し */
export async function layoutMetrics(page) {
  return page.evaluate(() => {
    let min = Infinity;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const n = walker.currentNode;
      if (!n.textContent.trim()) continue;
      const el = n.parentElement;
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") continue;
      min = Math.min(min, parseFloat(cs.fontSize));
    }
    return { scrollWidth: document.documentElement.scrollWidth, minFont: min };
  });
}
