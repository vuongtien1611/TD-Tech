import { DATA, STATE, t, tr, h, icon, ib, arrow, sec, SITE, PDF, profileCta, rfqForm, ILLUSTRATIONS, illustrationLabel } from './lib.mjs';

export const projectCard = (p, { feature = false, compact = false, wide = false } = {}) => {
  const cls = 'card proj-card' + (feature ? ' proj-card--feature' : '') + (compact ? ' proj-card--compact' : '') + (wide ? ' proj-card--wide' : '');
  const media = `<a class="media" href="${p.file}" tabindex="-1" aria-hidden="true"><img src="${feature ? p.cover : p.thumb}" width="${feature ? p.w : 640}" height="${feature ? p.h : Math.round(640 * p.h / p.w)}" alt="" loading="lazy" style="object-position:${p.pos}"></a>`;
  return `<article class="${cls}" data-reveal data-cats="${p.cats.join(' ')}" data-text="${(p.client + ' ' + tr(p.title) + ' ' + tr(p.area)).replace(/"/g, '')}">
${media}<span class="proj-card__client">${p.client}</span>
<div class="proj-card__body"><span class="tag">${h('span', 'area.' + p.slug, p.area)}</span><h3><a href="${p.file}">${h('span', 'proj.' + p.slug + '.title', p.title)}</a></h3>
${p.illustration ? illustrationLabel() : ''}
<p class="proj-card__spec"><b>${h('span', 'proj.spec', 'Thông số')}:</b> ${h('span', 'proj.' + p.slug + '.hl', p.highlight)}</p>
<div class="proj-card__foot"><a class="link-arrow" href="${p.file}">${h('span', 'cta.detail', 'Xem chi tiết')}<span class="sr-only"> – ${p.client}: ${tr(p.title)}</span>${icon('arrow')}</a></div></div></article>`;
};

export function home() {
  const page = { file: 'index.html', nav: 'home', title: 'TD TECH – Giải pháp công nghiệp toàn diện: Cơ khí, Tự động hóa, Thương mại thiết bị', desc: 'TD TECH cung cấp giải pháp cơ khí chính xác, tự động hóa công nghiệp và thương mại vật tư thiết bị cho nhà máy và doanh nghiệp FDI. Một điểm chạm – Trọn giải pháp.', scripts: ['hero-slider', 'projects', 'profile', 'quotation'], preload: 'assets/images/banners/hero-1.webp', preloadSet: 'assets/images/banners/hero-1-sm.webp 800w, assets/images/banners/hero-1-md.webp 1280w, assets/images/banners/hero-1.webp 1920w', preloadSizes: 'max(100vw, 230svh)' };
  const I = 'assets/images/projects/';

  const B = 'assets/images/banners/';
  const slides = [1, 2, 3].map((n, i) => `<div class="hero-slide${i === 0 ? ' is-active' : ''}" data-slide${i ? ' aria-hidden="true"' : ''}><img src="${B}hero-${n}.webp" srcset="${B}hero-${n}-sm.webp 800w, ${B}hero-${n}-md.webp 1280w, ${B}hero-${n}.webp 1920w" sizes="max(100vw, 230svh)" width="1920" height="${n === 1 ? 839 : 823}" alt="" ${i === 0 ? 'fetchpriority="high"' : 'loading="eager" decoding="async"'}></div>`).join('');
  const hero = `<section class="hero hero--slider" aria-roledescription="carousel" aria-label="${t('hero.label', 'Ảnh nhà máy và công trình của TD TECH')}" data-hero-slider>
<div class="hero-slider__slides" aria-live="off">${slides}</div>
<div class="hero-slider__shade" aria-hidden="true"></div>
<div class="container hero__wrap"><div class="hero__content">
<h1 id="hero-title">${h('span', 'hero1.t1', 'Giải pháp công nghiệp')}<em data-i18n="hero1.t2">${t('hero1.t2', 'toàn diện')}</em></h1>
${h('p', 'brand.slogan', 'Một điểm chạm – Trọn giải pháp.', 'class="hero__slogan"')}
<p class="hero__desc" data-i18n="hero.desc">${t('hero.desc', 'Cơ khí chính xác, tự động hóa công nghiệp và thương mại thiết bị cho nhà máy trong nước và doanh nghiệp FDI.')}</p>
<div class="btn-row hero__cta"><a class="btn btn--accent btn--lg" href="tel:${SITE.tel}" data-track="call-hero">${icon('phone')}<span><small>${t('rfq.call', 'Gọi ngay')}</small>${SITE.hotline}</span></a><a class="btn btn--zalo btn--lg" href="${SITE.zalo}" target="_blank" rel="noopener" data-track="zalo-hero">${icon('chat')}<span><small>${t('cta.zalo', 'Nhắn Zalo')}</small>${SITE.hotline}</span></a></div>
<p class="hero__links"><a href="${PDF}" download data-profile-download>${icon('download')}${h('span', 'cta.profile2', 'Tải hồ sơ năng lực')}</a><a href="projects.html">${h('span', 'cta.viewProjects', 'Xem dự án tiêu biểu')}${icon('arrow')}</a></p></div></div>
<button type="button" class="hero-nav hero-nav--prev" data-hs-prev aria-label="${t('hero.prev', 'Slide trước')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
<button type="button" class="hero-nav hero-nav--next" data-hs-next aria-label="${t('hero.next', 'Slide sau')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
<div class="hero-ctrl"><button type="button" class="hero-pause" data-hs-pause aria-label="${t('hero.pause', 'Tạm dừng chuyển slide')}" data-l-pause="${t('hero.pause', 'Tạm dừng chuyển slide')}" data-l-play="${t('hero.play', 'Tiếp tục chuyển slide')}"><svg class="i-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg><svg class="i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg></button>
<div class="hero-dots">${[1, 2, 3].map((n, i) => `<button type="button" data-hs-dot="${i}" aria-label="${t('hero.go', 'Slide')} ${n}"${i === 0 ? ' aria-current="true"' : ''}><i></i></button>`).join('')}</div></div>
</section>`;

  const stat = (ic, num, unit, vi, k, sub) => `<div class="stat">${ib(ic)}<div><div class="stat__num">${num}</div></div><div class="stat__text">${h('b', k, vi)}<span>${STATE.lang === 'vi' ? sub : ''}</span></div></div>`;
  const about = `<section class="section--tight"><div class="container"><div class="about-home">
<div class="about-home__body" data-reveal="left">${sec('about.label', 'VỀ CHÚNG TÔI', 'ABOUT TD TECH')}
<h2 class="sec-title" data-i18n="about.name">${t('about.name', 'CÔNG TY TNHH GIẢI PHÁP<br>CÔNG NGHIỆP TD TECH')}</h2>
<p style="margin-top:14px" data-i18n="about.p">${t('about.p', 'TD TECH là đơn vị cung cấp giải pháp công nghiệp toàn diện trong các lĩnh vực Cơ khí chính xác, Tự động hóa công nghiệp và Thương mại thiết bị. Chúng tôi đồng hành cùng các nhà máy, doanh nghiệp FDI trong việc thiết kế – chế tạo – lắp đặt – tích hợp hệ thống, đáp ứng yêu cầu về chất lượng, tiến độ và hiệu quả vận hành.')}</p>
<p style="margin-top:18px"><a class="link-arrow" href="about.html">${h('span', 'about.more', 'Tìm hiểu thêm về TD TECH')}${icon('arrow')}</a></p></div>
<div class="about-home__media" data-reveal="zoom"><img src="${ILLUSTRATIONS}fabrication-workshop.webp" srcset="${ILLUSTRATIONS}fabrication-workshop-sm.webp 640w, ${ILLUSTRATIONS}fabrication-workshop.webp 1200w" sizes="(max-width: 860px) 100vw, 50vw" width="1200" height="900" alt="Không gian xưởng gia công cơ khí với bàn thao tác và máy gia công" loading="lazy"><img class="about-home__inset" src="${I}hitachi-steel-pallet-sm.webp" width="640" height="480" alt="Pallet thép gia công hàng loạt tại xưởng TD TECH" loading="lazy">${illustrationLabel(true)}</div>
</div>
<div class="stats-grid stats-row" data-reveal>
${stat('layers', '<span data-count="3" data-pad>03</span>', '', 'Lĩnh vực mũi nhọn', 'stat.areas', 'Core Business Areas')}
${stat('users', '<span data-count="21">21</span>', '', 'Nhân sự kỹ thuật trực tiếp', 'stat.staff', 'Technical Staff')}
${stat('shield', '12–24<small data-i18n="unit.month">' + t('unit.month', 'tháng') + '</small>', '', 'Bảo hành kỹ thuật', 'stat.warranty', 'Technical Warranty')}
${stat('headset', '24/7', '', 'Hỗ trợ kỹ thuật', 'stat.support', 'Technical Support')}</div></div></section>`;

  const biz = (n, img, alt, ic, k, title, items, href, pos = 'center') => `<article class="biz biz--v2" data-reveal style="--d:${(n - 1) * 0.08}s"><a class="biz__link" href="${href}" aria-label="${title}"></a><img class="biz__img" src="${img}" width="640" height="480" alt="${alt}" loading="lazy" style="object-position:${pos}">${img.startsWith(ILLUSTRATIONS) ? illustrationLabel(true) : ''}
<div class="biz__no" aria-hidden="true">0${n}</div><div class="biz__content"><span class="biz__ic">${icon(ic)}</span>${h('h3', k, title)}<ul class="biz__list">${items.map((x, i) => `<li data-i18n="${k}.i${i + 1}">${t(k + '.i' + (i + 1), x)}</li>`).join('')}</ul><span class="biz__more">${h('span', 'cta.explore', 'Khám phá giải pháp')}${icon('arrow')}</span></div></article>`;
  const bizSec = `<section class="section section--alt section--blueprint"><div class="container"><div class="sec-head"><div>${sec('biz.label', 'LĨNH VỰC HOẠT ĐỘNG', 'OUR BUSINESS AREAS')}<h2 class="sec-title" data-i18n="biz.title">${t('biz.title', '3 giải pháp chủ lực cho nhà máy hiện đại')}</h2></div><a class="link-arrow" href="solutions.html">${h('span', 'cta.allSolutions', 'Xem tất cả lĩnh vực')}${icon('arrow')}</a></div>
<div class="biz-grid">${biz(1, I + 'hitachi-rack-frame.webp', 'Kết cấu thép giá kệ kho chịu tải nặng', 'gear', 'biz.mech', 'Giải pháp cơ khí công nghiệp', ['Giá kệ kho và kết cấu chịu tải nặng', 'Hệ thống băng tải', 'Thiết bị nâng hạ', 'Hệ thống lọc bụi, xử lý khí thải', 'Jig gá, bàn thao tác, xe đẩy công nghiệp'], 'mechanical.html', 'center 30%')}
${biz(2, ILLUSTRATIONS + 'automation-line-sm.webp', 'Dây chuyền tự động với băng tải và màn hình điều khiển', 'robot', 'biz.auto', 'Giải pháp tự động hóa công nghiệp', ['Tủ điện điều khiển', 'Lập trình PLC, HMI, SCADA', 'Tích hợp hệ thống điều khiển', 'Cải tiến và nâng cấp máy', 'Chế tạo máy tự động theo yêu cầu'], 'automation.html')}
${biz(3, ILLUSTRATIONS + 'industrial-components-sm.webp', 'Các mô-đun PLC, cảm biến và linh kiện khí nén công nghiệp', 'boxes', 'biz.trade', 'Thương mại vật tư và thiết bị công nghiệp', ['Thiết bị điện và tự động hóa', 'Thiết bị khí nén', 'Thiết bị thủy lực', 'Vật tư cơ khí', 'Vật tư tiêu hao nhà máy MRO'], 'industrial-equipment.html')}</div></div></section>`;

  const tabs = [['all', 'Tất cả'], ['conveyor', 'Băng tải & nâng hạ'], ['rack', 'Giá kệ & pallet'], ['electric', 'Điện – tự động hóa'], ['support', 'Phụ trợ & môi trường']];
  const prodSec = `<section class="section"><div class="container"><div class="sec-head"><div>${sec('prod.label', 'GIẢI PHÁP & SẢN PHẨM TIÊU BIỂU', 'FEATURED SOLUTIONS')}<h2 class="sec-title" data-i18n="prod.title">${t('prod.title', 'Hạng mục TD TECH chế tạo và triển khai')}</h2></div></div>
<div class="tabs" role="tablist" data-prod-tabs aria-label="${t('prod.tabs', 'Danh mục giải pháp')}">${tabs.map(([k, vi], i) => `<button class="tab" role="tab" type="button" data-tab="${k}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-i18n="prod.tab.${k}">${t('prod.tab.' + k, vi)}</button>`).join('')}</div>
<div class="cols-4 keep2">${DATA.products.map((p) => `<article class="card prod" data-prod="${p.tab}" data-reveal><div class="media ratio-4-3"><img src="${p.img}" width="640" height="480" alt="${p.alt}" loading="lazy">${p.illustration ? illustrationLabel(true) : ''}</div><div class="prod__body">${h('h3', 'prod.' + p.id + '.n', p.name)}${h('p', 'prod.' + p.id + '.d', p.desc)}<a class="link-arrow" href="quotation.html">${h('span', 'cta.contactQuote', 'Liên hệ báo giá')}${icon('arrow')}</a></div></article>`).join('')}</div></div></section>`;

  const team = [['03', 3, 'Kỹ sư cơ khí', 'team.mech'], ['02', 2, 'Kỹ sư tự động hóa', 'team.auto'], ['01', 1, 'Kỹ sư điện công nghiệp', 'team.elec'], ['15', 15, 'Thợ sản xuất và thi công', 'team.worker']];
  const equip = ['Máy tiện vạn năng', 'Máy phay đứng', 'Máy khoan bàn', 'Máy cắt kim loại', 'Hệ thống hàn TIG/MIG/Que', 'Thiết bị nâng hạ và đo kiểm'];
  const capSec = `<section class="section section--dark"><div class="cap__bg" aria-hidden="true"></div><div class="container"><div class="cap">
<div data-reveal="left">${sec('cap.label', 'NĂNG LỰC SẢN XUẤT', 'MANUFACTURING CAPABILITY')}<h2 class="sec-title" data-i18n="cap.title">${t('cap.title', 'Làm chủ công nghệ – Chủ động sản xuất')}</h2>
<p class="sec-desc" data-i18n="cap.desc">${t('cap.desc', 'Xưởng sản xuất riêng tại Thuận An, Hà Nội cùng đội ngũ 21 nhân sự kỹ thuật trực tiếp giúp TD TECH chủ động tiến độ và chất lượng.')}</p>
<div class="team">${team.map(([s, n, vi, k]) => `<div class="team__item"><b data-count="${n}" data-pad>${s}</b>${h('span', k, vi)}</div>`).join('')}</div>
<ul class="cap__list">${equip.map((e, i) => `<li data-i18n="cap.eq${i + 1}">${t('cap.eq' + (i + 1), e)}</li>`).join('')}</ul>
<p style="margin-top:22px"><a class="btn btn--accent" href="about.html#nang-luc">${h('span', 'cap.more', 'Xem năng lực chi tiết')}${arrow}</a></p></div>
<div class="cap__photos" data-reveal="right"><figure><img src="${I}sumitomo-fence.webp" width="1024" height="768" alt="Hàng rào an toàn bọc màng co tại xưởng TD TECH" loading="lazy"><figcaption>${h('span', 'cap.f1', 'Gia công, kiểm định QC và đóng gói tại xưởng cơ khí TD TECH')}</figcaption></figure>
<figure><img src="${I}hitachi-steel-pallet-sm.webp" width="640" height="480" alt="Pallet thép gia công hàng loạt tại xưởng" loading="lazy"><figcaption>${h('span', 'cap.f2', 'Gia công hàng loạt pallet thép')}</figcaption></figure>
<figure><img src="${I}control-cabinets-qc-sm.webp" width="480" height="640" alt="Tủ điện lắp ráp, kiểm tra QC tại xưởng" loading="lazy" style="object-position:center 30%"><figcaption>${h('span', 'cap.f3', 'Lắp ráp và QC tủ điện trước khi xuất xưởng')}</figcaption></figure></div>
</div></div></section>`;

  const pick = (s) => DATA.projects.find((p) => p.slug === s);
  const feat = pick('hitachi');
  const side = ['yamaha-dust-collector', 'darfon', 'suntory'].map(pick);
  const projSec = `<section class="section"><div class="container"><div class="sec-head"><div>${sec('proj.label', 'DỰ ÁN TIÊU BIỂU', 'FEATURED PROJECTS')}<h2 class="sec-title" data-i18n="proj.title">${t('proj.title', 'Dự án đã triển khai cho tập đoàn đa quốc gia')}</h2></div><a class="link-arrow" href="projects.html">${h('span', 'cta.allProjects', 'Xem tất cả dự án')}${icon('arrow')}</a></div>
<div class="pf"><div class="pf__main">${projectCard(feat, { feature: true })}</div><div class="pf__side">${side.map((p) => projectCard(p, { compact: true })).join('')}</div></div></div></section>`;

  const why = [['layers', 'Giải pháp đồng bộ trọn gói', 'Từ tư vấn thiết kế, cung ứng vật tư, gia công cơ khí đến đấu nối tủ điện, lập trình và chạy thử bàn giao.'], ['factory', 'Xưởng sản xuất riêng', 'Xưởng tại Thuận An, Hà Nội giúp chủ động tiến độ, kiểm soát chất lượng gia công và chi phí.'], ['shield', 'Chuẩn xác và an toàn', 'Tuân thủ tiêu chuẩn kỹ thuật, dung sai cơ khí và quy định an toàn lao động (HSE) tại nhà máy.'], ['ruler', 'Thiết kế theo yêu cầu', 'Thiết kế 2D/3D (AutoCAD, SolidWorks), bóc tách bản vẽ và gia công theo yêu cầu riêng của khách hàng.'], ['chip', 'Cung ứng thiết bị chính hãng', 'PLC, biến tần, servo, cảm biến, thiết bị khí nén… bảo đảm tính tương thích cho dây chuyền.'], ['headset', 'Hỗ trợ kỹ thuật 24/7', 'Phản hồi nhanh, hỗ trợ xử lý sự cố 24/7 và bảo hành kỹ thuật 12–24 tháng.']];
  const whySec = `<section class="section section--alt"><div class="container"><div class="sec-head sec-head--center"><div>${sec('why.label', 'VÌ SAO CHỌN TD TECH', 'WHY TD TECH')}<h2 class="sec-title" data-i18n="why.title">${t('why.title', 'Tại sao lựa chọn TD TECH?')}</h2></div></div>
<div class="cols-3 keep2">${why.map(([ic, vi, d], i) => `<article class="why" data-reveal style="--d:${i * 0.06}s"><span class="why__n" aria-hidden="true">0${i + 1}</span>${ib(ic)}${h('h3', 'why.' + i + '.t', vi)}${h('p', 'why.' + i + '.d', d)}</article>`).join('')}</div></div></section>`;

  const steps = [['search', 'Khảo sát thực tế', 'Đo đạc mặt bằng, kiểm tra thông số kỹ thuật hiện trạng tại nhà máy.'], ['ruler', 'Thiết kế giải pháp', 'Đề xuất phương án tối ưu kết hợp cơ khí, tự động hóa và thiết bị đi kèm.'], ['file', 'Báo giá & ký hợp đồng', 'Minh bạch thông số, chứng từ CO/CQ và cam kết tiến độ giao hàng.'], ['wrench', 'Gia công & kiểm định QC', 'Sản xuất cơ khí, lắp ráp tủ điện và kiểm định nghiêm ngặt tại xưởng Thuận An.'], ['truck', 'Lắp đặt & chạy thử', 'Thi công an toàn (HSE) tại nhà máy, chạy thử có tải, đào tạo vận hành.'], ['headset', 'Bảo hành & hỗ trợ kỹ thuật', 'Bảo hành kỹ thuật 12–24 tháng, cung ứng linh kiện thay thế kịp thời.']];
  const procSec = `<section class="section"><div class="container"><div class="sec-head sec-head--center"><div>${sec('proc.label', 'QUY TRÌNH TRIỂN KHAI', 'PROJECT WORKFLOW')}<h2 class="sec-title" data-i18n="proc.title">${t('proc.title', 'Quy trình triển khai dự án khép kín')}</h2></div></div>
<ol class="process"><li class="process__rail" aria-hidden="true"><i class="timeline-line"></i></li>${steps.map(([ic, vi, d], i) => `<li class="step" style="--i:${i}"><span class="step__no">${i + 1}</span>${ib(ic)}${h('h3', 'step.' + i + '.t', vi)}${h('p', 'step.' + i + '.d', d)}</li>`).join('')}</ol></div></section>`;

  const partnerCards = DATA.partners.map(({ name, logo, showName }) => `<li class="partner${showName ? ' partner--mark' : ''}" data-reveal>
<img class="partner__logo" src="assets/images/partners/${logo}" width="${showName ? 96 : 320}" height="${showName ? 72 : 120}" alt="${showName ? '' : name}" loading="lazy" decoding="async">${showName ? `<span class="partner__name">${name}</span>` : ''}
</li>`).join('');
  const partSec = `<section class="section section--tight section--alt partners-sec"><div class="container"><div class="sec-head sec-head--center"><div>${sec('part.label', 'ĐỐI TÁC & KHÁCH HÀNG', 'OUR PARTNERS & CLIENTS')}<h2 class="sec-title" data-i18n="part.title">${t('part.title', 'Đồng hành cùng các tập đoàn hàng đầu')}</h2></div></div>
<ul class="partner-grid" aria-label="${t('part.aria', 'Khách hàng')}">${partnerCards}</ul>
<p class="form-note center" style="margin-top:18px" data-i18n="part.note">${t('part.note', 'Khách hàng được ghi nhận trong hồ sơ năng lực TD TECH.')}</p></div></section>`;

  const rfqSec = `<section class="section section--rfq" id="bao-gia"><div class="container"><div class="rfq">
<div class="rfq__left" data-reveal="left">${sec('rfq.label', 'YÊU CẦU BÁO GIÁ', 'REQUEST FOR QUOTATION')}<h2 data-i18n="rfq.title">${t('rfq.title', 'Gửi yêu cầu báo giá')}</h2>
<p data-i18n="rfq.desc">${t('rfq.desc', 'Vui lòng cung cấp thông tin nhu cầu kỹ thuật, đội ngũ TD TECH sẽ liên hệ tư vấn và gửi báo giá chi tiết trong thời gian sớm nhất.')}</p>
<figure class="rfq__eng"><img src="${ILLUSTRATIONS}engineering-consultation-sm.webp" width="640" height="480" alt="Trao đổi về bản vẽ kỹ thuật và mẫu gia công" loading="lazy"><figcaption>${illustrationLabel()}</figcaption></figure>
<div class="btn-row"><a class="btn btn--accent" href="tel:${SITE.tel}" data-track="call-rfq">${icon('phone')}<span><small>${t('rfq.call', 'Gọi ngay')}</small>${SITE.hotline}</span></a><a class="btn btn--zalo" href="${SITE.zalo}" target="_blank" rel="noopener" data-track="zalo-rfq">${icon('chat')}<span><small>${t('rfq.zalo', 'Nhắn Zalo')}</small>${SITE.hotline}</span></a></div></div>
<div class="form-panel" data-reveal="right">${rfqForm('home-rfq', { variant: 'compact', aria: 'Yêu cầu báo giá' })}</div></div></div></section>`;

  return { page, parts: { whySec, procSec, partSec, steps }, body: [hero, bizSec, projSec, about, prodSec, capSec, whySec, procSec, partSec, profileCta(), rfqSec].join('\n') };
}
