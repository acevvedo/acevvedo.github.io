// Exporta redes/<pieza>.html a PNG (post 1080x1350 e historia 1080x1920) con Edge headless.
// Uso: node redes/exportar.js momento
const http = require("http"), fs = require("fs"), path = require("path");
const pp = require("D:/CLaude/Proyecto Personal/flyers/ivan/node_modules/puppeteer-core");
const root = path.resolve(__dirname, ".."), pieza = process.argv[2] || "momento";
const T = { ".html": "text/html; charset=utf-8", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".js": "text/javascript", ".css": "text/css" };
const srv = http.createServer((q, r) => { const p = path.join(root, decodeURIComponent(q.url.split("?")[0])); fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { "Content-Type": T[path.extname(p)] || "application/octet-stream" }); r.end(d); }); }).listen(4399);
(async () => {
  const b = await pp.launch({ executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", headless: true });
  const pg = await b.newPage();
  for (const [f, h] of [["post", 1350], ["historia", 1920]]) {
    await pg.setViewport({ width: 1080, height: h, deviceScaleFactor: 2 });
    await pg.goto(`http://localhost:4399/redes/${pieza}.html?f=${f}`, { waitUntil: "networkidle0" });
    await pg.evaluate(() => document.fonts.ready); await new Promise(r => setTimeout(r, 400));
    const file = path.join(__dirname, `${pieza}-${f}.png`);
    await pg.screenshot({ path: file, clip: { x: 0, y: 0, width: 1080, height: h } }); console.log("ok", file);
  }
  await b.close(); srv.close();
})();
