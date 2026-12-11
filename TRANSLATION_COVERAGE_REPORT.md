# Báo cáo độ phủ bản dịch (EN / JA)

Tình trạng: **BẢN NHÁP do AI soạn, chưa được TD TECH hoặc người bản ngữ duyệt.** EN/JA đang `noindex` và có ghi chú nhỏ ở Footer.
Số liệu lấy từ `assets/i18n/*.json` và kết quả `node tools/check-i18n.mjs` (sau lần build cuối).

## Số lượng
| | vi | en | ja |
|---|---|---|---|
| Key giao diện (nhóm theo trang/thành phần) | 411 | 411 | 411 |
| Chuỗi nội dung theo câu gốc (nhóm `data`: dự án, thông số, alt ảnh, thư ngỏ, chính sách…) | 249 | 249 | 249 |
| **Tổng mục trong JSON** | **660** | **660** | **660** |
| Key còn thiếu so với vi | – | **0** | **0** |
| Mục giống hệt tiếng Việt (cố ý: tên pháp lý, địa chỉ, tên người ký, số điện thoại/định dạng) | – | 10 | 7 |

Ba file có cùng bộ key và cùng cấu trúc nhóm: `navigation, header, footer, common, home, about, solutions, mechanical, automation, equipment, projects, profile, contact, quotation, validation, privacy, errorPages, meta, data` (số mục mỗi nhóm giống nhau ở cả ba file).

## Trang đã dịch (20 × 2)
Tất cả 20 trang có bản `en/` và `ja/`: index, about, solutions, mechanical, automation, industrial-equipment, projects, 7 trang dự án (yamaha-dust-collector, yamaha-lifting, hitachi, darfon, suntory, sumitomo, stanley), company-profile, contact, quotation, privacy-policy, thank-you, 404.

## Thành phần đã dịch
Topbar, Header, menu chính + dropdown + mô tả, menu mobile, Hero, breadcrumb, tiêu đề section, giới thiệu, lĩnh vực, dịch vụ, sản phẩm/giải pháp, năng lực, nhãn số liệu, giá trị cốt lõi, quy trình, dự án (danh sách + chi tiết, thông số, chú thích ảnh, alt), hồ sơ năng lực, khách hàng/đối tác (ghi chú), form báo giá (label, placeholder, lựa chọn), thông báo validation/lỗi file/gửi lỗi/chưa có backend, banner "chưa kết nối", bộ lọc/tìm kiếm/empty state/nút xóa lọc, tooltip & aria-label, nút Gọi/Zalo, nút nổi, thanh liên hệ mobile, Footer, 404, cảm ơn, chính sách bảo mật, title/description SEO, nhãn lightbox.

## Giữ nguyên có chủ đích (không dịch)
Tên pháp lý "CÔNG TY TNHH GIẢI PHÁP CÔNG NGHIỆP TD TECH" (hiện ở dòng thứ hai cạnh logo và Footer), địa chỉ trụ sở/xưởng, tên người đại diện, tên khách hàng (Yamaha, Hitachi…), tên ngôn ngữ trong bộ chọn (Tiếng Việt / English / 日本語), số hotline, tên file PDF.

## Phương pháp kiểm tra
- `check-i18n.mjs`: so khớp key 3 ngôn ngữ; quét văn bản + thuộc tính (alt, aria-label, title, placeholder, content) của 40 trang EN/JA tìm ký tự tiếng Việt (ngoài danh sách cho phép trên) và key thô → **không có phát hiện**.
- Chuỗi tiếng Anh còn nằm trong trang JA: chỉ các nhãn phụ ẩn bằng CSS (`/ ABOUT TD TECH`…) và "Hotline / Zalo:"; nhãn phụ dưới số liệu chỉ hiện ở bản vi.

## Chưa làm / cần xác nhận
- Duyệt toàn bộ bản dịch (thuật ngữ cơ khí/tự động hóa, văn phong thư ngỏ, chính sách bảo mật cần rà soát pháp lý).
- Bảng thuật ngữ do người dùng cung cấp được áp dụng cho menu/CTA (ホーム, 会社概要, 事業内容, 施工実績, お問い合わせ, お見積り依頼, 会社案内…); `Gọi điện` hiển thị "電話" / "Call" trong nút ngắn ở header (đầy đủ "電話でのお問い合わせ" chưa dùng vì chiều rộng nút).
- PDF hồ sơ năng lực EN/JA: chưa có.
- Tên miền chính thức (cho hreflang/sitemap/canonical).
