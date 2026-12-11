import { DATA, t, tr, h, icon, sec, SITE, pageHero, ctaBand, esc, illustrationLabel } from './lib.mjs';
import { projectCard } from './pages-home.mjs';

const home = [['nav.home', 'Trang chủ', 'index.html']];
const proj = [...home, ['nav.projects', 'Dự án tiêu biểu', 'projects.html']];

export function projectsList() {
  const page = { file: 'projects.html', nav: 'projects', title: 'Dự án tiêu biểu – Yamaha, Hitachi, Darfon, Suntory, Sumitomo, Stanley', desc: '7 dự án tiêu biểu TD TECH đã triển khai cho Yamaha, Hitachi, Darfon, Suntory, Sumitomo, Stanley: lọc bụi, bàn nâng, giá kệ kho, băng tải, hàng rào, xe đẩy.', crumbs: [...home, ['nav.projects', 'Dự án tiêu biểu']], scripts: ['projects'] };
  const filters = [['all', 'Tất cả', 'flt.all'], ['mechanical', 'Cơ khí', 'flt.mech'], ['automation', 'Tự động hóa', 'flt.auto']];
  const body = `${pageHero({ items: [...home, ['nav.projects', 'Dự án tiêu biểu']], title: 'Dự án tiêu biểu', tk: 'pj.h1', lead: 'Năng lực triển khai được khẳng định qua các dự án đáp ứng tiêu chuẩn khắt khe về kỹ thuật, tiến độ và an toàn của tập đoàn sản xuất đa quốc gia.', lk: 'pj.lead' })}
<section class="section"><div class="container"><div class="filter-bar"><div class="tabs" role="group" aria-label="${t('pj.filter', 'Lọc theo lĩnh vực')}" style="margin:0">${filters.map(([k, vi, key], i) => `<button type="button" class="tab" data-filter="${k}" aria-pressed="${i === 0}" data-i18n="${key}">${t(key, vi)}</button>`).join('')}</div>
<div class="search">${icon('search')}<label class="sr-only" for="pjSearch">${t('pj.search', 'Tìm theo tên dự án hoặc khách hàng')}</label><input id="pjSearch" class="input" type="search" data-search placeholder="${t('pj.search', 'Tìm theo tên dự án hoặc khách hàng')}" data-i18n-attr="placeholder:pj.search" autocomplete="off"></div></div>
<p class="form-note" style="margin:-10px 0 18px" aria-live="polite"><b data-count-result>${DATA.projects.length}</b> <span data-i18n="pj.results">${t('pj.results', 'dự án')}</span></p>
<h2 class="sr-only" data-i18n="pj.list">${t('pj.list', 'Danh sách dự án')}</h2>
<div class="proj-grid" data-project-grid>${[...DATA.projects.filter((x) => x.slug === 'hitachi'), ...DATA.projects.filter((x) => x.slug !== 'hitachi')].map((x, i, arr) => projectCard(x, { feature: i === 0, wide: i === arr.length - 1 })).join('')}</div>
<div class="empty-state" data-empty hidden><p data-i18n="pj.empty">${t('pj.empty', 'Không tìm thấy dự án phù hợp.')}</p><button type="button" class="btn btn--ghost btn--sm" data-reset>${h('span', 'pj.reset', 'Xóa bộ lọc')}</button></div></div></section>
${ctaBand('cta.similar', 'Bạn có dự án tương tự?', 'Gửi yêu cầu để TD TECH khảo sát và đề xuất giải pháp phù hợp với nhà máy của bạn.')}`;
  return { page, body };
}

export function projectDetail(p) {
  const crumbs = [...proj, ['proj.' + p.slug + '.title', p.title]];
  const page = { file: p.file, nav: 'projects', title: `${p.client} – ${p.title}`, desc: p.summary, crumbs, scripts: ['gallery'], ogImage: p.illustration ? 'assets/images/logo/logo-td-tech.png' : p.cover };
  const others = DATA.projects.filter((x) => x.slug !== p.slug && x.cats.some((c) => p.cats.includes(c))).slice(0, 3);
  const gallery = p.gallery.length
    ? `<div class="content-block" data-reveal><h2><i class="slashes"></i>${h('span', 'pd.gal', 'Hình ảnh thực tế')}</h2><div class="gallery" data-gallery>${p.gallery.map((x) => `<button type="button" data-src="${x.src}" data-alt="${esc(tr(x.alt))}" data-cap="${esc(tr(x.cap))}" aria-label="${esc(tr(x.alt))}"><img src="${x.src}" width="${p.w}" height="${p.h}" alt="${esc(tr(x.alt))}" loading="lazy"></button>`).join('')}</div></div>`
    : '';
  const coverSrcset = p.illustration ? ` srcset="${p.thumb} 640w, ${p.cover} ${p.w}w" sizes="(max-width: 860px) 100vw, 65vw"` : '';
  const facts = `<ul class="facts" data-reveal>${p.specs.filter(([k]) => !['Khách hàng', 'Nhóm giải pháp'].includes(k)).slice(0, 3).map(([k, v]) => `<li><small>${tr(k)}</small><b>${tr(v)}</b></li>`).join('')}</ul>`;
  const body = `${pageHero({ items: crumbs, title: p.title, tk: 'proj.' + p.slug + '.title', lead: `${p.client} · ${p.area}`, lk: 'pd.sub.' + p.slug })}
<section class="section"><div class="container"><div class="proj-layout"><div>
<div class="proj-hero-img${p.illustration ? ' proj-hero-img--illustration' : ''}" data-reveal><img src="${p.cover}"${coverSrcset} width="${p.w}" height="${p.h}" alt="${esc(tr(p.alt || p.gallery[0]?.alt || p.title))}" style="object-position:${p.pos}" fetchpriority="high">${p.illustration ? illustrationLabel(true) : ''}</div>
${facts}
<div class="content-block" style="margin-top:34px" data-reveal><h2><i class="slashes"></i>${h('span', 'pd.req', 'Yêu cầu kỹ thuật')}</h2><p>${tr(p.requirement)}</p></div>
<div class="content-block" data-reveal><h2><i class="slashes"></i>${h('span', 'pd.sol', 'Giải pháp TD TECH triển khai')}</h2><p>${tr(p.summary)}</p><p style="margin-top:10px">${tr(p.solution)}</p></div>
${gallery}
<div class="content-block" data-reveal><h2><i class="slashes"></i>${h('span', 'pd.res', 'Kết quả được ghi nhận trong tài liệu')}</h2><p>${tr(p.result)}</p></div></div>
<aside class="proj-side"><div class="spec-card" data-reveal><h2>${h('span', 'pd.spec', 'Thông tin & thông số dự án')}</h2><dl>${p.specs.map(([k, v]) => `<div><dt>${tr(k)}</dt><dd>${tr(v)}</dd></div>`).join('')}</dl></div>
<div class="cta-band" style="padding:22px;flex-direction:column;align-items:flex-start" data-reveal><h2 style="font-size:19px">${h('span', 'pd.cta', 'Tư vấn dự án tương tự')}</h2><a class="btn btn--accent btn--block" href="tel:${SITE.tel}" data-track="call-project">${icon('phone')}${h('span', 'mb.call', 'Gọi điện')} ${SITE.hotline}</a><a class="btn btn--zalo btn--block" href="${SITE.zalo}" target="_blank" rel="noopener" data-track="zalo-project">${icon('chat')}${h('span', 'cta.zalo', 'Nhắn Zalo')}</a><a class="btn btn--outline btn--block" href="quotation.html">${h('span', 'cta.quote', 'Yêu cầu báo giá')}</a></div></aside></div></div></section>
<section class="section section--alt"><div class="container"><div class="sec-head"><div>${sec('rel.label', 'DỰ ÁN LIÊN QUAN', 'RELATED PROJECTS')}<h2 class="sec-title" data-i18n="rel.title">${t('rel.title', 'Dự án đã triển khai')}</h2></div><a class="link-arrow" href="projects.html">${h('span', 'cta.allProjects', 'Xem tất cả dự án')}${icon('arrow')}</a></div><div class="cols-3 keep2">${others.map((x) => projectCard(x)).join('')}</div></div></section>
${ctaBand('cta.similar', 'Bạn có dự án tương tự?', 'Gửi yêu cầu để TD TECH khảo sát và đề xuất giải pháp phù hợp với nhà máy của bạn.')}`;
  return { page, body };
}
