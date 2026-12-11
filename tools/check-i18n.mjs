// Translation QA: node tools/check-i18n.mjs [--list]
//  1. compares key sets of assets/i18n/{vi,en,ja}.json
//  2. scans the built en/ and ja/ HTML (text nodes + visible attributes) for leftover Vietnamese
//  3. flags raw translation keys (e.g. "nav.home") shown as text
// Exit code 1 when anything is found. Allowed Vietnamese: proper nouns listed in ALLOW below.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VI_RE = /[À-ɏḀ-ỿ]/;
const ALLOW = [ // proper nouns / registered data that intentionally stay Vietnamese
  'CÔNG TY TNHH GIẢI PHÁP CÔNG NGHIỆP TD TECH', 'Công ty TNHH Giải pháp Công nghiệp TD TECH',
  'Số nhà 30, Xóm Đoàn Kết, Thôn Dương Đanh, Xã Gia Lâm, TP. Hà Nội', 'Thôn Đề Trụ 7, Ngõ 1 Đường Dương Quang, Xã Thuận An, TP. Hà Nội',
  'Ho_So_Nang_Luc_TD_TECH_vi.pdf', 'Nguyễn Lan Anh'
];
const flat = (j) => { const o = {}; for (const [g, v] of Object.entries(j)) if (g !== '_meta') Object.assign(o, v); return o; };
const J = Object.fromEntries(['vi', 'en', 'ja'].map((l) => [l, flat(JSON.parse(fs.readFileSync(path.join(root, `assets/i18n/${l}.json`), 'utf8')))]));
let problems = 0;
const report = (t) => { problems++; console.log(t); };
for (const l of ['en', 'ja']) {
  const miss = Object.keys(J.vi).filter((k) => !(k in J[l]));
  const extra = Object.keys(J[l]).filter((k) => !(k in J.vi));
  const same = Object.keys(J.en).filter((k) => l === 'ja' ? false : false);
  if (miss.length) report(`[${l}] ${miss.length} keys missing: ${miss.slice(0, 15).join(', ')}${miss.length > 15 ? ' …' : ''}`);
  if (extra.length) report(`[${l}] ${extra.length} keys not in vi.json: ${extra.slice(0, 10).join(', ')}`);
  void same;
}
const strip = (html) => html.replace(/<div class="langsw"[\s\S]*?<\/ul><\/div>/g, ' ').replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ');
const dec = (x) => x.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
const pages = fs.readdirSync(root).filter((f) => f.endsWith('.html'));
const seen = new Map();
for (const l of ['en', 'ja']) {
  for (const f of pages) {
    const file = path.join(root, l, f);
    if (!fs.existsSync(file)) { report(`[${l}] missing page ${f}`); continue; }
    const html = strip(fs.readFileSync(file, 'utf8'));
    const bits = [];
    html.replace(/<[^>]+>/g, (tag) => { tag.replace(/\b(?:alt|aria-label|title|placeholder|data-alt|data-cap|content)="([^"]*)"/g, (_, v) => { bits.push(['attr', v]); return ''; }); return ''; });
    html.split(/<[^>]+>/).forEach((tx) => { if (tx.trim()) bits.push(['text', tx.trim()]); });
    for (const [kind, raw] of bits) {
      let v = dec(raw); for (const a of ALLOW) v = v.split(a).join('');
      if (VI_RE.test(v)) { const key = l + '|' + v; if (!seen.has(key)) seen.set(key, []); seen.get(key).push(f); }
      if (/^[a-z][a-z0-9]*(\.[a-zA-Z0-9-]+){1,3}$/.test(raw.trim()) && kind === 'text' && !/\.(html|webp|png|pdf)$/.test(raw)) { const key = l + '|KEY ' + raw; if (!seen.has(key)) seen.set(key, []); seen.get(key).push(f); }
    }
  }
}
for (const [k, fl] of seen) { problems++; if (process.argv.includes('--list') || seen.size < 40) console.log(`[${k.split('|')[0]}] ${k.split('|').slice(1).join('|').slice(0, 140)}  (${[...new Set(fl)].length} page(s): ${[...new Set(fl)].slice(0, 3).join(', ')})`); }
console.log(problems ? `\n${problems} problem(s) found` : 'i18n check passed: key sets equal, no Vietnamese leaks, no raw keys.');
process.exit(problems ? 1 : 0);
