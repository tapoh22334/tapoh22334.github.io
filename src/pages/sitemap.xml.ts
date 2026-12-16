// /sitemap.xml(旧サイトの jekyll-sitemap と同じ URL)。プライバシーポリシーと 404 は含めない(REQ-001-016)。
import type { APIRoute } from "astro";
import { allWorks } from "../lib/works";

export const GET: APIRoute = async ({ site }) => {
  const paths = ["/", "/works/", "/game/", ...(await allWorks()).map((w) => w.data.path)];
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site)}</loc></url>`).join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
};
