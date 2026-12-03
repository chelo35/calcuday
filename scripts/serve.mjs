// Minimal static server for dist/ (mirrors Cloudflare Pages: dir index + nearest 404.html).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const DIST = path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'dist');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.xml': 'application/xml', '.txt': 'text/plain' };
export function serve(port = 4173) {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let f = path.join(DIST, p);
    if (!f.startsWith(DIST)) { res.writeHead(403).end(); return; }
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    if (!fs.existsSync(f)) {
      const seg = p.split('/').filter(Boolean)[0];
      const nf = fs.existsSync(path.join(DIST, seg || '', '404.html')) ? path.join(DIST, seg, '404.html') : path.join(DIST, '404.html');
      res.writeHead(404, { 'content-type': TYPES['.html'] }); res.end(fs.readFileSync(nf)); return;
    }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); res.end(fs.readFileSync(f));
  });
  return new Promise((r) => srv.listen(port, () => r(srv)));
}
if (process.argv[1] === new URL(import.meta.url).pathname) serve(+process.argv[2] || 4173).then(() => console.log('serving dist on http://localhost:' + (+process.argv[2] || 4173)));
