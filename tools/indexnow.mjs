// IndexNow submitter for netcomm.ro
// Usage:
//   node tools/indexnow.mjs                 -> submits every URL in _site/sitemap.xml
//   node tools/indexnow.mjs https://netcomm.ro/blog/foo/ https://netcomm.ro/en/blog/foo/
// IndexNow pings Bing (and other participating engines) to recrawl the given URLs.
import fs from 'node:fs';
import path from 'node:path';

const KEY = '5c1e7194df5c6946c46ac28427dac470';
const HOST = 'netcomm.ro';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

let urls = process.argv.slice(2).filter((u) => u.startsWith('http'));
if (urls.length === 0) {
  const smPath = path.resolve('_site/sitemap.xml');
  if (!fs.existsSync(smPath)) {
    console.error('No URLs given and _site/sitemap.xml not found. Run the build first.');
    process.exit(1);
  }
  const sm = fs.readFileSync(smPath, 'utf8');
  urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

// Keep only our host, dedupe
urls = [...new Set(urls.filter((u) => u.includes(HOST)))];

if (urls.length === 0) {
  console.error('No matching URLs to submit.');
  process.exit(1);
}

const body = { host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: urls };

const res = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(body),
});

console.log(`IndexNow -> ${ENDPOINT}`);
console.log(`Submitted ${urls.length} URL(s). HTTP ${res.status} ${res.statusText}`);
const txt = await res.text();
if (txt.trim()) console.log('Response:', txt.trim());
// 200 = OK, 202 = Accepted (key validation pending). Either means success.
process.exit(res.status === 200 || res.status === 202 ? 0 : 2);
