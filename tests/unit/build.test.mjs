// 作品のデータとサイトの設定を差し替えてビルドし、REQ-001-023・035・036・018・010 の振る舞いを確かめる。
// 1 件ごとに astro build を 1 回走らせるため、数十秒かかる。
import { test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { buildWith, edit, readAllHtml } from "./helpers.mjs";

test("出典の欄のない文を入れると、ビルドが失敗し、作品と欄の名前が出る(REQ-001-023)", () => {
  const r = buildWith("no-source", {
    works: (d) => edit(path.join(d, "sstimer.yaml"), (s) => s.replace(/^(one: \{ text: [^,]+), source: "[^"]+" \}/m, "$1 }")),
  });
  assert.notEqual(r.code, 0);
  assert.match(r.out, /sstimer/);
  assert.match(r.out, /one\.source/);
});

test("存在しない節を出典にすると、ビルドが失敗する(REQ-001-023)", () => {
  const r = buildWith("bad-source", {
    works: (d) => edit(path.join(d, "sstimer.yaml"), (s) => s.replace('one: { text: スライダーを動かすと、時間の設定と開始が同時にできるタイマー, source: "sstimer.md#何をするものか" }', 'one: { text: x, source: "sstimer.md#ない節" }')),
  });
  assert.notEqual(r.code, 0);
  assert.match(r.out, /sstimer\.md#ない節/);
});

test("入手先の URL を空にすると、ビルドが失敗し、作品と欄の名前が出る(REQ-001-036)", () => {
  const r = buildWith("empty-href", {
    works: (d) => edit(path.join(d, "minipomo.yaml"), (s) => s.replace('href: "https://tapoh.booth.pm/items/4253271"', 'href: ""')),
  });
  assert.notEqual(r.code, 0);
  assert.match(r.out, /minipomo/);
  assert.match(r.out, /get\.0\.href/);
});

test("X の URL を空にすると、X のリンクと句がどのページからも消え、YouTube の句は残る(REQ-001-035)", () => {
  const r = buildWith("no-x", { site: (c) => { c.sns.x = ""; } });
  assert.equal(r.code, 0, r.out);
  const html = readAllHtml(r.dist);
  for (const [p, s] of Object.entries(html)) {
    assert.doesNotMatch(s, /twitter\.com|x\.com/, p);
    assert.doesNotMatch(s, /X<\/a> で知らせ/, p);
  }
  assert.match(html["/index.html"], /動画を <a class="go" href="https:\/\/www\.youtube\.com\/@tapoh">YouTube<\/a> に載せています。/);
  assert.match(html["/works/hatodokei/index.html"], /作者の tapoh は、動画を <a[^>]*>YouTube<\/a> に載せています。/);
});

test("X と YouTube をどちらも空にすると、GitHub の句がトップと末尾に出る(REQ-001-035)", () => {
  const r = buildWith("no-x-yt", { site: (c) => { c.sns.x = ""; c.sns.youtube = ""; } });
  assert.equal(r.code, 0, r.out);
  const html = readAllHtml(r.dist);
  const gh = /コードは <a class="go" href="https:\/\/github\.com\/tapoh22334">GitHub<\/a> に置いています。/;
  for (const p of ["/index.html", "/works/hatodokei/index.html", "/oss/index.html", "/works/index.html", "/game/index.html"]) {
    assert.match(html[p], gh, p);
  }
});

test("Tea / Simulation のリンク先を設定の 1 か所で替えられる(REQ-001-018)", () => {
  const r = buildWith("ts-url", { site: (c) => { c.teasimulation.url = "https://example.com/ts/"; } });
  assert.equal(r.code, 0, r.out);
  for (const [p, s] of Object.entries(readAllHtml(r.dist))) {
    assert.doesNotMatch(s, /youtube\.com\/@teasimulation/, p);
    if (!p.startsWith("/privacy/")) assert.match(s, /<footer class="foot"><a href="https:\/\/example\.com\/ts\/">Tea \/ Simulation/, p);
  }
});

test("ついよみの状態を「利用できる」に直すと、「現在は利用できない」が消える(REQ-001-010)", () => {
  const r = buildWith("tuiyomi-ok", {
    works: (d) => edit(path.join(d, "tuiyomi.yaml"), (s) => s.replace("value: unavailable", "value: available").replace("label: BOOTH を見る", "label: BOOTH で入手")),
  });
  assert.equal(r.code, 0, r.out);
  const html = readAllHtml(r.dist);
  assert.doesNotMatch(html["/index.html"], /現在は利用できない/);
  assert.doesNotMatch(html["/works/tuiyomi/index.html"], /現在は利用できない/);
});

test("入手先の URL が https でないと、ビルドが失敗する(REQ-001-036)", () => {
  const r = buildWith("http-href", {
    works: (d) => edit(path.join(d, "minipomo.yaml"), (s) => s.replace('href: "https://tapoh.booth.pm/items/4253271"', 'href: "javascript:alert(1)"')),
  });
  assert.notEqual(r.code, 0);
  assert.match(r.out, /minipomo/);
});

test("作品のデータに知らない欄があると、ビルドが失敗する(書き間違いで内容が消えるのを防ぐ)", () => {
  const r = buildWith("unknown-key", { works: (d) => edit(path.join(d, "sstimer.yaml"), (s) => s.replace("features:", "feature:")) });
  assert.notEqual(r.code, 0);
  assert.match(r.out, /sstimer/);
});
