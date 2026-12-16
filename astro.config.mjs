// @ts-check
import { defineConfig } from "astro/config";
import fontSubset from "./src/lib/font-subset.mjs";

// 検査の fixture(tests/unit/)は OUT_DIR で別の出力先に書く。通常のビルドは dist/。
// 検査の fixture のビルドは、作品のデータの保存先(cacheDir)も分け、通常のビルドの内容と混ざらないようにする。
const outDir = process.env.OUT_DIR ?? "./dist";
export default defineConfig({
  site: "https://tapoh.net",
  outDir,
  cacheDir: process.env.OUT_DIR ? `${process.env.OUT_DIR}-cache` : "./node_modules/.astro",
  trailingSlash: "ignore",
  build: { format: "directory", inlineStylesheets: "never" },
  devToolbar: { enabled: false },
  integrations: [fontSubset()],
});
