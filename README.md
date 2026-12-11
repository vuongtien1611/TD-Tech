# Website TD TECH (HTML5 / CSS3 / Vanilla JS)

Website giao diện cho **Công ty TNHH Giải pháp Công nghiệp TD TECH** – 20 trang tĩnh, không framework, không thư viện ngoài (font tự host).

## Chạy local

```bash
# trong thư mục td-tech-website
npx serve .            # hoặc: python -m http.server 8080  /  php -S localhost:8080
```
Mở `http://localhost:8080/`. **Phải chạy qua HTTP** (không mở file://) để đa ngôn ngữ (fetch JSON) và trình xem PDF hoạt động.

## Cấu trúc

- `*.html` (tiếng Việt, URL gốc) + `en/*.html` + `ja/*.html` – 20 trang × 3 ngôn ngữ = 60 file, **sinh ra từ cùng một nguồn** trong `tools/`. Không sửa tay file HTML: build sẽ ghi đè.
- `assets/css` – variables, reset, layout, components, animations, pages, responsive (+ fonts.css).
- `assets/js` – config, i18n (nhỏ: chỉ đọc chuỗi cho script), language-switcher, navigation, animations, gallery, projects, profile, quotation, rfq-service, data (nội dung dự án dùng chung).
- `assets/i18n/{vi,en,ja}.json` – bảng dịch chia nhóm (navigation, header, footer, home, projects, validation, data…), sinh tự động. VI là nguồn, EN/JA là bản **nháp chờ duyệt**. Dùng để rà soát/nhập vào WordPress; trang không tải file này khi chạy.
- `assets/images/flags/{vi,en,ja}.svg` – quốc kỳ cục bộ cho bộ chọn ngôn ngữ.
- `assets/documents/Ho_So_Nang_Luc_TD_TECH_vi.pdf` – hồ sơ năng lực gốc (không chỉnh sửa).
- `tools/` – script build (Node ≥ 18): partial dùng chung (header/footer/form…), dữ liệu, bản dịch.
- `screenshots/` – ảnh chụp desktop (1440px) và mobile (390px).

## Sửa nội dung / build lại

Nội dung dự án: `assets/js/data.js`. Văn bản trang: `tools/pages-*.mjs`. Bản dịch EN/JA: `tools/translations*.mjs` (theo key) và `tools/data-translations.mjs` (theo câu tiếng Việt: dữ liệu dự án, alt, đoạn văn). Bật/tắt ngôn ngữ, trạng thái duyệt: `tools/locales.mjs`.
```bash
node tools/build.mjs          # sinh 60 trang HTML (vi + en/ + ja/), 3 JSON i18n, site.min.css
node tools/check-i18n.mjs     # kiểm tra: đủ key, không sót tiếng Việt trong EN/JA, không lộ key thô
python tools/subset-ja-font.py <NotoSansJP[wght].ttf>   # tạo lại font tiếng Nhật rút gọn sau khi sửa bản dịch JA
```
Chuyển ngôn ngữ = chuyển sang URL tương ứng của cùng trang (`about.html` ↔ `en/about.html` ↔ `ja/about.html`); lựa chọn được nhớ trong `localStorage` (`tdt-lang`).
Cấu hình (hotline, PDF theo ngôn ngữ, endpoint RFQ): `assets/js/config.js`.

## Chức năng đã hoàn thành (frontend)

Header sticky + dropdown (chuột/bàn phím) + drawer mobile · Hero slider 3 slide (6s, vuốt, dừng khi tương tác) · tab sản phẩm · lọc/tìm dự án · lightbox (zoom, phím mũi tên, vuốt) · i18n VI/EN/JA lưu localStorage · tải PDF thật + trình xem PDF (có fallback) · form RFQ: kiểm tra trường, email/SĐT, định dạng PDF/DWG/ZIP, giới hạn 25MB, kéo thả, xoá file, chống gửi lặp · thanh liên hệ mobile cố định · counter, reveal, marquee, parallax nhẹ, `prefers-reduced-motion`.

## Chức năng cần backend (CHƯA có)

Form **không gửi dữ liệu đi đâu**. Khi `rfqEndpoint` trống, form báo rõ “yêu cầu CHƯA được gửi” và hướng dẫn gọi hotline/Zalo; không chuyển sang trang cảm ơn. Xem `WORDPRESS_INTEGRATION.md`.

Xem thêm: `DESIGN_SYSTEM.md`, `ASSET_CHECKLIST.md` (tài nguyên còn thiếu), `QA_REPORT.md`.
