# Báo cáo triển khai đa ngôn ngữ (VI / EN / JA)

## 1. Nguyên nhân hệ thống cũ không hoạt động
1. **Dịch ở trình duyệt, nhưng bản dịch thiếu.** Trang chỉ chứa tiếng Việt; `i18n.js` tải JSON rồi thay nội dung các phần tử có `data-i18n`. Bản dịch chỉ phủ phần tiêu đề/nhãn ngắn; khoảng 86 key (mô tả, tên dự án, thông số) không có bản dịch nên rơi về tiếng Việt.
2. **Nhiều nội dung không có `data-i18n` nào**: toàn bộ dữ liệu dự án (yêu cầu, giải pháp, kết quả, thông số, chú thích ảnh), văn bản `alt`, thư ngỏ, tầm nhìn, chính sách bảo mật… được in thẳng bằng tiếng Việt từ template nên không thể dịch.
3. **Lỗi trong bước build**: bảng dịch bổ sung (`translations-2.mjs`) dùng mảng `[en, ja]` nhưng bước xuất JSON đọc `.en/.ja` nên các key đó bị bỏ → còn thiếu nhiều hơn báo cáo.
4. **Thanh cảnh báo vàng** là cách che lỗi thay vì sửa lỗi; chữ nhấp nháy tiếng Việt → ngôn ngữ khác khi tải trang.

## 2. Kiến trúc đã triển khai
**Một nguồn, ba bản HTML tĩnh** (không sao chép thủ công):

| Ngôn ngữ | Đường dẫn | Ghi chú |
|---|---|---|
| Tiếng Việt (mặc định) | `/*.html` | Giữ nguyên URL cũ, không hỏng liên kết hiện có |
| English | `/en/*.html` | Nội dung dịch nằm sẵn trong HTML (không phụ thuộc JavaScript, không nhấp nháy) |
| 日本語 | `/ja/*.html` | như trên |

- `tools/build.mjs` chạy các template 3 lần với `setLocale()`. Hàm `t(key, vi)` trả bản dịch theo ngôn ngữ đang sinh; `tr(văn bản gốc)` dịch dữ liệu nội dung; bước hậu xử lý `localize()` dịch thuộc tính chưa gắn key (alt, aria-label…) và các đoạn chữ còn lại theo từ điển, rồi đổi đường dẫn `assets/` thành `../assets/` cho thư mục con.
- **Không có tiếng Việt dự phòng công khai** trong EN/JA: key thiếu sẽ bị build báo và `tools/check-i18n.mjs` (exit 1) bắt được.
- **Bộ chuyển ngôn ngữ** là các liên kết thật tới đúng trang tương ứng (`about.html` ↔ `en/about.html` ↔ `ja/about.html`, giữ `?query` và `#anchor`) → hoạt động cả khi tắt JavaScript, công cụ tìm kiếm đọc được.
- **Ghi nhớ lựa chọn**: `localStorage['tdt-lang']`. Một đoạn script nhỏ ở đầu `<head>` (trước khi vẽ trang) chuyển người đã chọn EN/JA từ URL tiếng Việt sang URL tương ứng; `?lang=vi` để bỏ qua. Trong thư mục `en/`, `ja/` mọi liên kết nội bộ tự giữ ngôn ngữ. Không có dữ liệu biểu mẫu/bộ lọc bị mất vì chuyển ngôn ngữ là chuyển trang (bộ lọc/biểu mẫu bắt đầu lại ở trang mới – xem hạn chế).
- **Chuỗi cho script** (validation, thông báo chưa có backend, nhãn lightbox, ghi chú Profile) được nhúng vào mỗi trang dưới dạng `window.TDT_STRINGS` → không fetch JSON, không lỗi mạng, chạy được cả khi mở file trực tiếp. `i18n.js` chỉ còn ~15 dòng.
- **Trạng thái bản dịch** quản lý ở `tools/locales.mjs`: `enabled`, `status: approved | draft`. `draft` ⇒ `<meta name="robots" content="noindex,follow">` và ghi chú nhỏ ở Footer (`SHOW_DRAFT_NOTE`). Muốn xuất bản chính thức: đổi `status` thành `approved`, đặt `SHOW_DRAFT_NOTE=false`, khai báo `SITE_URL`, build lại.
- **Cấu trúc dữ liệu**: `assets/i18n/{vi,en,ja}.json` chia nhóm (xem README) + nhóm `data` (dịch theo câu gốc) + `meta` (title/description). Ba file có cùng bộ 660 mục.

## 3. Bộ chọn ngôn ngữ mới
- Gỡ hoàn toàn VI/EN/JA khỏi Topbar và **gỡ thanh cảnh báo vàng**; Topbar còn: tên doanh nghiệp tiếng Anh, Yêu cầu báo giá, Hồ sơ năng lực, Hotline.
- Main Header desktop: `Logo → Menu → Gọi điện → Nhắn Zalo → Ngôn ngữ`. Mobile/tablet (≤1024px): `Logo → Ngôn ngữ → Hamburger` (không cần mở menu).
- Dropdown nền trắng, viền xám, bo 8px, cao 42px bằng nút CTA, cờ SVG cục bộ (`assets/images/flags/`), mã + chevron; mục đang chọn có dấu check + `aria-current`; hover nhẹ, bóng tinh tế, hiệu ứng mở 180ms (tắt khi `prefers-reduced-motion`).
- Tự đóng khi click ngoài/Escape/Tab ra ngoài; điều hướng bàn phím: ↓ ↑ Home End. Menu không bị cắt (không có `overflow` ở header), không làm đổi kích thước layout.
- Để vừa chữ EN/JA dài hơn: từ 1025–1279px thu nhỏ khoảng cách menu/CTA, từ 1025–1199px ẩn dòng tên công ty cạnh logo (logo vẫn hiện); không còn xuống dòng hay chồng lấn.

## 4. Font
- vi/en: Be Vietnam Pro (không đổi).
- ja: **Noto Sans JP tự lưu trữ, bản rút gọn** (`assets/fonts/NotoSansJP-{400,700}-subset.woff2`, ~121 KB + ~123 KB, giấy phép OFL kèm theo) chỉ chứa ký tự đang dùng + toàn bộ kana. `unicode-range` + preload chỉ trên trang `/ja/` ⇒ trang vi/en không tải. Tạo lại bằng `tools/subset-ja-font.py` sau khi sửa bản dịch (ký tự chưa có trong bản rút gọn tự rơi về font tiếng Nhật của hệ điều hành).
- `html[lang=ja]`: line-height 1.8, `line-break: strict`, tiêu đề không uppercase.

## 5. Hồ sơ năng lực theo ngôn ngữ
`assets/js/config.js → profiles.{vi,en,ja}.{available,file}`. Hiện chỉ `vi` có file (`assets/documents/Ho_So_Nang_Luc_TD_TECH_vi.pdf`). Trang EN/JA vẫn cho tải bản tiếng Việt, ghi rõ "Ngôn ngữ: Tiếng Việt" kèm ghi chú đã dịch; trình xem PDF chỉ cho chọn ngôn ngữ có file (EN/JA bị vô hiệu kèm "chưa có bản chính thức"). Không có liên kết tới file không tồn tại.

## 6. SEO
`<html lang>`, title/description dịch theo từng trang, `og:locale` + `og:locale:alternate`, JSON-LD (slogan, inLanguage, breadcrumb dịch). **Canonical, hreflang, sitemap.xml** chỉ được sinh khi `SITE_URL` có giá trị (tên miền chính thức chưa được cung cấp) – không tạo URL giả. EN/JA đang `noindex` vì là bản nháp.

## 7. Các file đã thay đổi / thêm
- Mới: `tools/locales.mjs`, `tools/tr.mjs`, `tools/translations-3.mjs`, `tools/data-translations.mjs`, `tools/check-i18n.mjs`, `tools/subset-ja-font.py`, `assets/js/language-switcher.js`, `assets/images/flags/*.svg`, `assets/fonts/NotoSansJP-*`, thư mục `en/`, `ja/`.
- Sửa: `tools/lib.mjs` (state locale, `t/tr/ta`, header/footer/head/render, `localize`), `tools/build.mjs`, `tools/pages-home.mjs`, `tools/pages-projects.mjs`, `tools/translations.mjs`, `assets/js/{i18n,profile,config,gallery,quotation}.js`, `assets/css/{layout,responsive,refine,fonts}.css`.
- Tài liệu: `README.md`, `DESIGN_SYSTEM.md`, `WORDPRESS_INTEGRATION.md`, `QA_REPORT.md` + 3 báo cáo đa ngôn ngữ.

## 8. Hạn chế đã biết
- Bản dịch EN/JA do AI soạn, **chưa được người bản ngữ/TD TECH duyệt**. Tên pháp lý, địa chỉ, tên khách hàng, tên người ký thư ngỏ giữ nguyên.
- Tên file giống nhau giữa các ngôn ngữ (`en/about.html`), chưa có slug dịch (`about-us`) – sẽ làm trong WordPress.
- Chuyển ngôn ngữ tải trang mới nên trạng thái bộ lọc/biểu mẫu đang nhập không được giữ (đã giữ `?query` và `#anchor`).
- Font tiếng Nhật rút gọn: kanji thêm sau này cần chạy lại script.
- Chưa chạy Lighthouse cho trang EN/JA; chưa thử trên Safari/Firefox, thiết bị thật, trình đọc màn hình.
