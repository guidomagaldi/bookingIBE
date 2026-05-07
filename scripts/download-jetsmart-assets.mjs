#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import https from 'node:https';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'public', 'images', 'jetsmart');

const HOMEPAGE = 'https://jetsmart.com/cl/es/';
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

function get(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': UA } }, res => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return get(new URL(res.headers.location, url).toString()).then(resolve, reject);
      }
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => resolve({ status: res.statusCode, body: Buffer.concat(chunks) }));
    }).on('error', reject);
  });
}

function safeName(u, fallbackPrefix = 'img') {
  const url = new URL(u);
  let p = url.pathname.replace(/^\/+/, '');
  p = decodeURIComponent(p).replace(/[^\w./-]+/g, '_');
  const parts = p.split('/');
  const last = parts[parts.length - 1] || `${fallbackPrefix}.bin`;
  // Use a short hash of the full path to avoid collisions while keeping the basename
  let hash = 0;
  for (const c of url.pathname) hash = (hash * 31 + c.charCodeAt(0)) | 0;
  const hashStr = (hash >>> 0).toString(36);
  // Add query-derived suffix for variants
  const ext = path.extname(last) || '.png';
  const base = path.basename(last, ext);
  return `${hashStr}_${base}${ext}`;
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  console.log('Fetching homepage HTML...');
  const home = await get(HOMEPAGE);
  if (home.status !== 200) throw new Error(`Homepage HTTP ${home.status}`);
  const html = home.body.toString('utf8');

  // Discover image URLs
  const imgs = new Set();
  const reImg = /<img[^>]+(?:src|data-src)\s*=\s*["']([^"']+)["']/gi;
  const reSrcset = /<img[^>]+srcset\s*=\s*["']([^"']+)["']/gi;
  const reBg = /url\(["']?([^"')\s]+\.(?:png|jpe?g|webp|svg|gif))/gi;
  const reIcon = /<link[^>]+rel\s*=\s*["'](?:icon|apple-touch-icon|manifest)["'][^>]+href\s*=\s*["']([^"']+)["']/gi;

  let m;
  while ((m = reImg.exec(html))) imgs.add(m[1]);
  while ((m = reBg.exec(html))) imgs.add(m[1]);
  while ((m = reSrcset.exec(html))) {
    m[1].split(',').forEach(part => {
      const url = part.trim().split(/\s+/)[0];
      if (url) imgs.add(url);
    });
  }
  const icons = [];
  while ((m = reIcon.exec(html))) icons.push(m[1]);

  // Normalize relative URLs
  const list = [...imgs].map(u => {
    try { return new URL(u, HOMEPAGE).toString(); } catch { return null; }
  }).filter(Boolean);

  console.log(`Discovered ${list.length} images, ${icons.length} icons`);

  // Download with concurrency limit
  const manifest = [];
  let done = 0;
  const concurrency = 6;
  const queue = list.slice();

  async function worker() {
    while (queue.length) {
      const url = queue.shift();
      if (!url) break;
      try {
        const fileName = safeName(url);
        const outPath = path.join(OUT_DIR, fileName);
        if (fs.existsSync(outPath) && fs.statSync(outPath).size > 0) {
          manifest.push({ url, file: `/images/jetsmart/${fileName}`, status: 'cached' });
        } else {
          const r = await get(url);
          if (r.status === 200 && r.body.length > 0) {
            fs.writeFileSync(outPath, r.body);
            manifest.push({ url, file: `/images/jetsmart/${fileName}`, status: 'ok', bytes: r.body.length });
          } else {
            manifest.push({ url, file: null, status: `http_${r.status}` });
          }
        }
      } catch (err) {
        manifest.push({ url, file: null, status: `err_${err.code || err.message}` });
      }
      done++;
      if (done % 5 === 0 || done === list.length) {
        process.stdout.write(`\r${done}/${list.length}`);
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, worker));
  process.stdout.write('\n');

  // Also download the homepage SVG logos and favicons via HTTP
  const extras = [
    'https://jetsmart.com/images/header/jetsmart-logo-colored.svg',
    'https://jetsmart.com/images/header/jetsmart-logo-colored-simple.svg',
    'https://jetsmart.com/favicon.ico',
  ];
  for (const url of extras) {
    try {
      const fileName = safeName(url);
      const outPath = path.join(OUT_DIR, fileName);
      if (!fs.existsSync(outPath)) {
        const r = await get(url);
        if (r.status === 200) {
          fs.writeFileSync(outPath, r.body);
          manifest.push({ url, file: `/images/jetsmart/${fileName}`, status: 'extra-ok', bytes: r.body.length });
        }
      }
    } catch {}
  }

  fs.writeFileSync(path.join(ROOT, 'docs', 'research', 'asset-manifest.json'), JSON.stringify(manifest, null, 2));
  const ok = manifest.filter(m => m.status === 'ok' || m.status === 'extra-ok' || m.status === 'cached').length;
  console.log(`Done. ${ok}/${manifest.length} downloaded. Manifest: docs/research/asset-manifest.json`);
}

main().catch(e => { console.error(e); process.exit(1); });
