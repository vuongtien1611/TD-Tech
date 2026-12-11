# Kế hoạch tinh chỉnh UI/UX – TD TECH

*Lập ngày 10/12/2026 sau audit source (HTML sinh ra, CSS, JS, `tools/`, ảnh chụp cũ lưu ở `screenshots/before/`, báo cáo `UI_UX_REVIEW.md`). Kế hoạch này đã được triển khai; kết quả ở `UI_UX_REFINEMENT_REPORT.md`.*

**Nguyên tắc triển khai:** mọi thay đổi HTML nằm ở template trong `tools/` (không sửa tay file `.html` sinh ra, vì sẽ bị ghi đè); lớp CSS mới nằm ở `assets/css/refine.css` (nạp sau cùng); không đổi đường dẫn trang; không đổi dữ liệu dự án/thông số.

Mức ưu tiên: **P0** ảnh hưởng chuyển đổi hoặc khả năng đọc · **P1** ảnh hưởng cảm nhận thương hiệu · **P2** hoàn thiện.

## A. Vấn đề toàn site

| # | Vấn đề trước khi sửa | Phương án | Ưu tiên |
|---|---|---|---|
| A1 | Chữ trắng trên cam `#FF7900` chỉ ~2,6:1 (nút, ô Báo giá mobile) | Chữ/icon navy trên cam (~6,4:1); chữ trắng trên xanh `#0066B3` (~5,9:1); chữ cam dùng làm *text* đổi sang `#B54700` | P0 |
| A2 | Nút cam dành cho "Tải profile" / "Báo giá", Gọi & Zalo không nổi bật | Header, hero, thanh mobile, nút nổi desktop, cuối trang dự án, trang liên hệ: cặp **Gọi điện (cam)** + **Nhắn Zalo (xanh)** | P0 |
| A3 | Thanh dưới mobile 4 mục, Báo giá tô cam | Còn 2 hành động (Gọi / Zalo), safe-area, ẩn khi bàn phím mở / lightbox / drawer | P0 |
| A4 | Tiêu đề in hoa toàn bộ, nhãn Việt–Anh lặp ("VỀ CHÚNG TÔI / ABOUT TD TECH") | Tiêu đề kiểu câu, `clamp()`; nhãn tiếng Anh phụ ẩn | P1 |
| A5 | Banner trang con giống nhau (nền xanh + họa tiết) | Mỗi nhóm trang có ảnh thật riêng + cạnh chéo cam/xanh | P1 |
| A6 | Header: 1 nút cam "Yêu cầu báo giá", dropdown chỉ có icon + tên | Topbar: Báo giá, Hồ sơ năng lực, hotline, VI/EN/JA; menu 5 trang; dropdown có icon ô vuông + mô tả ngắn; mobile: logo – VI/EN/JA – hamburger | P1 |
| A7 | Footer nhiều chữ nhỏ, không có CTA liên hệ rõ | Nền navy có đường chéo, cột Gọi / Zalo / Hồ sơ | P2 |
| A8 | Focus ring mặc định, khó thấy trên nền tối | Focus-visible hai lớp (xanh + viền trắng / trắng + viền navy trên nền tối) | P1 |
| A9 | Placeholder "Cần bổ sung ảnh" hiển thị công khai (Stanley, xe đẩy) | Thẻ typographic (tên khách + nhóm) thay ảnh; ghi nhận thiếu ảnh ở `ASSET_CHECKLIST.md` | P0 |
| A10 | Form RFQ không báo trước là chưa gửi được | Banner cảnh báo ngay đầu form + nút Gọi/Zalo; `rfqOfflineMode: 'cta-only'` ẩn hẳn trường nhập | P0 |
| A11 | Hiệu ứng tự chạy (slider hero 3 ảnh, marquee đối tác) | Bỏ tự chuyển; đối tác hiển thị đủ 6 ô tĩnh | P1 |

## B. Theo từng trang

| Trang | Vấn đề | Phương án |
|---|---|---|
| **index** | Hero slider 3 slide, nhiều chữ; 11 section trùng ý (giới thiệu → lĩnh vực → sản phẩm → năng lực trước dự án); thẻ lĩnh vực là card mẫu; dự án thẻ nhỏ 4 cột; mock-up hồ sơ vẽ bằng CSS; khung "ảnh kỹ sư" trống | Hero tĩnh một ảnh Hitachi + Gọi/Zalo; thứ tự: Hero → Lĩnh vực → **Dự án** → Giới thiệu + số liệu → Giải pháp tiêu biểu → Năng lực → Lý do → Quy trình → Đối tác → Hồ sơ → RFQ; thẻ lĩnh vực full-ảnh đánh số 01–03, lệch nhịp; dự án nổi bật Hitachi + 3 thẻ ngang; mock-up dùng **ảnh bìa và trang thật của PDF**; RFQ dùng ảnh QC tủ điện thật |
| **about** | Dài, ít điểm nhấn | Giữ cấu trúc (thư ngỏ, tầm nhìn, pháp lý dạng bảng, nhân sự, xưởng); banner ảnh xưởng; tiêu đề kiểu câu; CTA Gọi/Zalo |
| **solutions** | Ba khối xen kẽ ổn nhưng chưa dẫn tới dự án liên quan | Giữ bố cục xen kẽ; banner riêng; CTA cuối trang đủ Gọi/Zalo (đề xuất mở rộng: liên kết dự án theo lĩnh vực – xem mục "Chưa làm" trong báo cáo) |
| **mechanical / automation / industrial-equipment** | Cùng banner, CTA báo giá | Banner ảnh riêng (kệ cuộn tôn / tủ điện QC / tủ biến tần); CTA Gọi + Zalo |
| **projects** | 7 thẻ cùng cỡ, hàng cuối lẻ; trạng thái rỗng không có nút xóa | Thẻ Hitachi nổi bật 2 cột, Stanley thẻ ngang 2 cột (dạng chữ), lưới 3 cột liền khối; nút "Xóa bộ lọc" |
| **7 trang chi tiết dự án** | Banner lặp lại ảnh chính; thông số chỉ ở cột phải; CTA chỉ báo giá + số | Bỏ ảnh banner trùng; thanh **thông số nổi bật** dưới ảnh chính; sidebar Gọi + Zalo + Báo giá; CTA cuối trang đủ Gọi/Zalo; Stanley dùng khối typographic |
| **company-profile** | Mock-up vẽ tay | Dùng ảnh bìa/trang thật; giữ viewer, tải, toàn màn hình |
| **contact** | Hai thẻ địa chỉ đứng trước hotline/Zalo; nhãn "Chỉ đường (Google Maps)" xuống dòng | Khối **hotline + Gọi + Zalo** ngay dưới banner; địa chỉ 2 cột, một cột trên mobile; nhãn "Chỉ đường" |
| **quotation** | Aside CTA chỉ Gọi, Zalo là viền | Gọi + Zalo đúng màu; banner riêng; banner cảnh báo backend |
| **privacy-policy / thank-you / 404** | Đồng bộ header/footer mới | Hưởng thiết kế chung; trang cảm ơn vẫn chỉ là trạng thái sau khi có backend |

## C. Không thay đổi (có chủ đích)

Logo, nội dung doanh nghiệp, số liệu (03 / 21 / 12–24 / 24/7), thông số dự án, đường dẫn trang, cấu trúc i18n, cấu hình tập trung `assets/js/config.js`, form RFQ + upload 25 MB, PDF hồ sơ.

## D. Hạn chế đã biết khi lập kế hoạch

- Không có ảnh nhà xưởng tổng thể, ảnh kỹ sư, ảnh dự án Stanley, logo khách hàng → dùng bố cục chữ / ảnh thật sẵn có, ghi trong `ASSET_CHECKLIST.md`.
- EN/JA vẫn là bản dịch nháp; khóa mới thêm cũng là nháp.
- Header giữ chiều cao cố định (không co lại khi cuộn) để tránh nhảy bố cục; chỉ thu logo và đổ bóng.
