// Shared helpers + layout partials for the static build (header, footer, head, icons).
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
export const DATA = require('../assets/js/data.js');

import { LOCALES, ENABLED, SHOW_DRAFT_NOTE } from './locales.mjs';
import { TR_ALL, DICT, EXTRA } from './tr.mjs';

export const STR = {}; // key -> Vietnamese default text (registered while templating)
export const CONFLICTS = [];
export const VI_RE = /[\u00C0-\u024F\u1E00-\u1EFF]/; // Vietnamese letters (used to detect untranslated text)
export const STATE = { lang: 'vi' }; // locale currently being generated
export const setLocale = (l) => { STATE.lang = l; };
export const MISSING = { en: new Set(), ja: new Set() }; // keys / data strings without a translation (reported by build)
export const MISSING_DATA = { en: new Set(), ja: new Set() };
// t(): register the Vietnamese source string and return the text for the locale being generated.
export const t = (key, vi) => {
  if (STR[key] != null && STR[key] !== vi) CONFLICTS.push(key + ' :: ' + STR[key] + ' <> ' + vi); else STR[key] = vi;
  if (STATE.lang === 'vi') return vi;
  const v = TR_ALL[key] && TR_ALL[key][STATE.lang];
  if (v == null) { MISSING[STATE.lang].add(key); return vi; }
  return v;
};
// tr(): translate a content string (project data, alt text …) by its Vietnamese source text.
let REV = null;
// lookup without side effects (used by the JSON export)
export const trLookup = (vi, lang) => {
  let v = DICT[vi] && DICT[vi][lang];
  if (v == null) { if (!REV) { REV = {}; for (const [k, x] of Object.entries(STR)) if (REV[x] == null) REV[x] = k; } const k = REV[vi]; v = k && TR_ALL[k] && TR_ALL[k][lang]; }
  return v;
};
export const tr = (vi) => {
  if (STATE.lang === 'vi' || vi == null || vi === '') return vi;
  let v = DICT[vi] && DICT[vi][STATE.lang];
  if (v == null) { // same Vietnamese text registered as a keyed string? reuse that translation
    if (!REV) { REV = {}; for (const [k, x] of Object.entries(STR)) if (REV[x] == null) REV[x] = k; }
    const k = REV[vi]; v = k && TR_ALL[k] && TR_ALL[k][STATE.lang];
  }
  if (v == null) { if (VI_RE.test(vi)) MISSING_DATA[STATE.lang].add(vi); return vi; }
  return v;
};
export const h = (tag, key, vi, attrs = '') => `<${tag} data-i18n="${key}"${attrs ? ' ' + attrs : ''}>${t(key, vi)}</${tag}>`;
export const ta = (list) => { // list of [attr,key,vi]
  return list.map(([a, k, v]) => `${a}="${t(k, v).replace(/"/g, '&quot;')}"`).join(' ') + ` data-i18n-attr="${list.map(([a, k]) => a + ':' + k).join(';')}"`;
};
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const P = {
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/><circle cx="12" cy="12" r="7.3"/>',
  robot: '<path d="M3 21h8M7 21v-5"/><path d="M7 16l5-8 5 4"/><circle cx="12" cy="8" r="1.6"/><circle cx="17" cy="12" r="1.6"/><path d="M18.6 12.6l2.4 2.8M17 13.6l-1.2 3.6"/>',
  boxes: '<path d="M12 2.8l8 4.4v9.6l-8 4.4-8-4.4V7.2z"/><path d="M12 12l8-4.8M12 12L4 7.2M12 12v9.2"/>',
  phone: '<path d="M5 3.5h4l1.6 4-2.2 1.4a11 11 0 005.7 5.7l1.4-2.2 4 1.6v4a2 2 0 01-2 2A16.5 16.5 0 013 5.5a2 2 0 012-2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>',
  pin: '<path d="M12 21s7-6 7-11.2A7 7 0 005 9.8C5 15 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.4"/>',
  download: '<path d="M12 3.5v11M7.5 10.5L12 15l4.5-4.5M4 19.5h16"/>',
  play: '<path d="M8 5.5v13l11-6.5z"/>',
  arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 12.5l9 5 9-5M3 16.5l9 5 9-5"/>',
  users: '<circle cx="9" cy="8.5" r="3.2"/><path d="M2.8 20c.4-3.6 3-5.5 6.2-5.5s5.8 1.9 6.2 5.5"/><circle cx="17.5" cy="9.5" r="2.5"/><path d="M17 14.6c2.4.1 4 1.6 4.3 4.4"/>',
  shield: '<path d="M12 2.8l7.5 3v5.7c0 4.6-3.1 8.3-7.5 9.7-4.4-1.4-7.5-5.1-7.5-9.7V5.8z"/><path d="M8.5 12l2.6 2.6 4.6-5"/>',
  headset: '<path d="M4 14v-2a8 8 0 0116 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19c0 1.6-1.6 2.5-4 2.5h-2"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>',
  chat: '<path d="M4 5h16v11H11l-4.5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',
  file: '<path d="M6 2.8h8l4.5 4.5v13.9H6z"/><path d="M14 2.8v4.7h4.5M9 12h6M9 15.5h6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.5l3.5 2"/>',
  factory: '<path d="M3 21V10l5 3V10l5 3V7h3l1 14M3 21h18"/><path d="M7 17h2M12 17h2M17 17h1"/>',
  bolt: '<path d="M13 2.5L5 13.5h6l-1 8 8-11h-6z"/>',
  ruler: '<path d="M3 16.5L16.5 3 21 7.5 7.5 21z"/><path d="M7 13l2.5 2.5M10 10l2 2M13 7l2.5 2.5"/>',
  wrench: '<path d="M14.5 6.5a4 4 0 005.2 5.2L21 13l-8 8-3-3 8-8"/><path d="M14.5 6.5L11 3l-2 2 3.5 3.5"/>',
  cabinet: '<rect x="4" y="2.8" width="16" height="18.4" rx="1.5"/><path d="M12 2.8v18.4M8 8v2M16 8v2M8 14h.1M16 14h.1"/>',
  truck: '<path d="M2.5 6.5h11v10h-11zM13.5 10h4.5l3 3.5v3h-7.5"/><circle cx="7" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/>',
  conveyor: '<rect x="3" y="10" width="18" height="4" rx="2"/><path d="M6 14v5M18 14v5M7 6h3v4H7zM13 7h4v3h-4z"/>',
  lift: '<path d="M4 18h16M6 14h12l-2-4H8z"/><path d="M8 10l4-5 4 5M12 5v9"/>',
  rack: '<path d="M3 3v18M21 3v18M3 8h18M3 14h18M3 20h18"/><rect x="6" y="4.5" width="4" height="3"/><rect x="13" y="10.5" width="5" height="3"/><rect x="7" y="16.5" width="4" height="3"/>',
  filter: '<path d="M4 4h16l-6 8v6l-4 2v-8z"/>',
  fence: '<path d="M3 5l6 14M9 5l6 14M15 5l6 14M3 9h18M3 15h18"/>',
  cart: '<path d="M3 5h3l2 11h10l2-8H7"/><circle cx="9" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/>',
  eye: '<path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
  flag: '<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
  book: '<path d="M3 5.5c3-1.4 6-1.4 9 .5v14c-3-1.9-6-1.9-9-.5zM21 5.5c-3-1.4-6-1.4-9 .5v14c3-1.9 6-1.9 9-.5z"/>',
  expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  chip: '<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>',
  caret: '<path d="M6 9l6 6 6-6"/>',
  up: '<path d="M12 19V5M5 12l7-7 7 7"/>',
  paper: '<path d="M21 3L3 10.5l6.5 2.5L12 20z"/><path d="M9.5 13L21 3"/>',
  tool: '<path d="M3 21l7-7M14 4l6 6-3 3-6-6zM12 6L6 12"/>',
  env: '<path d="M4 17c5 0 6-3 8-8s5-4 8-5v9c0 5-4 8-8 8s-8-2-8-4z"/><path d="M4 21c3-3 6-5 10-6"/>'
};
export const icon = (n, cls = '') => `<svg${cls ? ` class="${cls}"` : ''} viewBox="0 0 24 24" aria-hidden="true" focusable="false">${P[n]}</svg>`;
export const ib = (n, extra = '') => `<span class="icon-box ${extra}">${icon(n)}</span>`;
export const arrow = icon('arrow', 'arrow');

export const SITE = {
  name: 'CÔNG TY TNHH GIẢI PHÁP CÔNG NGHIỆP TD TECH', nameEn: 'TD TECH INDUSTRIAL SOLUTION COMPANY LIMITED',
  hotline: '0972.644.264', tel: '0972644264', zalo: 'https://zalo.me/0972644264',
  hq: 'Số nhà 30, Xóm Đoàn Kết, Thôn Dương Đanh, Xã Gia Lâm, TP. Hà Nội',
  factory: 'Thôn Đề Trụ 7, Ngõ 1 Đường Dương Quang, Xã Thuận An, TP. Hà Nội',
  mst: '0111363136', founded: '24/01/2026'
};
export const mapLink = (addr) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addr)}`;
export const SITE_URL = ''; // set the official domain (no trailing slash) to emit canonical URLs; left empty until confirmed
export const PDF = 'assets/documents/Ho_So_Nang_Luc_TD_TECH_vi.pdf';

const NAV = [
  { key: 'home', href: 'index.html', k: 'nav.home', vi: 'Trang chủ' },
  { key: 'about', href: 'about.html', k: 'nav.about', vi: 'Giới thiệu' },
  { key: 'solutions', href: 'solutions.html', k: 'nav.solutions', vi: 'Lĩnh vực hoạt động', sub: [
    ['mechanical.html', 'nav.mech', 'Cơ khí công nghiệp', 'gear', 'nav.mech.d', 'Giá kệ, băng tải, nâng hạ, lọc bụi'],
    ['automation.html', 'nav.auto', 'Tự động hóa công nghiệp', 'robot', 'nav.auto.d', 'Tủ điện, PLC/HMI/SCADA, máy tự động'],
    ['industrial-equipment.html', 'nav.trade', 'Thương mại vật tư và thiết bị', 'boxes', 'nav.trade.d', 'Điện, khí nén, thủy lực, MRO']] },
  { key: 'projects', href: 'projects.html', k: 'nav.projects', vi: 'Dự án tiêu biểu' },
  { key: 'contact', href: 'contact.html', k: 'nav.contact', vi: 'Liên hệ' }
];

// URL of the same page in another locale, relative to the page being generated.
export const localeHref = (code, file) => {
  const cur = STATE.lang, to = LOCALES[code].dir;
  if (cur === 'vi') return to + file;
  return code === cur ? file : '../' + to + file;
};
const langSwitcher = (page) => {
  const cur = LOCALES[STATE.lang];
  const flag = (c) => `<img class="langsw__flag" src="assets/images/flags/${c}.svg" width="22" height="16" alt="" decoding="async">`;
  const opts = ENABLED.map((l) => `<li><a class="langsw__opt" href="${localeHref(l.code, page.file)}" lang="${l.code}" hreflang="${l.code}" data-lang="${l.code}"${l.code === cur.code ? ' aria-current="true"' : ''}>${flag(l.code)}<span class="langsw__name">{{LN:${l.code}}}</span><svg class="langsw__check" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${P.check}</svg></a></li>`).join('');
  return `<div class="langsw" data-langsw><button type="button" class="langsw__btn" aria-haspopup="true" aria-expanded="false" aria-controls="langMenu" aria-label="${t('lang.aria', 'Ngôn ngữ')}: {{LN:${cur.code}}}">${flag(cur.code)}<span class="langsw__code">${cur.short}</span>${icon('caret', 'langsw__caret')}</button><ul class="langsw__menu" id="langMenu">${opts}</ul></div>`;
};

export function header(page) {
  const items = NAV.map((n) => {
    const active = page.nav === n.key || (n.sub && n.sub.some((s) => s[0] === page.file));
    const cur = active ? ' aria-current="page"' : '';
    if (!n.sub) return `<li class="nav__item"><a class="nav__link" href="${n.href}"${cur}>${h('span', n.k, n.vi)}</a></li>`;
    return `<li class="nav__item${active ? ' is-active-parent' : ''}"><div class="nav__row"><a class="nav__link" href="${n.href}"${cur}>${h('span', n.k, n.vi)}</a><button type="button" class="nav__sub-toggle" aria-expanded="false" aria-label="${t('nav.submenu', 'Mở menu con')}" ${ta([['aria-label', 'nav.submenu', 'Mở menu con']]).replace(/^aria-label="[^"]*" /, '')}>${icon('caret', 'caret')}</button></div>
      <ul class="dropdown">${n.sub.map((s) => `<li><a href="${s[0]}"${page.file === s[0] ? ' aria-current="page"' : ''}>${icon(s[3])}<span class="dd-text">${h('b', s[1], s[2])}${h('small', s[4], s[5])}</span></a></li>`).join('')}</ul></li>`;
  }).join('');
  return `<a class="skip-link" href="#main">${h('span', 'a11y.skip', 'Bỏ qua đến nội dung chính')}</a>
<div class="topbar"><div class="container"><span class="topbar__name">${SITE.nameEn.replace('INDUSTRIAL SOLUTION COMPANY LIMITED', 'Industrial Solution Company Limited')}</span>
<div class="topbar__right"><a class="topbar__link" href="quotation.html">${h('span', 'cta.quote', 'Yêu cầu báo giá')}</a><a class="topbar__link" href="company-profile.html">${h('span', 'nav.profile', 'Hồ sơ năng lực')}</a><a class="topbar__hotline" href="tel:${SITE.tel}">${icon('phone')}${h('span', 'top.hotline', 'Hotline hỗ trợ kỹ thuật:')} <b>${SITE.hotline}</b></a></div></div></div>
<header class="site-header"><div class="container">
<a class="brand" href="index.html"><img src="assets/images/logo/logo-td-tech-dark.png" width="52" height="56" alt="TD TECH"><span class="brand__text">${h('b', 'brand.l1', 'Công ty TNHH Giải pháp Công nghiệp TD TECH')}${h('span', 'brand.l2', 'TD TECH Industrial Solution Co., Ltd')}</span></a>
<nav class="nav" id="siteNav" aria-label="${t('nav.aria', 'Điều hướng chính')}" ${ta([['aria-label', 'nav.aria', 'Điều hướng chính']]).replace(/^aria-label="[^"]*" /, '')}>
<ul class="nav__list">${items}</ul>
<div class="nav__cta"><a class="btn btn--accent btn--sm" href="tel:${SITE.tel}" data-track="call-header">${icon('phone')}${h('span', 'mb.call', 'Gọi điện')}</a><a class="btn btn--zalo btn--sm" href="${SITE.zalo}" target="_blank" rel="noopener" data-track="zalo-header">${icon('chat')}${h('span', 'cta.zalo', 'Nhắn Zalo')}</a></div>
<ul class="drawer-links"><li><a href="quotation.html">${icon('file')}${h('span', 'cta.quote', 'Yêu cầu báo giá')}</a></li><li><a href="company-profile.html">${icon('book')}${h('span', 'nav.profile', 'Hồ sơ năng lực')}</a></li></ul>
<p class="drawer-extra">${h('span', 'top.hotline', 'Hotline hỗ trợ kỹ thuật:')} <a href="tel:${SITE.tel}">${SITE.hotline}</a></p></nav>
${langSwitcher(page)}
<button type="button" class="nav-toggle" aria-expanded="false" aria-controls="siteNav" aria-label="${t('nav.menu', 'Mở menu')}" ${ta([['aria-label', 'nav.menu', 'Mở menu']]).replace(/^aria-label="[^"]*" /, '')}><span></span></button>
</div></header><div class="drawer-backdrop"></div>`;
}

export function footer() {
  return `<footer class="site-footer"><div class="container"><div class="footer__grid">
<div class="footer__col footer__brand"><img src="assets/images/logo/logo-td-tech.png" width="84" height="90" alt="TD TECH" loading="lazy"><b>${SITE.name}</b><p>${SITE.nameEn}</p>
<p>${h('span', 'f.mst', 'Mã số thuế')}: ${SITE.mst}<br>${h('span', 'f.founded', 'Ngày thành lập')}: ${SITE.founded}</p></div>
<div class="footer__col"><h3>${h('span', 'f.contact', 'Thông tin liên hệ')}</h3><ul class="footer__contact">
<li>${icon('pin')}<span><b style="color:#fff">${h('span', 'f.hq', 'Trụ sở')}:</b> ${SITE.hq}</span></li>
<li>${icon('factory')}<span><b style="color:#fff">${h('span', 'f.factory', 'Xưởng sản xuất')}:</b> ${SITE.factory}</span></li>
<li>${icon('phone')}<span>Hotline / Zalo: <a href="tel:${SITE.tel}"><b>${SITE.hotline}</b></a></span></li></ul></div>
<div class="footer__col"><h3>${h('span', 'f.links', 'Liên kết nhanh')}</h3><ul>
<li><a href="index.html">${h('span', 'nav.home', 'Trang chủ')}</a></li><li><a href="about.html">${h('span', 'nav.about', 'Giới thiệu')}</a></li><li><a href="solutions.html">${h('span', 'nav.solutions', 'Lĩnh vực hoạt động')}</a></li><li><a href="projects.html">${h('span', 'nav.projects', 'Dự án tiêu biểu')}</a></li><li><a href="company-profile.html">${h('span', 'nav.profile', 'Hồ sơ năng lực')}</a></li><li><a href="contact.html">${h('span', 'nav.contact', 'Liên hệ')}</a></li><li><a href="quotation.html">${h('span', 'cta.quote', 'Yêu cầu báo giá')}</a></li></ul></div>
<div class="footer__col"><h3>${h('span', 'nav.solutions', 'Lĩnh vực hoạt động')}</h3><ul>
<li><a href="mechanical.html">${h('span', 'nav.mech', 'Cơ khí công nghiệp')}</a></li><li><a href="automation.html">${h('span', 'nav.auto', 'Tự động hóa công nghiệp')}</a></li><li><a href="industrial-equipment.html">${h('span', 'nav.trade', 'Thương mại vật tư và thiết bị')}</a></li></ul>
<div class="footer__cta"><a class="btn btn--accent btn--sm" href="tel:${SITE.tel}">${icon('phone')}${h('span', 'mb.call', 'Gọi điện')} ${SITE.hotline}</a><a class="btn btn--zalo btn--sm" href="${SITE.zalo}" target="_blank" rel="noopener">${icon('chat')}${h('span', 'cta.zalo', 'Nhắn Zalo')}</a><a class="btn btn--outline btn--sm" href="${PDF}" download data-profile-download>${icon('download')}${h('span', 'cta.profile2', 'Tải hồ sơ năng lực')}</a></div></div>
</div>
<div class="footer__bottom"><span>© <span data-year>2026</span> ${SITE.name}. ${h('span', 'f.rights', 'Bảo lưu mọi quyền.')}</span><a href="privacy-policy.html">${h('span', 'f.privacy', 'Chính sách bảo mật')}</a></div>${LOCALES[STATE.lang].status === 'draft' && SHOW_DRAFT_NOTE ? `<p class="footer__draft">${t('lang.draft', 'Bản dịch tham khảo, đang chờ TD TECH duyệt.')}</p>` : ''}</div></footer>
<button type="button" class="to-top" aria-label="${t('f.top', 'Lên đầu trang')}" ${ta([['aria-label', 'f.top', 'Lên đầu trang']]).replace(/^aria-label="[^"]*" /, '')}>${icon('up')}</button>
<div class="float-contact" role="group" aria-label="${t('mb.aria', 'Liên hệ nhanh')}"><a class="float-contact__btn float-contact__btn--call" href="tel:${SITE.tel}" data-track="call-float"><img src="assets/images/floating/float-call-144.webp" alt="" width="56" height="56" decoding="async"><span>${h('span', 'mb.call', 'Gọi điện')} ${SITE.hotline}</span></a><a class="float-contact__btn float-contact__btn--zalo" href="${SITE.zalo}" target="_blank" rel="noopener" data-track="zalo-float"><img src="assets/images/floating/float-zalo-144.webp" alt="" width="56" height="56" decoding="async"><span>${h('span', 'cta.zalo', 'Nhắn Zalo')}</span></a></div>
<div class="mobile-bar" role="navigation" aria-label="${t('mb.aria', 'Liên hệ nhanh')}" ${ta([['aria-label', 'mb.aria', 'Liên hệ nhanh']]).replace(/^aria-label="[^"]*" /, '')}>
<a class="mobile-bar__call" href="tel:${SITE.tel}" data-track="call-mobilebar">${icon('phone')}${h('span', 'mb.call', 'Gọi điện')}</a>
<a class="mobile-bar__zalo" href="${SITE.zalo}" target="_blank" rel="noopener" data-track="zalo-mobilebar">${icon('chat')}${h('span', 'cta.zalo', 'Nhắn Zalo')}</a></div>`;
}

export const sec = (key, vi, en) => `<div class="sec-label"><i class="slashes"></i><b data-i18n="${key}">${t(key, vi)}</b>${en ? `<span>/ ${en}</span>` : ''}</div>`;
export function crumbs(items) { // [[label key, vi, href?]]
  return `<nav class="breadcrumb" aria-label="Breadcrumb"><ol>${items.map(([k, vi, href], i) => i === items.length - 1 ? `<li><span aria-current="page" data-i18n="${k}">${t(k, vi)}</span></li>` : `<li><a href="${href}" data-i18n="${k}">${t(k, vi)}</a></li>`).join('')}</ol></nav>`;
}
export const crumbLd = (items, file) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([k, vi, href], i) => ({ '@type': 'ListItem', position: i + 1, name: t(k, vi), item: href || file })) });

export function pageHero({ items, title, tk, lead, lk, extra = '' }) {
  return `<section class="page-hero"><div class="container">${crumbs(items)}<h1 data-i18n="${tk}">${t(tk, title)}</h1>${lead ? `<p class="lead" data-i18n="${lk}">${t(lk, lead)}</p>` : ''}${extra}</div></section>`;
}

export function ctaBand(key = 'cta.band', title = 'Cần tư vấn giải pháp cho nhà máy của bạn?', desc = 'Gửi yêu cầu hoặc bản vẽ, đội ngũ kỹ thuật TD TECH sẽ phản hồi và đề xuất phương án phù hợp.') {
  return `<section class="section--tight"><div class="container"><div class="cta-band" data-reveal><div><h2 data-i18n="${key}.t">${t(key + '.t', title)}</h2><p data-i18n="${key}.d">${t(key + '.d', desc)}</p></div>
<div class="btn-row"><a class="btn btn--accent" href="quotation.html">${h('span', 'cta.quote', 'Yêu cầu báo giá')}${arrow}</a><a class="btn btn--primary" href="tel:${SITE.tel}">${icon('phone')}${SITE.hotline}</a><a class="btn btn--zalo" href="${SITE.zalo}" target="_blank" rel="noopener">${icon('chat')}${h('span', 'cta.zalo', 'Nhắn Zalo')}</a></div></div></div></section>`;
}

export function profileCta() {
  return `<section class="profile-cta" aria-labelledby="pc-title"><div class="container"><div class="profile-cta__grid">
<div class="book" data-reveal="left"><div class="pbook" role="img" aria-label="${t('pc.mock', 'Bìa và các trang trong Hồ sơ năng lực TD TECH')}"><div class="pbook__open"><img src="assets/images/profile/page-2.webp" width="455" height="643" alt="" loading="lazy"><img src="assets/images/profile/page-3.webp" width="455" height="643" alt="" loading="lazy"></div><div class="pbook__cover"><img src="assets/images/profile/page-1.webp" width="455" height="643" alt="" loading="lazy"></div></div></div>
<div class="profile-cta__row" data-reveal="right"><div><div class="sec-label"><i class="slashes"></i><b data-i18n="pc.label">${t('pc.label', 'COMPANY PROFILE')}</b></div>
<h2 id="pc-title" data-i18n="pc.title">${t('pc.title', 'Tải hồ sơ năng lực<br>công ty TD TECH')}</h2>
<p data-i18n="pc.desc">${t('pc.desc', 'Giới thiệu chi tiết về năng lực nhân sự, xưởng sản xuất, lĩnh vực hoạt động và các dự án tiêu biểu của chúng tôi.')}</p>
<p class="profile-cta__meta"><span>${h('b', 'pc.m.fmt', 'PDF')} · ${h('b', 'pc.m.pages', '8 trang')}</span><span>${h('span', 'pc.m.lang', 'Ngôn ngữ')}: ${h('b', 'pc.m.vi', 'Tiếng Việt')}</span><span>1,2 MB</span></p>
<p class="lang-doc-note" data-profile-note hidden data-i18n="pc.note">${t('pc.note', 'Hiện chỉ có bản Profile tiếng Việt. Bản tiếng Anh / tiếng Nhật sẽ được bổ sung khi có tài liệu chính thức.')}</p></div>
<div class="btn-stack"><a class="btn btn--accent" href="${PDF}" download data-profile-download><span>${icon('download')} ${h('span', 'pc.dl', 'Tải hồ sơ năng lực')}</span><small>(PDF · 1,2 MB)</small></a>
<a class="btn btn--outline" href="company-profile.html"><span>${icon('book')} ${h('span', 'pc.view', 'Xem Profile online')}</span><small>(E-Brochure)</small></a></div></div>
</div></div></section>`;
}

// Rfq form builder. variant: 'compact' (home), 'full' (quotation), 'contact', 'drawing', 'materials'
export function rfqForm(id, opts = {}) {
  const f = (name, key, vi, o = {}) => {
    const rules = [o.req ? 'required' : '', o.rule || ''].filter(Boolean).join(' ');
    const lbl = `<label for="${id}-${name}">${t(key, vi)}${o.req ? ' <span class="req" aria-hidden="true">*</span>' : ''}</label>`.replace('<label ', `<label data-i18n="${key}"${o.req ? ' data-star' : ''} `);
    return null;
  };
  const field = (name, key, vi, { req = false, rule = '', type = 'text', full = false, tag = 'input', auto = '', options = null, ph = '' } = {}) => {
    const rules = [req ? 'required' : '', rule].filter(Boolean).join(' ');
    const label = `<label for="${id}-${name}"><span data-i18n="${key}">${t(key, vi)}</span>${req ? ' <span class="req" aria-hidden="true">*</span>' : ''}</label>`;
    let ctrl;
    const common = `id="${id}-${name}" name="${name}"${req ? ' required' : ''}${auto ? ` autocomplete="${auto}"` : ''}${rules ? ` aria-describedby="${id}-${name}-err"` : ''}`;
    if (tag === 'textarea') ctrl = `<textarea class="textarea" ${common} rows="4"${ph ? ' ' + ta([['placeholder', key + '.ph', ph]]) : ''}></textarea>`;
    else if (tag === 'select') ctrl = `<select class="select" ${common}><option value="">${t('f.choose', '— Chọn —')}</option>${options.map(([k, vi2]) => `<option value="${esc(vi2)}" data-i18n="${k}">${t(k, vi2)}</option>`).join('')}</select>`;
    else ctrl = `<input class="input" type="${type}" ${common}${req && type !== 'checkbox' ? ' aria-required="true"' : ''}>`;
    return `<div class="field${full ? ' full' : ''}" data-rules="${rules}">${label}${ctrl}<span class="field-error" id="${id}-${name}-err"></span></div>`;
  };
  const areaOpts = [['area.mech', 'Cơ khí công nghiệp'], ['area.auto', 'Tự động hóa công nghiệp'], ['area.trade', 'Thương mại vật tư & thiết bị'], ['area.other', 'Khác / Chưa xác định']];
  const v = opts.variant || 'full';
  const parts = [];
  parts.push(field('fullname', 'f.name', 'Họ và tên', { req: true, auto: 'name' }));
  parts.push(field('company', 'f.company', 'Tên doanh nghiệp', { req: v !== 'contact', auto: 'organization' }));
  if (v === 'full') parts.push(field('position', 'f.position', 'Chức vụ', { auto: 'organization-title' }));
  parts.push(field('phone', 'f.phone', 'Số điện thoại', { req: true, rule: 'phone', type: 'tel', auto: 'tel' }));
  parts.push(field('email', 'f.email', 'Email', { req: true, rule: 'email', type: 'email', auto: 'email' }));
  if (v === 'full') parts.push(field('plant', 'f.plant', 'Địa chỉ nhà máy', { full: true }));
  if (v !== 'materials') parts.push(field('area', 'f.area', 'Lĩnh vực quan tâm', { tag: 'select', options: areaOpts, full: v === 'compact' || v === 'contact' || v === 'drawing' ? false : false }));
  if (v === 'full') parts.push(field('scale', 'f.scale', 'Số lượng / quy mô dự kiến'));
  const msgKey = v === 'materials' ? ['f.matlist', 'Danh sách vật tư / thiết bị cần báo giá (tên, mã hiệu, hãng, số lượng)'] : v === 'drawing' ? ['f.drawdesc', 'Mô tả yêu cầu gia công (vật liệu, số lượng, dung sai, tiến độ)'] : ['f.msg', 'Nội dung yêu cầu kỹ thuật'];
  parts.push(field('message', msgKey[0], msgKey[1], { tag: 'textarea', full: true, req: true }));
  parts.push(`<div class="field full" data-file-field><span class="label" data-i18n="f.file">${t('f.file', 'File bản vẽ đính kèm')}</span>
<div class="dropzone" tabindex="0" role="button" aria-label="${t('f.dz.aria', 'Chọn hoặc kéo thả file đính kèm')}" ${ta([['aria-label', 'f.dz.aria', 'Chọn hoặc kéo thả file đính kèm']]).replace(/^aria-label="[^"]*" /, '')}>${icon('download')}<span data-i18n="f.dz">${t('f.dz', 'Kéo thả file vào đây hoặc <b>chọn file</b>')}</span><small data-i18n="f.dz.hint">${t('f.dz.hint', 'PDF, DWG, ZIP · tối đa 25MB mỗi yêu cầu')}</small></div>
<input class="sr-only" type="file" name="attachment" accept=".pdf,.dwg,.zip" multiple tabindex="-1" aria-hidden="true"><div class="file-list" aria-live="polite"></div><span class="field-error"></span></div>`);
  parts.push(`<div class="field full" data-rules="required"><label class="check" for="${id}-consent"><input id="${id}-consent" type="checkbox" name="consent" required aria-describedby="${id}-consent-err"><span><span data-i18n="f.consent">${t('f.consent', 'Tôi đồng ý với')}</span> <a href="privacy-policy.html" style="color:var(--color-primary);text-decoration:underline" data-i18n="f.privacy">${t('f.privacy', 'Chính sách bảo mật')}</a>.</span></label><span class="field-error" id="${id}-consent-err"></span></div>`);
  parts.push(`<div class="full"><div class="form-status" aria-live="polite"></div></div>`);
  parts.push(`<div class="full btn-row" style="align-items:center"><button class="btn btn--accent" type="submit">${icon('paper')}${h('span', opts.submitKey || 'cta.send', opts.submit || 'Gửi yêu cầu báo giá')}</button><p class="form-note" data-i18n="f.note">${t('f.note', 'Biểu mẫu chưa kết nối máy chủ: yêu cầu chỉ được ghi nhận khi hệ thống báo gửi thành công.')}</p></div>`);
  return `<form class="form" data-rfq novalidate id="${id}" aria-label="${esc(opts.aria || 'RFQ')}">${parts.join('')}</form>`;
}

export function head(page) {
  const lang = STATE.lang, L = LOCALES[lang], base = page.file.replace('.html', '');
  const fullTitle = page.title.includes('TD TECH') ? page.title : `${page.title} | TD TECH`;
  const title = t(`meta.${base}.title`, fullTitle);
  const descKey = `meta.${base}.desc`;
  STR[descKey] = page.desc;
  const desc = lang === 'vi' ? page.desc : (TR_ALL[descKey] && TR_ALL[descKey][lang]) || tr(page.desc);
  const ld = [{ '@context': 'https://schema.org', '@type': 'Organization', name: SITE.name, alternateName: SITE.nameEn, taxID: SITE.mst, telephone: '+84972644264', foundingDate: '2026-01-24', slogan: t('brand.slogan', 'Một điểm chạm – Trọn giải pháp.'), address: { '@type': 'PostalAddress', streetAddress: 'Số nhà 30, Xóm Đoàn Kết, Thôn Dương Đanh', addressLocality: 'Xã Gia Lâm', addressRegion: 'Hà Nội', addressCountry: 'VN' } }];
  if (page.file === 'index.html') ld.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'TD TECH', inLanguage: ENABLED.map((l) => l.code) });
  if (page.crumbs) ld.push(crumbLd(page.crumbs, page.file));
  if (page.ld) ld.push(...[].concat(page.ld));
  const img = page.ogImage || 'assets/images/projects/hitachi-rack-coils.webp';
  const noindex = page.noindex || L.status !== 'approved';
  const alt = ENABLED.map((l) => `<link rel="alternate" hreflang="${l.code}" href="${SITE_URL}/${l.dir}${page.file === 'index.html' ? '' : page.file}">`).join('') + `<link rel="alternate" hreflang="x-default" href="${SITE_URL}/${page.file === 'index.html' ? '' : page.file}">`;
  // JS-visible strings (form validation, offline notice …) are embedded: no fetch, no flash, works from file://
  const jsKeys = { ...Object.fromEntries(Object.keys(EXTRA).map((k) => [k, EXTRA[k][lang]])), 'mb.call': t('mb.call', 'Gọi điện'), 'cta.zalo': t('cta.zalo', 'Nhắn Zalo') };
  const altMap = Object.fromEntries(ENABLED.map((l) => [l.code, (lang === 'vi' ? '' : '../') + l.dir + page.file]));
  const altRel = Object.fromEntries(ENABLED.map((l) => [l.code, localeHref(l.code, page.file)]));
  const boot = `window.TDT_PAGE=${JSON.stringify({ lang, root: lang === 'vi' ? '' : '../', alt: altRel })};window.TDT_STRINGS=${JSON.stringify(jsKeys).replace(/</g, '\\u003c')};(function(){try{var d=document.documentElement,s=localStorage.getItem('tdt-lang');if(d.lang==='vi'&&s&&s!=='vi'&&TDT_PAGE.alt[s]&&!/[?&]lang=vi(&|$)/.test(location.search)){location.replace(TDT_PAGE.alt[s]+location.search+location.hash)}else if(d.lang!=='vi'){localStorage.setItem('tdt-lang',d.lang)}}catch(e){}})()`;
  void altMap;
  return `<!DOCTYPE html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<script>document.documentElement.classList.add('js');${boot}</script>
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#071E36">${noindex ? '<meta name="robots" content="noindex,follow">' : ''}${SITE_URL ? `<link rel="canonical" href="${SITE_URL}/${L.dir}${page.file === 'index.html' ? '' : page.file}">${alt}` : ''}
<meta property="og:type" content="website"><meta property="og:site_name" content="TD TECH"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${img}"><meta property="og:locale" content="${L.og}">${ENABLED.filter((l) => l.code !== lang).map((l) => `<meta property="og:locale:alternate" content="${l.og}">`).join('')}
<link rel="icon" type="image/png" href="assets/icons/favicon.png"><link rel="apple-touch-icon" href="assets/icons/favicon.png">
${['400-latin', '400-vietnamese', '700-latin', '700-vietnamese', '800-latin', '800-vietnamese'].map((f) => `<link rel="preload" href="assets/fonts/BeVietnamPro-${f}.woff2" as="font" type="font/woff2" crossorigin>`).join('\n')}
${lang === 'ja' ? ['400', '700'].map((w) => `<link rel="preload" href="assets/fonts/NotoSansJP-${w}-subset.woff2" as="font" type="font/woff2" crossorigin>`).join('\n') : ''}
${page.preload ? `<link rel="preload" as="image" fetchpriority="high" href="${page.preload}"${page.preloadSet ? ` imagesrcset="${page.preloadSet}" imagesizes="${page.preloadSizes || '(max-width:1024px) 100vw, 50vw'}"` : ''}>` : ''}
<link rel="stylesheet" href="assets/css/site.min.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script></head>`;
}

export const ILLUSTRATIONS = 'assets/images/illustrations/';
export const illustrationLabel = (overlay = false) => h('span', 'img.illustration', 'Ảnh minh họa AI', `class="illustration-label${overlay ? ' illustration-label--overlay' : ''}"`);

// [file, object-position]
const PI = 'assets/images/projects/';
export const BANNERS = {
  'about.html': [ILLUSTRATIONS + 'fabrication-workshop-sm.webp', 'center'],
  'solutions.html': [PI + 'hitachi-rack-frame-sm.webp', 'center 40%'],
  'mechanical.html': [PI + 'hitachi-rack-coils-sm.webp', 'center'],
  'automation.html': [ILLUSTRATIONS + 'automation-line-sm.webp', 'center'],
  'industrial-equipment.html': [ILLUSTRATIONS + 'industrial-components-sm.webp', 'center'],
  'projects.html': [PI + 'suntory-rack-sm.webp', 'center'],
  'contact.html': [ILLUSTRATIONS + 'engineering-consultation-sm.webp', 'center'],
  'quotation.html': [ILLUSTRATIONS + 'engineering-consultation-sm.webp', 'center']
};
export function render(page, body) {
  return localize(renderRaw(page, body));
}
function renderRaw(page, body) {
  const bn = page.banner || BANNERS[page.file];
  if (bn) {
    const [image, position] = bn;
    const label = image.startsWith(ILLUSTRATIONS) ? illustrationLabel(true) : '';
    body = body.replace('<section class="page-hero">', `<section class="page-hero has-banner"><div class="page-hero__art" aria-hidden="true"><img class="page-hero__img" src="${image}" alt="" width="640" height="480" loading="eager" decoding="async" fetchpriority="low" style="object-position:${position}"></div>${label}`);
  }
  t(`meta.${page.file.replace('.html', '')}.title`, page.title.includes('TD TECH') ? page.title : `${page.title} | TD TECH`);
  const scripts = ['config', 'rfq-service', 'i18n', 'language-switcher', 'main', 'navigation', 'animations', ...(page.scripts || [])];
  return `${head(page)}
<body data-page="${page.file.replace('.html', '')}">
${header(page)}
<main id="main">
${body}
</main>
${footer()}
${scripts.map((s) => `<script src="assets/js/${s}.js" defer></script>`).join('\n')}
</body></html>
`;
}

// Post-process a generated page for a non-default locale: translate unkeyed attribute text (alt, aria-label …) by dictionary,
// then re-root every local asset path (pages live one folder deeper: en/, ja/).
const unesc = (x) => x.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
function localize(html) {
  if (STATE.lang !== 'vi') html = translateHtml(html);
  return html.replace(/\{\{LN:(\w+)\}\}/g, (m, c) => LOCALES[c].label); // language names are always shown in their own language
}
function translateHtml(html) {
  // text nodes (outside <script>) that are still Vietnamese: translate by dictionary, keep surrounding whitespace
  html = html.replace(/(<script[\s\S]*?<\/script>)|>([^<>]+)(?=<)/g, (m, sc, txt) => {
    if (sc || !VI_RE.test(txt)) return m;
    const lead = txt.match(/^\s*/)[0], trail = txt.match(/\s*$/)[0], core = unesc(txt.trim());
    const out = tr(core);
    return out === core ? m : `>${lead}${esc(out)}${trail}`;
  });
  html = html.replace(/\b(alt|aria-label|title|placeholder|data-alt|data-cap)="([^"]*)"/g, (m, a, v) => (VI_RE.test(v) ? `${a}="${esc(tr(unesc(v)))}"` : m));
  return html.replace(/(["'(]|, )assets\//g, '$1../assets/');
}
