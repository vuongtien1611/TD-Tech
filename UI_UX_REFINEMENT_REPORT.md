# Báo cáo tinh chỉnh UI/UX – TD TECH

*Hoàn thành ngày 10/12/2026. Kế hoạch: `UI_UX_REFINEMENT_PLAN.md` · So sánh ảnh: `VISUAL_COMPARISON.md` · Kiểm thử: `QA_REPORT.md`.*

## 1. Kết quả chính

- **Gọi điện và Nhắn Zalo là hai hành động nổi bật nhất trên toàn site**: trong header, hero, nút nổi (desktop), thanh dưới mobile, khối hotline trang Liên hệ, sidebar và cuối trang dự án, CTA cuối trang. Gọi = cam (chữ navy), Zalo = xanh (chữ trắng).
- **Tương phản nút được sửa theo số đo**: trước đó chữ trắng trên cam chỉ 2,63:1; nay navy trên cam 6,40:1 (hover 5,12:1), trắng trên xanh 5,91:1.
- **Trang chủ được dựng lại thứ tự và hình thức** (mục 3).
- Mọi trang con có banner ảnh thật theo nhóm trang; tiêu đề kiểu câu; Header/Footer đồng nhất.
- Lighthouse thật trên máy (xem `QA_REPORT.md`): trang chủ desktop 99/100/100/100, mobile 82/100/100/100 (Performance/Accessibility/Best Practices/SEO) – đo qua server tĩnh cục bộ **không nén gzip, không cache header**.

## 2. Design system

Toàn bộ trong `assets/css/refine.css` (nạp sau cùng; các file CSS gốc giữ nguyên để dễ so sánh/chuyển WP) và được gộp-minify thành `assets/css/site.min.css` khi chạy `node tools/build.mjs`. Chi tiết token, tỷ lệ tương phản, thành phần: `DESIGN_SYSTEM.md`.

| Thay đổi | Lý do |
|---|---|
| Tiêu đề kiểu câu, `clamp()`, ẩn nhãn Anh phụ | Giảm khối chữ in hoa, bớt lặp Việt–Anh; dễ đọc trên mobile |
| `--color-accent-text #B54700` cho chữ cam trên nền trắng | Cam sáng không đạt 4,5:1 khi dùng làm chữ |
| Focus-visible hai lớp | Thấy được trên cả nền sáng và navy |
| Card viền mảnh, bóng chỉ khi hover | Tránh giao diện dashboard/SaaS |
| Cạnh chéo cam/xanh, lưới kỹ thuật, blueprint | Nhận diện lấy từ logo; không che nội dung |

## 3. Trang chủ

| Section | Trước | Sau |
|---|---|---|
| Hero | Slider 3 slide tự chuyển, 3 ảnh ghép, nhiều dòng phụ, CTA tải profile | **Một hero tĩnh**: tiêu đề "Giải pháp công nghiệp toàn diện", slogan, 1 dòng mô tả, **Gọi + Zalo (kèm số)**, link phụ "Tải hồ sơ năng lực" / "Xem dự án"; ảnh Hitachi thật cắt chéo, `srcset` + preload |
| Lĩnh vực | 3 card trắng + ảnh nhỏ | 3 thẻ full-ảnh đánh số 01–03, icon, 5 hạng mục, thẻ giữa lệch nhịp |
| Dự án | Nằm sau 3 section khác, 4 thẻ nhỏ | **Ngay sau lĩnh vực**: Hitachi nổi bật lớn + 3 thẻ ngang (Yamaha, Darfon, Suntory) |
| Giới thiệu | Chia đôi chữ/ảnh | Ảnh lớn + ảnh phụ khung trắng + 4 số liệu (03 / 21 / 12–24 / 24/7 – số liệu cũ, không thêm mới) |
| Giải pháp & sản phẩm | Giữ tab; Stanley có nhãn "Cần bổ sung ảnh" | Giữ tab; mục thiếu ảnh dùng khối chữ |
| Năng lực, Lý do, Quy trình | – | Giữ cấu trúc; chỉnh màu/typography; mobile 1 cột cho thẻ lý do |
| Đối tác | Marquee tự chạy | Lưới 6 ô tĩnh (Yamaha, Hitachi, Sumitomo, Stanley, Suntory, Darfon); chưa có logo nên hiển thị tên chữ + ghi chú |
| Hồ sơ năng lực | Cuốn sách vẽ bằng CSS | **Bìa và trang 2–3 thật của PDF**, kèm định dạng/số trang/ngôn ngữ/dung lượng |
| Báo giá | Ô "ảnh kỹ sư" trống | Ảnh thật lô tủ điện QC; Gọi/Zalo; form có **banner cảnh báo chưa kết nối backend** |

## 4. Trang con

- **Banner ảnh** (cạnh chéo, viền cam) cho about, solutions, mechanical, automation, industrial-equipment, projects, contact, quotation. Mapping ở `BANNERS` trong `tools/lib.mjs`.
- **Dự án**: Hitachi nổi bật 2 cột đầu danh sách, Stanley thẻ ngang (khối chữ) cuối danh sách → lưới 3 cột liền khối; có đếm kết quả, trạng thái rỗng + nút "Xóa bộ lọc".
- **7 trang chi tiết dự án**: thanh thông số nổi bật (lấy từ dữ liệu đã có), sidebar Gọi/Zalo/Báo giá, CTA cuối trang đủ Gọi/Zalo; bỏ ảnh banner trùng ảnh chính; Stanley dùng khối chữ.
- **Liên hệ**: khối hotline (số lớn) + Gọi + Zalo ngay dưới banner; hai địa chỉ nằm sau, nhãn "Chỉ đường", một cột trên mobile.
- **Hồ sơ năng lực**: mock-up bằng ảnh thật; viewer, tải, toàn màn hình giữ nguyên.
- **Giới thiệu / Cơ khí / Tự động hóa / Thiết bị / Giải pháp**: banner mới, tiêu đề, CTA Gọi/Zalo, màu nút; **bố cục nội dung giữ như cũ** (xem mục 7).

## 5. Chuyển đổi và trải nghiệm mobile

- Thanh dưới mobile: 4 mục → **2 nút (Gọi / Zalo)**, cao ≥48px, safe-area iPhone, tự ẩn khi bàn phím mở (focus vào ô nhập), khi lightbox hoặc drawer mở.
- Báo giá và Hồ sơ năng lực vẫn truy cập được: topbar (desktop), drawer (mobile), footer, hero, các CTA cuối trang.
- Header mobile: logo – VI/EN/JA – hamburger; drawer có bẫy focus, Esc, khóa cuộn.
- Form khi chưa có backend: banner cảnh báo **trước khi khách nhập** + nút Gọi/Zalo; cấu hình `rfqOfflineMode: 'cta-only'` ẩn hẳn trường nhập. Không hiện thành công giả, không chuyển sang trang cảm ơn.

## 6. Quyết định thiết kế đáng chú ý

1. **Header cao cố định** thay vì co lại khi cuộn: tránh nội dung bị kéo lên và rung ở ngưỡng cuộn; thay bằng thu logo + đổ bóng.
2. **Bỏ slider/marquee tự chạy**: ba slide chia sẻ cùng thông điệp và làm loãng CTA; marquee cắt tên khách ở mép.
3. **Giữ form RFQ** dù chưa có backend (đúng yêu cầu khách), nhưng cảnh báo rõ.
4. **CSS gộp một file** (`site.min.css`) để giảm số request; file nguồn vẫn tách để chỉnh sửa.
5. **Không thêm số liệu, logo, đối tác, email, tọa độ** chưa được xác nhận.

## 7. Chưa làm / hạn chế (nói rõ)

- **Chưa thiết kế lại sâu** bố cục nội dung các trang Giới thiệu, Cơ khí, Tự động hóa, Thiết bị, Giải pháp (mới đổi banner, typography, CTA, màu). Chưa có sơ đồ tự động hóa, chưa liên kết từng lĩnh vực tới dự án liên quan trong trang Giải pháp.
- **Section Năng lực / Lý do / Quy trình** chỉ chỉnh style, chưa dựng lại bố cục (chưa có ảnh nhà xưởng tổng thể làm nền).
- **Footer mobile chưa dùng accordion**; xếp một cột.
- **Chưa làm** hiệu ứng riêng: hero image reveal, stagger nâng cao, timeline progress theo cuộn.
- **Ảnh**: PDF chỉ có 10 ảnh nên ảnh banner lặp giữa các trang; thiếu ảnh nhà xưởng, kỹ sư, Stanley, logo khách (`ASSET_CHECKLIST.md`).
- **EN/JA**: bản dịch nháp (khóa mới cũng vậy); ~86 khóa vẫn hiển thị tiếng Việt. Chưa kiểm tra bằng người đọc tiếng Nhật.
- **Chưa kiểm tra**: Safari/Firefox, thiết bị thật (iOS/Android), tải PDF trên điện thoại, mở app Zalo/gọi điện thật, trình đọc màn hình. Trình xem PDF nhúng không hiển thị trong Chrome headless khi chụp ảnh (nút tải/mở tab mới vẫn có).
- **Backend RFQ chưa có**.
