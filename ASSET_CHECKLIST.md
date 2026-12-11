# Danh sách tài nguyên còn thiếu / cần xác nhận

## Hình ảnh
| Hạng mục | Hiện trạng | Cần bổ sung |
|---|---|---|
| Ảnh nhà xưởng tổng thể / mặt tiền | Dùng [ảnh minh họa xưởng](assets/images/illustrations/fabrication-workshop.webp) trên Trang chủ và Giới thiệu. Ảnh gia công và kiểm định thực tế từ PDF vẫn có trong nội dung năng lực. | Ảnh toàn cảnh xưởng và máy móc thực tế của TD TECH |
| Ảnh hero trang chủ | Dùng ảnh hệ thống giá kệ tại Hitachi từ PDF. | File ảnh gốc độ phân giải cao nếu có |
| Dự án **Stanley** (2.000 xe đẩy) | Dùng [ảnh minh họa xe đẩy công nghiệp](assets/images/illustrations/industrial-cart.webp) trên thẻ sản phẩm, danh sách dự án và trang chi tiết. | Khi có ảnh thực tế, cập nhật `thumb`, `cover`, kích thước và `alt` của dự án trong `assets/js/data.js`, sau đó bỏ cờ `illustration` của dự án. |
| Ảnh tư vấn kỹ thuật | Dùng [ảnh minh họa trao đổi bản vẽ](assets/images/illustrations/engineering-consultation-sm.webp) tại khối Báo giá trên Trang chủ và banner Liên hệ, Báo giá. | Ảnh nhân sự TD TECH (có đồng ý sử dụng) |
| Ảnh nhóm thương mại thiết bị | Dùng [ảnh minh họa linh kiện](assets/images/illustrations/industrial-components-sm.webp) trên Trang chủ, Giải pháp và Thương mại thiết bị. | Ảnh sản phẩm hoặc kho thiết bị thực tế |
| Ảnh tự động hóa | Dùng [ảnh minh họa dây chuyền](assets/images/illustrations/automation-line-sm.webp) trên Trang chủ, Giải pháp và Tự động hóa. | Ảnh toàn cảnh dây chuyền đã triển khai được phép công bố |
| Nguồn ảnh PDF | 10 ảnh đã trích xuất sang `assets/images/projects/` (WebP + bản `-sm`) | Ảnh gốc độ phân giải cao hơn (PDF chỉ có 768–1024px) |

## Logo
- **Logo TD TECH**: đã tách nền từ `logo.png` → `assets/images/logo/` (PNG trong suốt; bản chữ tối cho nền sáng). Tách nền tự động nên nên thay bằng file vector/PNG gốc nếu có.
- **Logo khách hàng**: sáu ảnh WebP nền trong suốt trong [thư mục logo](assets/images/partners/) được dùng ở mục Đối tác & Khách hàng trên Trang chủ và Giới thiệu.

| Khách hàng | Nguồn nhận diện |
| --- | --- |
| Yamaha | Logo Yamaha Motor hiện hành. [Thông báo nhận diện](https://global.yamaha-motor.com/news/2025/0110/logo.html) · [Tệp vector](https://commons.wikimedia.org/wiki/File:Yamaha_Motor_2025.svg) |
| Hitachi | Wordmark từ trang Hitachi Global. [Tệp gốc](https://www.hitachi.com/content/dam/hitachi/common/image/hitachi-logo.png) |
| Sumitomo | Biểu trưng Igeta cấp tập đoàn, hiển thị cạnh tên Sumitomo. [Giới thiệu biểu trưng](https://www.sumitomo.gr.jp/english/history/point/) · [Tệp vector](https://commons.wikimedia.org/wiki/File:The_logo_of_Sumitomo_Group.svg) |
| Stanley | Hồ sơ TD TECH ghi “Stanley”. Website dùng nhận diện Stanley Electric theo ngữ cảnh nhà máy tại Gia Lâm. [Mạng lưới của Stanley Electric](https://www.stanley-electric.com/en/about/locations/) · [Tệp vector](https://commons.wikimedia.org/wiki/File:Stanley_Electric_logo.svg) |
| Suntory | Wordmark Suntory Holdings. [Giới thiệu nhận diện](https://www.suntory.com/sustainability/story/020/) · [Tệp vector](https://commons.wikimedia.org/wiki/File:SUNTORY_logo.svg) |
| Darfon | Logo từ website Darfon Electronics. [Tệp gốc](https://www.darfon.com.tw/Content/Home/styles/images/logo.png) |

## Thông tin cần xác nhận
- Email chính thức (ảnh mẫu có `lienhe@tdtech.vn` nhưng chưa được xác nhận nên **không** đưa vào website).
- Toạ độ/bản đồ nhúng của trụ sở và xưởng (hiện chỉ có link chỉ đường theo địa chỉ).
- Tên miền chính thức (canonical, Open Graph URL) – `config.js` / thẻ `<link rel=canonical>`.
- Thương hiệu thiết bị (Siemens, Omron, SMC…) chỉ là danh mục “có thể cung cấp” theo hồ sơ; **chưa** xác nhận đại lý ủy quyền.
- Số liệu hiệu suất/kết quả dự án: chưa có → website không đưa số liệu nào ngoài PDF.
- Kênh mạng xã hội (YouTube, LinkedIn, Facebook…) – chưa có nên không hiển thị.

## Tài liệu & bản dịch
- Profile PDF tiếng Anh / tiếng Nhật: chưa có (chỉ bản VI). Khai báo trong `assets/js/config.js` → `profiles`.
- Bản dịch EN/JA: đã có đủ 20 trang (`en/`, `ja/`) nhưng là **bản nháp do AI soạn**, đang `noindex` và có ghi chú nhỏ ở Footer. Cần người bản ngữ/TD TECH duyệt rồi đổi `status` trong `tools/locales.mjs` (xem `TRANSLATION_COVERAGE_REPORT.md`).
- Chính sách bảo mật: bản nháp, cần rà soát pháp lý.
- Font tiếng Nhật: đã đóng gói bản Noto Sans JP rút gọn (OFL, `assets/fonts/`, chỉ tải trên trang `/ja/`); chạy lại `tools/subset-ja-font.py` sau khi sửa bản dịch JA.

## Bổ sung sau đợt tinh chỉnh UI/UX (12/2026)
| Hạng mục | Hiện trạng | Cần |
|---|---|---|
| Banner trang con | Giới thiệu, Tự động hóa, Thương mại thiết bị, Liên hệ và Báo giá có banner mới gắn nhãn “Ảnh minh họa AI”. | Ảnh thực tế được duyệt theo từng hạng mục ở bảng Hình ảnh |
| Mock-up Hồ sơ năng lực | Dùng ảnh bìa & trang 2–3 **thật** của PDF (`assets/images/profile/`) | Cập nhật ảnh khi có bản PDF mới |
| PDF EN/JA | Chỉ có bản tiếng Việt (8 trang, ~1,2 MB); hiển thị rõ ngôn ngữ | Bản EN/JA chính thức → khai báo `profiles.en/ja` trong `config.js` |
| Bản dịch EN/JA | Đủ 411 key + 249 chuỗi nội dung, đã dịch toàn bộ trang; vẫn là nháp chưa duyệt | Bản dịch đã duyệt |
| Email, tọa độ bản đồ, tên miền, mạng xã hội | Chưa có → không hiển thị | Thông tin chính thức |

## Nguồn ảnh minh họa

Năm ảnh được tạo bằng công cụ ImageGen tích hợp và lưu dưới dạng WebP trong [thư mục ảnh minh họa](assets/images/illustrations/). Trên website, các ảnh này có nhãn “Ảnh minh họa AI”.

<details>
<summary>Prompt dùng để tạo ảnh</summary>

- **`industrial-cart`** — Use case: product-mockup. Website image for a Vietnamese B2B industrial fabrication catalogue and an explicitly labeled illustration beside a case study. Generate a realistic but clearly staged studio product image of one generic custom factory parts trolley, with a dark navy powder-coated square-steel frame, three flat steel shelves with shallow lips, a stable push handle and four plausible swivel castors, standing on a light neutral industrial studio floor. Show the full object, angled three-quarter view, with generous breathing room and soft shadows. Small muted blue parts bins on a single shelf can clarify the application. Landscape 4:3 composition, centered so the frame is safe for thumbnails. Premium restrained editorial industrial photography, readable geometry. No people, brand marks, serial numbers, labels, text or watermark. This is a generic product illustration, with no reference to a named customer or specific delivered project.

- **`fabrication-workshop`** — Use case: photorealistic-natural. Landscape editorial photograph to illustrate general industrial fabrication capability on a Vietnamese B2B website. An orderly medium-scale metal fabrication workshop with a broad aisle, steel worktables, a guard-enclosed machine and organized raw square tubing. Clean but lived-in concrete and painted machine surfaces. Tall industrial roof, cool daylight, subtle safety yellow accents, calm realistic atmosphere. Wide landscape 3:2 or 16:9 composition, foreground uncluttered, main machinery in middle and right with space to crop from left, retain strong full scene as a standalone card. No visible company name, no logos, no signage or legible text, no watermark. Generic workshop, no claim about any real facility.

- **`automation-line`** — Use case: photorealistic-natural. Wide landscape editorial industrial image for a factory automation solutions banner. In a clean mid-sized factory, show a plausible compact modular production line, guarded conveyor and an arm-mounted HMI touchscreen showing simple abstract muted indicator blocks, with neatly routed cable carriers. Main enclosure and HMI grouped toward the right half, allowing a wide panoramic crop without cutting the key subject. Eye-level three-quarter view, steel and neutral blue-gray tones, evenly lit with believable factory light. No people, logotypes, readable screen text, watermarks, or science-fiction styling.

- **`industrial-components`** — Use case: product-mockup. Wide landscape editorial catalogue photography for a B2B industrial parts supplier. On a clean steel workbench, display a coherent set of unbranded common factory components: compact gray PLC modules with terminal blocks, an industrial photoelectric sensor, a compact pneumatic cylinder with push-in fittings, and a few clearly separated metal connectors. Softly defocused stocked shelving in the background. Balanced natural daylight, premium neutral blue-gray tones with subtle orange accents. Keep items large, centered to right and comfortably within frame so the photo works in both wide banners and 4:3 cards. No humans, brand marks, readable numbers or text, watermarks or packaging logos.

- **`engineering-consultation`** — Use case: photorealistic-natural. Landscape editorial photo for a Vietnam-based industrial solutions website contact and quotation panel. In a clean engineering workspace adjacent to a factory, only the hands and forearms of two anonymous engineers review a technical drawing spread on a workbench, with a caliper and a small machined metal sample. One hand points to the drawing using a pencil, anatomically natural. Frame the consultation props and hands in the central-right area with enough margin for a panoramic crop. Calm cool blue-gray palette, window light, believable textures and a restrained B2B editorial style. No faces, no logos, no readable text, no watermark. Illustration of a typical consultation, with no real employee or facility depicted.

</details>
