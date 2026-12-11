# Design System – TD TECH

**Phong cách:** *Premium Industrial Engineering* – Japanese industrial corporate × European engineering × modern manufacturing (không phải SaaS/landing bán hàng). Bám ảnh giao diện tham chiếu: topbar/hero navy, vạch chéo cam–xanh, card trắng bo 4–8px, họa tiết blueprint/mạch điện từ logo.

## Màu (CSS variables – `assets/css/variables.css`)
`--color-primary #0066B3` · `--color-primary-dark #003F73` · `--color-navy #071E36` · `--color-cyan #00A8E8` · `--color-accent #FF7900` (chỉ CTA, số liệu, đường trang trí) · `--color-background #F5F8FC` · `--color-border #E2E8F0` · `--color-text #172033` · `--color-text-muted #64748B`.

## Typography
Be Vietnam Pro (400–800, tự host, subset latin + vietnamese) · Barlow Condensed (số liệu) · JA: Noto Sans JP → font hệ thống. Tiêu đề kiểu câu (không in hoa toàn bộ), đậm 700–800; chỉ nhãn ngắn (`.sec-label`, tag, tên khách) mới in hoa. Cỡ chữ bằng `clamp()` – token trong `refine.css`: hero `31–62px`, H1 trang `28–48px`, H2 `24–38px`, H3 `19–24px`, body `15–17px`.

## Layout & spacing
Container tối đa 1440px, gutter `clamp(16px, 3.2vw, 48px)`; lưới `.grid` 12 cột, `.cols-2…6`, `.split`. Khoảng cách section `--section-y` = `clamp(52px, 7.4vw, 108px)` (≈52px mobile, ≈108px desktop); section phụ dùng `.section--tight`. Gap card 14–28px. Breakpoints: 1280 / 1100 / 1024 (drawer) / 860 / 640 / 380.

## Thành phần (`components.css`, `pages.css`)
- Nút: `.btn--accent` (CTA cam), `--primary`, `--outline` (nền tối), `--ghost`; tối thiểu 44–46px chiều cao.
- Card `.card` (hover nâng nhẹ + zoom ảnh), `.biz`, `.prod`, `.proj-card`, `.why`, `.stat`, `.spec-card`.
- Tiêu đề section: `.sec-label` (vạch `///` cam + nhãn song ngữ) + `.sec-title`.
- Form: `.field` (+`data-rules="required email phone"`), `.dropzone`, `.file-item`, `.form-status`.
- Header/Topbar/Drawer/Footer/Mobile bar, Breadcrumb, Page-hero, CTA band, Lightbox, PDF viewer, Timeline `.process`, Marquee.

## Chuyển động (mức 3/5)
`animations.css` + `animations.js`: fade-up (IntersectionObserver), counter, parallax hero nhẹ, marquee, timeline, hover zoom/arrow. Chỉ dùng `transform`/`opacity`; tôn trọng `prefers-reduced-motion`.

## Bộ chọn ngôn ngữ (Main Header)
Dropdown trắng, viền `--color-border`, bo 8px, cao 42px (bằng nút Gọi/Zalo), cờ SVG cục bộ 22×16, mã VI/EN/JA + chevron; menu 196px, bóng `0 16px 36px`, mở mượt 180ms, mục đang chọn có nền `#EAF3FB` + dấu check. Vị trí: desktop `Logo → Menu → Gọi → Zalo → Ngôn ngữ`; mobile `Logo → Ngôn ngữ → Hamburger`. Topbar không còn nhóm VI/EN/JA và không còn thanh cảnh báo bản dịch. Tiếng Nhật: `html[lang=ja]` dùng Noto Sans JP (tự lưu trữ, bản rút gọn, chỉ tải khi trang có chữ Nhật), `line-break: strict`, line-height 1.8.

## Truy cập
Skip link, `aria-current`, dropdown dùng bàn phím (Enter/Esc), focus ring, `aria-live` cho lỗi form, vùng chạm ≥ 44px, alt text mô tả.

## Lớp tinh chỉnh "Premium Industrial" (`assets/css/refine.css`, nạp sau cùng)

**Màu & tương phản** (đã tính từ mã màu, WCAG 2.x)
| Cặp | Tỷ lệ | Dùng cho |
|---|---|---|
| Navy `#071E36` trên cam `#FF7900` | ≈ 6,4:1 | Nút Gọi điện (`.btn--accent`), thanh mobile, nút nổi |
| Navy trên cam hover `#E56A00` | ≈ 5,1:1 | Hover/active (active thêm bóng trong, không đổi màu) |
| Trắng trên xanh `#0066B3` | ≈ 5,9:1 | Nút Nhắn Zalo (`.btn--zalo`), nút chính |
| Cam chữ `--color-accent-text #B54700` trên trắng | ≈ 5,4:1 | Chữ thông số; cam sáng **không** dùng làm chữ trên nền trắng |
| Disabled `#475569` trên `#dbe3ec` | ≈ 5,9:1 | Nút vô hiệu |

Cam chỉ dành cho hành động chuyển đổi (Gọi điện), số nhấn và đường chéo trang trí. Link mũi tên dùng xanh `--color-primary`.

**Nút:** `.btn--accent` (Gọi), `.btn--zalo` (Zalo), `.btn--primary`, `.btn--ghost`, `.btn--outline` (nền tối), `.btn--lg` (2 dòng: nhãn nhỏ + số hotline). Focus-visible hai lớp (xanh + viền trắng; trên nền tối: trắng + viền navy).

**Header:** topbar (tên EN, Báo giá, Hồ sơ năng lực, hotline, VI/EN/JA) + thanh chính (logo, 5 mục, Gọi điện, Nhắn Zalo). Dropdown có ô icon vuông + mô tả. Chiều cao header cố định (không nhảy bố cục khi cuộn; chỉ thu logo + đổ bóng); `scroll-padding-top` cho anchor. Mobile ≤1024px: logo – VI/EN/JA – hamburger; drawer có Báo giá, Hồ sơ, Gọi/Zalo, Esc + bẫy focus + khóa cuộn.

**Liên hệ cố định:** desktop – 2 nút tròn (`.float-contact`) có tooltip khi hover/focus, không rung; mobile – `.mobile-bar` 2 nút (cam–navy, xanh–trắng), `env(safe-area-inset-bottom)`, tự ẩn khi bàn phím mở (`body.kb-open`), khi lightbox hoặc drawer mở.

**Card:** viền mảnh `#d6e0ec`, bóng chỉ khi hover, bo 6–8px. Biến thể: `.biz--v2` (full ảnh, số 01–03, thẻ giữa lệch xuống), `.proj-card--feature` / `--compact` / `--wide`, `.media--type` (khối chữ khi chưa có ảnh), `.facts` (thanh thông số), `.action-strip` (khối hotline trang Liên hệ), `.partner-grid`.

**Banner trang con:** `.page-hero.has-banner` + `.page-hero__art` (ảnh thật cắt chéo, viền cam). Ảnh theo nhóm trang khai báo ở `BANNERS` trong `tools/lib.mjs`.

**Nền:** blueprint SVG, lưới kỹ thuật (`.section--blueprint`), đường chéo cam/xanh ở hero, banner và footer.

**Icon:** bộ SVG nét 1,6–2px dùng chung trong `tools/lib.mjs` (không emoji).

**Chuyển động:** hero tĩnh (không tự chuyển), reveal khi cuộn, counter, hover zoom; bỏ marquee đối tác. `prefers-reduced-motion` tắt chuyển động.
