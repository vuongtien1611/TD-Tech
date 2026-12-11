# So sánh giao diện trước và sau

Ảnh chụp bằng Chrome (Playwright) qua server HTTP cục bộ, full-page. Mỗi ảnh trong `screenshots/comparison/` ghép **trái = trước**, **phải = sau** (cắt phần đầu trang để dễ xem).

```text
screenshots/
├── before/            26 ảnh gốc trước chỉnh sửa (1440 và 390)
├── after/desktop/     20 trang @1440 + index/projects/project-hitachi/contact/quotation @768 và @1920
├── after/mobile/      20 trang @390 + 5 trang trên @320 và @430
└── comparison/        26 ảnh ghép trước/sau (13 trang × desktop + mobile)
```

## Bảng so sánh

| Trang | Desktop 1440 | Mobile 390 | Thay đổi nhìn thấy |
|---|---|---|---|
| Trang chủ | [so sánh](screenshots/comparison/index-desktop-1440.png) | [so sánh](screenshots/comparison/index-mobile-390.png) | Hero tĩnh Gọi/Zalo; lĩnh vực full-ảnh; dự án nổi bật lên trước; mock-up hồ sơ thật |
| Giới thiệu | [so sánh](screenshots/comparison/about-desktop-1440.png) | [so sánh](screenshots/comparison/about-mobile-390.png) | Banner ảnh, nút Gọi/Zalo, tiêu đề kiểu câu |
| Lĩnh vực hoạt động | [so sánh](screenshots/comparison/solutions-desktop-1440.png) | [so sánh](screenshots/comparison/solutions-mobile-390.png) | Banner ảnh kệ cuộn tôn |
| Cơ khí | [so sánh](screenshots/comparison/mechanical-desktop-1440.png) | [so sánh](screenshots/comparison/mechanical-mobile-390.png) | Banner riêng |
| Tự động hóa | [so sánh](screenshots/comparison/automation-desktop-1440.png) | [so sánh](screenshots/comparison/automation-mobile-390.png) | Banner tủ điện QC |
| Thương mại thiết bị | [so sánh](screenshots/comparison/industrial-equipment-desktop-1440.png) | [so sánh](screenshots/comparison/industrial-equipment-mobile-390.png) | Banner tủ biến tần |
| Dự án | [so sánh](screenshots/comparison/projects-desktop-1440.png) | [so sánh](screenshots/comparison/projects-mobile-390.png) | Hitachi nổi bật, Stanley dạng chữ, lưới liền khối |
| Chi tiết Hitachi | [so sánh](screenshots/comparison/project-hitachi-desktop-1440.png) | [so sánh](screenshots/comparison/project-hitachi-mobile-390.png) | Thanh thông số, Gọi + Zalo + Báo giá |
| Chi tiết Stanley | [so sánh](screenshots/comparison/project-stanley-desktop-1440.png) | [so sánh](screenshots/comparison/project-stanley-mobile-390.png) | Khối chữ thay placeholder |
| Hồ sơ năng lực | [so sánh](screenshots/comparison/company-profile-desktop-1440.png) | [so sánh](screenshots/comparison/company-profile-mobile-390.png) | Mock-up bằng bìa/trang thật |
| Liên hệ | [so sánh](screenshots/comparison/contact-desktop-1440.png) | [so sánh](screenshots/comparison/contact-mobile-390.png) | Hotline + Gọi + Zalo lên đầu; địa chỉ 2 cột |
| Báo giá | [so sánh](screenshots/comparison/quotation-desktop-1440.png) | [so sánh](screenshots/comparison/quotation-mobile-390.png) | Banner cảnh báo backend, Gọi/Zalo |
| 404 | [so sánh](screenshots/comparison/404-desktop-1440.png) | [so sánh](screenshots/comparison/404-mobile-390.png) | Header/footer mới |

Các trang chi tiết dự án còn lại (Yamaha ×2, Darfon, Suntory, Sumitomo), Chính sách bảo mật và Cảm ơn chỉ có ảnh "sau" trong `after/` (bản trước không được chụp).

## Tự đánh giá thị giác

Đánh giá của người thực hiện sau khi xem ảnh chụp; chưa có đánh giá từ khách hàng hoặc người dùng thật.

| Tiêu chí | Kết quả |
|---|---|
| Đủ cao cấp? | Trang chủ, Dự án, Chi tiết dự án, Liên hệ: có chiều sâu rõ hơn trước. Các trang Giới thiệu/Cơ khí/Tự động hóa/Thiết bị/Giải pháp **mới chỉ nâng ở banner, chữ và CTA**, phần thân vẫn là bố cục cũ nên còn kém trang chủ |
| Đúng phong cách công nghiệp? | Có: navy, cạnh chéo cam–xanh, ảnh thi công thật, lưới kỹ thuật |
| Dùng ảnh hiệu quả? | Tốt ở hero, dự án, lĩnh vực; **ảnh bị lặp** giữa các banner vì kho ảnh chỉ có 10 ảnh |
| Typography | Tiêu đề kiểu câu, phân cấp rõ; còn vài khối chữ dài ở trang Giới thiệu |
| Khoảng cách | Nhịp section đã biến thiên; một số section phụ vẫn khá đều nhau |
| CTA | Gọi/Zalo nổi bật nhất; Báo giá/Hồ sơ ở mức phụ |
| Còn giống template? | Section Lý do chọn TD TECH (6 thẻ), Quy trình, lưới sản phẩm vẫn khá "chuẩn"; chưa dựng lại |
| Header/Footer đồng nhất? | Có (cùng một template) |
| Mobile dùng được? | Xem được trên ảnh 320–430px, không tràn ngang; **chưa thử bằng tay trên điện thoại thật** |
| Lỗi hình ảnh/bố cục? | Không phát hiện tràn ngang, ảnh vỡ, lỗi console ở 20 trang × 11 độ rộng. Khung PDF nhúng hiển thị đen trong Chrome headless (không phải kết quả đại diện) |
