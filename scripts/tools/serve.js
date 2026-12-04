// Lokalny serwer na innym porcie: node scripts/tools/serve.js [port] (domyślnie 8091)
const PORT = +process.argv[2] || 8091;
// Локальный просмотр сайта: node scripts/serve.js -> http://localhost:8085/
const http = require("http");
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..", "..");
const MIME = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".svg": "image/svg+xml", ".xml": "application/xml", ".ico": "image/x-icon", ".webp": "image/webp" };
http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p.endsWith("/")) p += "index.html";
  const f = path.normalize(path.join(ROOT, p));
  if (!f.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (err, buf) => {
    if (err) { // как GitHub Pages: несуществующий адрес → 404.html
            return fs.readFile(path.join(ROOT, "404.html"), (e2, page) => {
                res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
                res.end(e2 ? "404" : page);
            });
        }
    res.writeHead(200, { "Content-Type": MIME[path.extname(f).toLowerCase()] || "application/octet-stream" });
    res.end(buf);
  });
}).listen(PORT, "127.0.0.1", () => console.log("http://localhost:" + PORT + "/"));
