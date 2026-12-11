# QA Report

Môi trường: server HTTP tĩnh cục bộ (không nén gzip, không cache header), Chrome 64-bit + Playwright, Lighthouse 13.8 (Chrome headless), Windows. Ngày: 10/12/2026 (sau đợt tinh chỉnh UI/UX).

## Kết quả đã chạy thực tế
| Hạng mục | Kết quả |
|---|---|
| 20 trang × 11 độ rộng (320, 360, 375, 390, 430, 576, 768, 1024, 1280, 1440, 1920) | 0 tràn ngang, 0 console error, 0 request lỗi, 0 ảnh hỏng, mỗi trang đúng 1 `<h1>` |
| Liên kết/tài nguyên nội bộ | 0 hỏng |
| Chức năng (Playwright, 39 kiểm tra) | 37 đạt; 2 "FAIL" là do script chờ quá ngắn (dropdown mở bằng phím; lọc tìm "yamaha"). Chạy lại có chờ đúng: dropdown mở, tìm ra 2 dự án |
| Gồm | VI/EN/JA + lưu giữa trang; hero có Gọi/Zalo, không slider; nút nổi (2) ẩn trên mobile; thanh mobile 2 nút; thanh ẩn khi focus ô nhập; drawer (mở, Esc, bỏ lớp khóa); lang trong header mobile; tab sản phẩm; lọc/tìm/xóa lọc dự án; lightbox (mở, ←→, đếm 2/3, Esc); form (lỗi bắt buộc, email/SĐT sai, .exe, >25MB, xóa file); thông báo chưa có backend, không chuyển sang cảm ơn; PDF `application/pdf` |
| Form khi chưa có backend | Banner cảnh báo hiện **trước khi nhập**; gửi → "CHƯA được gửi"; không giả lập thành công |

## Lighthouse (thật, local, mobile = mô phỏng 4G chậm + CPU ×4)
| Trang | Mobile P/A/BP/SEO | Desktop P/A/BP/SEO |
|---|---|---|
| Trang chủ | 86/100/100/100 (LCP 4,2 s, CLS 0) | 100/100/100/100 |
| Giới thiệu | 97/100/100/100 | 100/100/100/100 |
| Lĩnh vực | 87/100/100/100 | 100/100/100/100 |
| Dự án | 87/100/100/100 | 100/100/100/100 |
| Chi tiết Hitachi | 95/100/100/100 | 99/100/100/100 |
| Hồ sơ năng lực | 94/100/100/100 | 100/100/100/100 |
| Liên hệ | 97/99/100/100 | 100/99/100/100 |
| Báo giá | 95/100/100/100 | 100/100/100/100 |

Một số số liệu lấy trước vài sửa nhỏ cuối (Hitachi, Hồ sơ, Liên hệ chưa đo lại; Giới thiệu/Lĩnh vực/Dự án/Trang chủ/Báo giá đã đo lại sau sửa). **Mục tiêu Performance ≥90 trên mobile chưa đạt ở trang chủ, Lĩnh vực, Dự án** (82–87), chủ yếu LCP 4 s do CSS 86 KB không nén và ảnh hero trên server thử; bật gzip/brotli + cache khi triển khai sẽ cải thiện, nhưng chưa đo lại trên hosting thật. Desktop, A11y, Best Practices, SEO đạt mục tiêu.

## Lỗi tìm thấy và đã sửa khi QA
Tràn ngang header mobile; hero mobile bị chia 2 cột; CLS 0,126 do font (đã preload); nút nổi không có tên truy cập; `aria-label` sai trên nhóm/ thương hiệu; chữ xám 4,46:1 → 5,5:1; liên kết topbar tràn xuống nền trắng; bộ lọc dự án dùng sai ARIA; thứ tự heading; Stanley còn ảnh placeholder; đường dẫn nội bộ `config.js` lộ ra giao diện công khai; canonical tương đối (bỏ cho đến khi có tên miền).

## Chưa kiểm thử / lưu ý
- Safari, Firefox, iOS/Android thật; mở app Zalo/gọi điện thật; tải/xem PDF trên điện thoại; trình đọc màn hình; axe độc lập. Đạt Lighthouse a11y ≠ đạt WCAG 2.2 AA đầy đủ.
- Khung PDF nhúng hiển thị đen trong Chrome headless khi chụp ảnh; chưa xác nhận trên trình duyệt có trình xem PDF.
- EN/JA là bản dịch nháp; ~87 khóa còn hiển thị tiếng Việt.
- Chưa có backend RFQ.
- Ảnh: `screenshots/before`, `after`, `comparison` (xem `VISUAL_COMPARISON.md`).

## Đa ngôn ngữ (12/2026) – tóm tắt
Chi tiết: `MULTILINGUAL_QA_REPORT.md`. 60 trang (20 × vi/en/ja) × 13 độ rộng: 0 tràn ngang, 0 lỗi console, 0 ảnh/liên kết hỏng, header không chồng lấn; 56 kiểm tra chức năng đa ngôn ngữ đạt; `tools/check-i18n.mjs` đạt. Lighthouse **chưa** chạy lại cho các trang EN/JA.
