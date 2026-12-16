// 検査の script が、壊した出力で失敗することを確かめる(REQ-001-031・REQ-001-015・REQ-001-022・REQ-001-008)。
// 先に npm run build で dist/ を作っておく。
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { checkLinks } from "../../scripts/checks/links.mjs";
import { checkUrls } from "../../scripts/checks/urls.mjs";
import { checkImages } from "../../scripts/checks/images.mjs";
import { checkCss } from "../../scripts/checks/css.mjs";
import { checkNoJs } from "../../scripts/checks/nojs.mjs";
import { DIST, copyDist, edit } from "./helpers.mjs";

const cssFile = (d) => path.join(d, "_astro", fs.readdirSync(path.join(d, "_astro")).find((f) => f.endsWith(".css")));

test("いまの出力は 5 つの検査をすべて通る", () => {
  assert.deepEqual(checkLinks(DIST), []);
  assert.deepEqual(checkUrls(DIST), []);
  assert.deepEqual(checkImages(DIST), []);
  assert.deepEqual(checkCss(DIST), []);
  assert.deepEqual(checkNoJs(DIST), []);
});

test("links:存在しない画像とページを指すと失敗し、指した先が出る", () => {
  const d = copyDist("links");
  edit(path.join(d, "works/hatodokei/index.html"), (s) => s.replace("/img/hatodokei-ui.png", "/img/nothing.png"));
  edit(path.join(d, "index.html"), (s) => s.replace("</main>", '<a href="/works/nothing/">x</a></main>'));
  const p = checkLinks(d).join("\n");
  assert.match(p, /\/img\/nothing\.png/);
  assert.match(p, /\/works\/nothing\//);
});

test("links:存在しないアンカーを指すと失敗する", () => {
  const d = copyDist("anchor");
  edit(path.join(d, "404.html"), (s) => s.replace('href="/#works"', 'href="/#nothing"'));
  assert.match(checkLinks(d).join("\n"), /#nothing/);
});

test("urls:既存の URL を 1 つ消すと失敗し、消えた URL が出る", () => {
  const d = copyDist("urls");
  fs.rmSync(path.join(d, "oss"), { recursive: true });
  assert.match(checkUrls(d).join("\n"), /\/oss\//);
});

test("urls:既存の画像の中身が変わると失敗する。PR #4 で外した画像があっても失敗する", () => {
  const d = copyDist("bytes");
  fs.appendFileSync(path.join(d, "assets/images/bio.jpg"), "x");
  fs.writeFileSync(path.join(d, "assets/images/simplechat-arch.svg"), "<svg/>");
  const p = checkUrls(d).join("\n");
  assert.match(p, /bio\.jpg/);
  assert.match(p, /simplechat-arch\.svg/);
});

test("images:爆発の絵を img と og:image に使うと失敗する", () => {
  const d = copyDist("images");
  edit(path.join(d, "online-game/index.html"), (s) =>
    s.replace("/img/makyo-play-top.png", "/assets/images/makyo-thumbnail.jpg").replace("/og/beaver.png", "/assets/images/makyo-5.png"));
  const p = checkImages(d).join("\n");
  assert.match(p, /makyo-thumbnail\.jpg/);
  assert.match(p, /makyo-5\.png/);
});

test("images:許可の一覧にない画像を使うと失敗する", () => {
  const d = copyDist("images2");
  edit(path.join(d, "index.html"), (s) => s.replace("/img/hato.png", "/assets/images/time-signal-thumbnail.jpg"));
  assert.match(checkImages(d).join("\n"), /time-signal-thumbnail\.jpg/);
});

for (const [name, rule, want] of [
  ["影", "a{box-shadow:0 1px 2px #000}", /影/],
  ["角の丸み", ".x{border-radius:4px}", /角の丸み/],
  ["動き", "a{transition:color .2s}", /動き/],
  ["アニメーション", "@keyframes k{from{opacity:0}}.x{animation:k 1s}", /動き|keyframes/],
  ["リンクの背景", "a.go{background-color:#eef}", /リンクとボタンの背景/],
  ["クラスで指すリンクの背景", ".go:hover{background:#eef}", /リンクとボタンの背景/],
  ["接頭辞つきの影", ".x{-webkit-box-shadow:0 0 2px #000}", /影/],
  ["変数の角の丸み", ".x{border-radius:var(--r)}", /角の丸み/],
  ["差し色の別名の枠", ":root{--c-link:#4c5ca7}.x{border-color:var(--c-link)}", /差し色/],
  ["入れ子", "a{&:hover{color:red}}", /入れ子/],
  ["差し色の面", ".band{background:#4c5ca7}", /差し色/],
  ["差し色の枠", ".box{border:1px solid var(--c-accent)}", /差し色/],
]) {
  test(`css:${name}を足すと失敗する`, () => {
    const d = copyDist(`css-${name}`);
    fs.appendFileSync(cssFile(d), rule);
    assert.match(checkCss(d).join("\n"), want);
  });
}

test("css:角の丸み 0 と box-shadow: none は失敗にしない", () => {
  const d = copyDist("css-ok");
  fs.appendFileSync(cssFile(d), "a{border-radius:0;box-shadow:none}");
  assert.deepEqual(checkCss(d), []);
});

test("nojs:<script> と on* の属性と .js のファイルがあると失敗する(REQ-001-033)", () => {
  const d = copyDist("nojs");
  edit(path.join(d, "index.html"), (s) => s.replace("</main>", '<script>1</script><a href="/" onclick="x()">x</a></main>'));
  fs.writeFileSync(path.join(d, "_astro", "a.js"), "1");
  const p = checkNoJs(d).join("\n");
  assert.match(p, /<script>/);
  assert.match(p, /onclick/);
  assert.match(p, /a\.js/);
});

test("属性の値に「>」があっても、注釈の中のタグに惑わされずに読む", () => {
  const d = copyDist("tags");
  edit(path.join(d, "index.html"), (s) => s.replace("</main>", '<!-- <a href="/gone/">x</a> --><img alt="a > b" src="/img/nothing.png"></main>'));
  const p = checkLinks(d).join("\n");
  assert.match(p, /\/img\/nothing\.png/);
  assert.doesNotMatch(p, /\/gone\//);
});

test("images:style 属性の url() と、a から指す画像も照合する", () => {
  const d = copyDist("images3");
  edit(path.join(d, "index.html"), (s) => s.replace("</main>", '<div style="background:url(/assets/images/header-works.jpg)"></div><a href="/assets/images/bio.jpg">x</a></main>'));
  const p = checkImages(d).join("\n");
  assert.match(p, /header-works\.jpg/);
  assert.match(p, /bio\.jpg/);
});
