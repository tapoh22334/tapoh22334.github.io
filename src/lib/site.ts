// サイトの設定を読む。検査の fixture は SITE_CONFIG で別の設定を渡す(tests/unit/)。
import fs from "node:fs";
import path from "node:path";

type SiteConfig = {
  sns: { x: string; youtube: string; github: string };
  teasimulation: { url: string; label: string };
};

const file = process.env.SITE_CONFIG ?? path.resolve("src/site.json");
export const site: SiteConfig = JSON.parse(fs.readFileSync(file, "utf-8"));

if (!site.teasimulation?.url || !site.teasimulation.label.includes("Tea / Simulation")) {
  throw new Error(`${file}: teasimulation の url と label(「Tea / Simulation」を含む文)が要る`);
}
