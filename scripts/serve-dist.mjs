// dist/ を GitHub Pages と同じ規則で配信する、E2E 用の小さなサーバー(ディレクトリは index.html、ないパスは 404.html を 404 で返す)。
// E2E ではループバックで待ち受ける。npm run preview(利用者が開く)では LAN と Tailscale から開けるよう 0.0.0.0 で待ち受ける。
// 使い方:node scripts/serve-dist.mjs [port] [dist] [host]
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const port = Number(process.argv[2] ?? 4329);
const dist = path.resolve(process.argv[3] ?? "dist");
const host = process.argv[4] ?? "127.0.0.1";
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".png": "image/png",
  ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".xml": "application/xml", ".woff2": "font/woff2", ".webmanifest": "application/manifest+json" };

http.createServer((req, res) => {
  let p;
  try { p = decodeURIComponent(new URL(req.url, "http://x").pathname); } catch { res.writeHead(400); return res.end(); }
  let f = path.join(dist, p);
  if (path.relative(dist, f).startsWith("..")) { res.writeHead(400); return res.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) {
    if (!p.endsWith("/")) { res.writeHead(301, { location: p + "/" }); return res.end(); }
    f = path.join(f, "index.html");
  }
  if (!fs.existsSync(f)) {
    res.writeHead(404, { "content-type": TYPES[".html"] });
    return res.end(fs.readFileSync(path.join(dist, "404.html")));
  }
  res.writeHead(200, { "content-type": TYPES[path.extname(f)] ?? "application/octet-stream" });
  res.end(fs.readFileSync(f));
}).listen(port, host, () => console.log(`serving ${dist} at http://${host}:${port}/`));
