// Static build: node tools/build.mjs [--missing]
// Generates, from ONE source (the templates in tools/ + assets/js/data.js):
//   vi  → ./*.html              (default locale, keeps the original URLs)
//   en  → ./en/*.html           (translation baked into the HTML)
//   ja  → ./ja/*.html
// plus assets/i18n/{vi,en,ja}.json (grouped translation files, source of truth for review / WordPress import),
// assets/css/site.min.css and sitemap.xml (only when SITE_URL is set).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DATA, STR, CONFLICTS, MISSING, MISSING_DATA, STATE, setLocale, render, SITE_URL, trLookup } from './lib.mjs';
import { home } from './pages-home.mjs';
import * as inner from './pages-inner.mjs';
import { projectsList, projectDetail } from './pages-projects.mjs';
import { TR_ALL, EXTRA, DICT } from './tr.mjs';
import { LOCALES, ENABLED } from './locales.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const buildPages = () => {
  const h0 = home();
  return [h0, inner.about(h0.parts), inner.solutions(h0.parts), inner.mechanical(), inner.automation(), inner.equipment(), projectsList(), ...DATA.projects.map(projectDetail), inner.profilePage(), inner.contact(), inner.quotation(), inner.privacy(), inner.thanks(), inner.notFound()];
};
// CSS bundle: source files stay in assets/css/*.css; pages load the single minified bundle.
const CSS = ['fonts', 'variables', 'reset', 'layout', 'components', 'animations', 'pages', 'responsive', 'refine'];
const min = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};,])\s*/g, '$1').replace(/;}/g, '}').trim();
fs.writeFileSync(path.join(root, 'assets/css/site.min.css'), CSS.map((c) => min(fs.readFileSync(path.join(root, 'assets/css', c + '.css'), 'utf8'))).join('\n'));

const written = [];
const usedData = new Set(); // Vietnamese content strings that were looked up with tr()
for (const loc of ENABLED) {
  setLocale(loc.code);
  const pages = buildPages();
  fs.mkdirSync(path.join(root, loc.dir || '.'), { recursive: true });
  for (const { page, body } of pages) { fs.writeFileSync(path.join(root, loc.dir, page.file), render(page, body)); written.push(loc.dir + page.file); }
}
setLocale('vi');
if (CONFLICTS.length) console.log('CONFLICTS:\n' + [...new Set(CONFLICTS)].join('\n'));

// ---- grouped JSON (assets/i18n) ----
const GROUPS = {
  nav: 'navigation', a11y: 'common', cta: 'common', mb: 'common', img: 'common', unit: 'common', lang: 'header', top: 'header', brand: 'header',
  f: 'footer', hero: 'home', hero1: 'home', biz: 'home', prod: 'home', cap: 'home', team: 'home', why: 'home', step: 'home', proc: 'home', part: 'home', stat: 'home', about: 'about', pc: 'profile', profile: 'profile',
  area: 'projects', proj: 'projects', pj: 'projects', pd: 'projects', flt: 'projects', rel: 'projects', sol: 'solutions', mech: 'mechanical', auto: 'automation', trade: 'equipment', eq: 'equipment',
  rfq: 'quotation', q: 'quotation', ct: 'contact', err: 'validation', msg: 'validation', priv: 'privacy', nf: 'errorPages', ty: 'errorPages', meta: 'meta'
};
const groupOf = (k) => GROUPS[k.split('.')[0]] || 'common';
const out = { vi: {}, en: {}, ja: {} };
const add = (l, k, v) => { const g = groupOf(k); (out[l][g] ||= {})[k] = v; };
for (const k of Object.keys(STR)) { add('vi', k, STR[k]); for (const l of ['en', 'ja']) { const v = (TR_ALL[k] && TR_ALL[k][l]) ?? (k.startsWith('meta.') && k.endsWith('.desc') ? trLookup(STR[k], l) : null); if (v != null) add(l, k, v); } }
for (const [k, v] of Object.entries(EXTRA)) for (const l of ['vi', 'en', 'ja']) add(l, k, v[l]);
for (const [vi, v] of Object.entries(DICT)) { (out.vi.data ||= {})[vi] = vi; for (const l of ['en', 'ja']) (out[l].data ||= {})[vi] = v[l]; }
const sortObj = (o) => Object.fromEntries(Object.keys(o).sort().map((k) => [k, o[k]]));
fs.mkdirSync(path.join(root, 'assets/i18n'), { recursive: true });
for (const l of ['vi', 'en', 'ja']) {
  const g = Object.fromEntries(Object.keys(out[l]).sort().map((k) => [k, sortObj(out[l][k])]));
  fs.writeFileSync(path.join(root, `assets/i18n/${l}.json`), JSON.stringify({ _meta: { locale: l, status: LOCALES[l].status, note: l === 'vi' ? 'Source language' : 'DRAFT machine-assisted translation – to be reviewed by TD TECH before publishing' }, ...g }, null, 1));
}

// ---- sitemap (only real, indexable URLs; needs the official domain) ----
if (SITE_URL) {
  const urls = ENABLED.filter((l) => l.status === 'approved').flatMap((l) => written.filter((f) => f.startsWith(l.dir) && !/404|thank-you/.test(f)).map((f) => `${SITE_URL}/${f}`));
  fs.writeFileSync(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`);
}
const nKeys = Object.keys(STR).length;
console.log(`locales: ${ENABLED.map((l) => l.code).join(',')} | pages written: ${written.length} | keys: ${nKeys} | missing keys en: ${MISSING.en.size}, ja: ${MISSING.ja.size} | untranslated content strings en: ${MISSING_DATA.en.size}, ja: ${MISSING_DATA.ja.size}`);
if (process.argv.includes('--missing')) {
  console.log(JSON.stringify({ keys: [...MISSING.en].map((k) => [k, STR[k]]), data: [...MISSING_DATA.en] }, null, 1));
}
