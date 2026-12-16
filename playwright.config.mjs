// E2E(受入シナリオのうち、画面の位置と大きさを数値で判定するもの)。CI には入れず、受入の段で手元で走らせる(harness.md)。
// 使い方:npm run build && npm run e2e
import { defineConfig } from "@playwright/test";

const PORT = 4329;
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  reporter: [["list"]],
  use: { baseURL: `http://127.0.0.1:${PORT}`, browserName: "chromium" },
  webServer: {
    command: `node scripts/serve-dist.mjs ${PORT} dist`,
    url: `http://127.0.0.1:${PORT}/`,
    reuseExistingServer: false,
  },
});
