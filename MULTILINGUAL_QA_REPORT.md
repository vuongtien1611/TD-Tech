# Báo cáo kiểm thử đa ngôn ngữ

Môi trường: server tĩnh cục bộ, Chrome 64-bit + Playwright (Chromium), Windows. Script kiểm thử nằm ngoài dự án (thư mục tạm của phiên làm việc); kiểm tra bản dịch có sẵn trong dự án: `node tools/check-i18n.mjs`.

## 1. Quét toàn bộ trang (60 trạng thái giao diện × nhiều độ rộng)
20 trang × 3 ngôn ngữ, tại 320, 390, 430, 768, 1024, 1025, 1060, 1100, 1150, 1200, 1240, 1440, 1920px (và 1280px ở lần chạy trước khi tinh chỉnh header). Kiểm: tràn ngang, lỗi console/JS, ảnh hỏng, đúng 1 thẻ `h1`, `<html lang>` đúng, có bộ chọn ngôn ngữ, không còn cụm VI/EN/JA ở Topbar hay thanh cảnh báo cũ, header không chồng lấn/xuống dòng (menu, CTA, bộ chọn), liên kết và ảnh nội bộ tồn tại trên đĩa.

| Kết quả cuối | |
|---|---|
| Tràn ngang | 0 |
| Lỗi console / JS / JSON | 0 |
| Ảnh hỏng | 0 |
| Liên kết/tài nguyên nội bộ hỏng | 0 |
| Header chồng lấn / menu xuống dòng | 0 (sau khi chỉnh, xem mục 4) |

## 2. Kiểm thử chức năng (Playwright, 56 kiểm tra – 56 đạt)
- VI → JA → EN → VI giữ nguyên trang (ví dụ `project-hitachi.html` ↔ `ja/…` ↔ `en/…`); h1 đổi đúng ngôn ngữ; liên kết nội bộ giữ ngôn ngữ; reload không mất ngôn ngữ; `localStorage` cập nhật.
- Đã chọn JA rồi vào URL tiếng Việt → chuyển sang `ja/` trước khi vẽ trang; `?lang=vi` không chuyển.
- Dropdown: đóng ban đầu, ↓ mở + focus mục hiện tại, ↓ ↑ chuyển mục (xoay vòng), Escape đóng và trả focus, click ngoài đóng, `aria-current` đúng, cờ là SVG cục bộ, chiều cao bằng nút CTA, thứ tự `Logo > Menu > Gọi > Zalo > Ngôn ngữ`, Topbar sạch.
- Mobile 390px: `Logo > Ngôn ngữ > Hamburger`, ngăn kéo menu vẫn đóng, dropdown nằm trong màn hình (kiểm cả 320px bằng ảnh chụp).
- EN & JA: banner "chưa kết nối" đã dịch; thông báo bắt buộc nhập, email sai, gửi khi chưa có backend ("CHƯA gửi", **không** giả thành công) đều đúng ngôn ngữ.
- Dự án EN: nhãn lọc, lọc Tự động hóa = 1, tìm "yamaha" = 2, trạng thái rỗng bằng tiếng Anh, "Clear filters" khôi phục 7, tìm bằng từ tiếng Anh ("conveyor") ra Darfon.
- Profile PDF: vi/en/ja đều trả HTTP 200 `application/pdf`; ghi chú ngôn ngữ ẩn ở vi, hiện ở en/ja; trình xem chỉ cho chọn vi.
- Hotline `tel:0972644264` và Zalo giữ nguyên trên cả 3 ngôn ngữ; `noindex` chỉ ở EN/JA; title/description dịch; ghi chú bản nháp ở Footer chỉ ở EN/JA; nhãn lightbox tiếng Nhật ("閉じる").

## 3. Quét tiếng Việt sót / key thô
`tools/check-i18n.mjs` – bộ key vi/en/ja đồng nhất; 40 trang EN/JA không còn ký tự tiếng Việt ngoài tên riêng được liệt kê, không lộ key thô. Lần quét đầu phát hiện ~360 chuỗi (văn bản viết cứng trong template, dữ liệu dự án) – đã xử lý hết.

## 4. Lỗi tìm thấy khi kiểm thử và đã sửa
- Tiêu đề EN 1025–1200px làm menu xuống dòng/bộ chọn ngôn ngữ tràn khỏi màn hình → thu gọn khoảng cách menu/CTA, ẩn dòng tên công ty cạnh logo ở 1025–1199px.
- Tên ngôn ngữ trong bộ chọn bị dịch ("Tiếng Việt" → "Vietnamese") → dùng token, luôn hiển thị bằng ngôn ngữ gốc.
- Tên pháp lý trên header EN/JA bị dịch trùng với dòng trên → thêm vào từ điển giữ nguyên.
- Lỗi gõ bản dịch địa chỉ ("Việt Nam" còn nguyên ở bản EN), phát hiện bởi bộ quét → đã sửa.
- Nhãn phụ tiếng Anh dưới số liệu hiện trong bản JA → chỉ hiện ở bản vi.

## 5. Ảnh chụp
`screenshots/after/i18n/`: `home-{vi,en,ja}-{desktop,mobile}.png` (toàn trang), `header-*`, `switcher-open-*` (dropdown mở), desktop 1440px và mobile 390px.

## 6. Chưa kiểm / không kiểm được
- Lighthouse cho trang EN/JA (chưa chạy lại sau đợt này); Safari, Firefox, thiết bị iOS/Android thật; trình đọc màn hình; render chữ Nhật trên máy không cài Noto Sans JP ngoài font tự lưu trữ (đã nhúng, nhưng chưa thử nhiều nền tảng).
- Chất lượng ngôn ngữ của bản dịch (cần người bản ngữ).
- Hreflang/canonical/sitemap chưa thể kiểm vì chưa có tên miền (đã tắt có chủ đích).
- Trang nhúng PDF trong Chrome headless hiển thị đen (hạn chế của môi trường thử, như báo cáo trước).
