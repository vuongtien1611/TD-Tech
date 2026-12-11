# Chuyển đổi sang WordPress Custom Theme

## Ánh xạ template
| Thành phần hiện tại | WordPress |
|---|---|
| `header()`/`footer()` trong `tools/lib.mjs` | `header.php`, `footer.php` (menu qua `wp_nav_menu`) |
| `index.html` | `front-page.php` |
| `about.html`, `solutions.html`, `company-profile.html`, `contact.html`, `quotation.html` | page templates |
| `mechanical/automation/industrial-equipment.html` | `single-solution.php` (CPT Solutions) |
| `projects.html` | `archive-project.php`; `project-*.html` → `single-project.php` |
| `projectCard`, `rfqForm`, `ctaBand`, `profileCta`, `pageHero` | `template-parts/*.php` |
| `404.html`, `thank-you.html`, `privacy-policy.html` | `404.php`, page templates |

CSS/JS giữ nguyên, enqueue bằng `wp_enqueue_style/script`. `assets/js/data.js` chỉ để build tĩnh – trên WP dữ liệu lấy từ CPT.

## Custom Post Types & ACF/meta
- **Solutions**, **Projects** (client, nhóm lĩnh vực, specs repeater, yêu cầu, giải pháp, kết quả, gallery), **Partners** (logo, tên, link), **Company Profiles** (file PDF + ngôn ngữ).
- Options: logo, banner hero (3 slide), hotline, Zalo, thông tin công ty, số liệu năng lực, SEO mặc định.

## Đa ngôn ngữ
Xem mục "Đa ngôn ngữ" ở cuối tệp này và `MULTILINGUAL_IMPLEMENTATION_REPORT.md`.

## Backend RFQ – CHƯA triển khai, phải làm
- REST endpoint `POST /wp-json/tdtech/v1/rfq` (multipart) – frontend đã gọi qua `assets/js/rfq-service.js` (đặt `rfqEndpoint` trong `config.js`).
- Lưu yêu cầu thành CPT `rfq` trong Admin; gửi email thông báo (SMTP đã cấu hình).
- Upload: kiểm tra phía server loại file thật (MIME + phần mở rộng pdf/dwg/zip), tối đa 25MB/yêu cầu, quét mã độc, đổi tên ngẫu nhiên, **lưu ngoài web root/thư mục private**, tải xuống qua URL có phân quyền (capability).
- Bảo vệ: nonce/CSRF, honeypot + rate limit/CAPTCHA, sanitize/escape, giới hạn kích thước request.
- Trang `thank-you` chỉ trả về sau khi server trả thành công.
- Không để API key/mật khẩu trong frontend.
- Quản trị đa ngôn ngữ và quản lý Profile PDF trong Admin.

## Cần giữ khi chuyển WordPress (bổ sung sau đợt tinh chỉnh UI/UX)
- **Liên hệ tập trung:** số hotline, Zalo, endpoint RFQ, giới hạn upload nằm trong `assets/js/config.js` **và** `SITE` ở `tools/lib.mjs` (dùng khi build). Trong WordPress gom về một nơi (Customizer/ACF Options) và in ra `window.TDT_CONFIG` + thẻ `tel:`/Zalo; tránh để số điện thoại rải rác trong template.
- **Chế độ khi chưa có backend:** `rfqOfflineMode` (`notice` mặc định | `cta-only`). Production chưa có backend nên đặt `cta-only` để khách không điền form không gửi được. Khi `rfqEndpoint` có giá trị, banner cảnh báo tự biến mất.
- **Form RFQ & upload:** giữ `name="attachment"`, `accept=".pdf,.dwg,.zip"`, tối đa 25 MB/yêu cầu; kiểm tra lại MIME/đuôi, kích thước và quét mã độc phía server; lưu file ngoài web root hoặc thư mục có phân quyền; không in đường dẫn công khai file bản vẽ của khách.
- **Hồ sơ năng lực PDF:** quản lý theo ngôn ngữ trong `config.js` → `profiles`; trong WP dùng Media + ACF file field mỗi ngôn ngữ. Thông tin hiển thị trên card (số trang, dung lượng, ngôn ngữ) nên lấy từ metadata file thay vì gõ tay.
- **Đa ngôn ngữ:** các khóa mới trong `tools/translations-2.mjs` (nháp). Khi dùng Polylang/WPML, ánh xạ `data-i18n` → chuỗi dịch; giữ banner "bản dịch tham khảo" cho tới khi được duyệt.
- **Dự án & đối tác:** CPT `project` cần trường: khách hàng, nhóm giải pháp, ảnh nổi bật + `object-position`, 3 thông số nổi bật (thanh `.facts`), thư viện ảnh, cờ `has_photo` (false → hiển thị thẻ chữ `.media--type`). CPT `partner`: tên + logo tùy chọn (thiếu logo → hiển thị tên chữ).
- **Banner trang:** ảnh banner và vị trí cắt là trường của từng trang (xem `BANNERS` trong `tools/lib.mjs`).
- **Theo dõi liên hệ:** các nút Gọi/Zalo có thuộc tính `data-track="call-hero|zalo-header|…"` để gắn sự kiện đo lường sau này (chưa gắn công cụ nào).

## Đa ngôn ngữ (Polylang / WPML) – sau đợt hoàn thiện i18n
- **Cấu trúc URL hiện tại** đã gần với WordPress: tiếng Việt ở gốc (`/`), tiếng Anh `/en/`, tiếng Nhật `/ja/`. Polylang: ngôn ngữ mặc định vi (ẩn tiền tố), en và ja dùng tiền tố thư mục. Slug tiếng Anh/Nhật (`about-us`, `company`…) đặt trong WordPress; bản tĩnh dùng chung tên file.
- **Bản dịch**: `assets/i18n/{vi,en,ja}.json` chia nhóm (navigation, header, footer, home, about, solutions, mechanical, automation, equipment, projects, profile, contact, quotation, validation, privacy, errorPages, meta, data). Nhóm `data` là bản dịch theo câu gốc (dự án, alt ảnh, đoạn văn); nhóm `meta` là title/description SEO. Có thể nhập vào Polylang "Strings translations" hoặc WPML String Translation.
- **Nội dung có cấu trúc**: dự án (tiêu đề, tóm tắt, yêu cầu, giải pháp, kết quả, thông số, chú thích ảnh), lĩnh vực hoạt động, CTA, nhãn form → Custom Post Type/ACF có bản dịch theo ngôn ngữ; thông số dùng cặp nhãn–giá trị đều dịch được.
- **Bật/tắt ngôn ngữ & trạng thái bản dịch**: hiện trong `tools/locales.mjs` (`enabled`, `status: draft|approved`). Trên WP: tùy chọn "Languages" + một meta "translation status" cho mỗi bài; ngôn ngữ `draft` phải `noindex` và không đưa vào sitemap/hreflang.
- **Menu theo ngôn ngữ**: tạo 3 menu (Primary vi/en/ja); mô tả ngắn của mục con (`nav.*.d`) là trường mô tả menu.
- **Profile PDF theo ngôn ngữ**: `assets/js/config.js → profiles.{vi,en,ja}.{available,file}`; trên WP là trường file ACF theo ngôn ngữ. Chưa có PDF EN/JA → vẫn dùng bản VI kèm ghi chú.
- **SEO**: bản tĩnh chỉ phát canonical/hreflang/sitemap khi `SITE_URL` (tools/lib.mjs) đã khai báo tên miền chính thức; Yoast/Rank Math/Polylang tự phát hreflang trên WP.
- **Bộ chuyển ngôn ngữ**: dùng `pll_the_languages(['raw'=>1])` để dựng cùng markup (`.langsw`, liên kết thật tới URL tương ứng của cùng trang; cờ SVG cục bộ).
- **Thông báo của script** (validation, thông báo chưa có backend): nhóm `validation` → in ra `window.TDT_STRINGS` bằng `wp_localize_script`.
