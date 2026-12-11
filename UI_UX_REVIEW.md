# Đánh giá giao diện và trải nghiệm website TD TECH

*Ngày đánh giá 10/12/2026 · Bản website trong dự án `td-tech-website`*

## Kết luận

TD TECH đã có nhận diện công nghiệp rõ ràng nhờ xanh navy, điểm nhấn cam và ảnh thi công thực tế. **Việc nên làm trước là đưa “Gọi điện” và “Nhắn Zalo” thành hai hành động dễ thấy nhất**, đúng với mục tiêu anh/chị đã xác nhận. Hiện ảnh chụp trang chủ cho thấy nút cam dành cho tải hồ sơ, còn thanh dưới mobile tô cam nút Báo giá. Khách có thể liên hệ ngay từ nhiều trang, nhưng cách nhấn nút đang dẫn mắt họ về các hành động khác. [Trang chủ desktop](screenshots/desktop-index-1440.png) · [Trang chủ mobile](screenshots/mobile-index-390.png) · [Mẫu điều hướng chung](tools/lib.mjs)

Để giao diện gọn và chuyên nghiệp hơn, nên dùng một ảnh dự án lớn ở đầu trang, giảm các khối nội dung trùng nhau và đưa ví dụ triển khai lên ngay sau ba nhóm giải pháp. Khách có thể hiểu TD TECH làm gì, xem công việc tương tự và liên hệ theo cách họ quen dùng. [Trang chủ hiện tại](screenshots/desktop-index-1440.png)

## Căn cứ đánh giá

- Đối chiếu ảnh chụp sẵn ở desktop 1440 px và mobile 390 px với HTML, CSS và JavaScript của các trang chính. Kiểm tra HTTP tại máy cho thấy 20/20 trang trả về thành công và đều có liên kết hotline 0972.644.264 cùng đường dẫn Zalo cấu hình cho số này. File hồ sơ PDF cũng tải được qua HTTP. [Ảnh chụp giao diện](screenshots/) · [Cấu hình liên hệ](assets/js/config.js)
- Phiên đánh giá chưa có trình duyệt khả dụng để thử tương tác trực tiếp. Chuyển sang ứng dụng gọi điện/Zalo và cách hiển thị trên thiết bị thật vẫn cần xác nhận. Đề xuất về nhu cầu người dùng dựa trên mục tiêu anh/chị cung cấp và vai trò thường gặp của khách hàng B2B, chưa có phỏng vấn hay số liệu truy cập để kiểm chứng. [Báo cáo QA của dự án](QA_REPORT.md)

## Những điểm nên giữ

- **Nhận diện nhất quán.** Xanh navy, đường chéo xanh–cam và kiểu chữ Be Vietnam Pro tạo dấu hiệu nhận biết xuyên suốt. Nền sáng ở phần nội dung giúp ảnh thiết bị, nhà xưởng và bảng thông số dễ đọc. [Hệ thống thiết kế](DESIGN_SYSTEM.md) · [Trang giải pháp](screenshots/desktop-solutions-1440.png)
- **Dự án có bằng chứng để khách tự đối chiếu.** Danh sách có bộ lọc cơ khí và tự động hóa, kèm ô tìm theo tên dự án hoặc khách hàng. Trang Hitachi có ảnh thực tế và bảng thông số. Đây là mẫu phù hợp để trình bày các dự án khác. [Danh sách dự án](screenshots/mobile-projects-390.png) · [Dự án Hitachi](screenshots/desktop-project-hitachi-1440.png)
- **Hồ sơ năng lực hữu ích cho bộ phận mua hàng.** Trang riêng có cả nút tải PDF và xem trực tuyến. Giữ đường dẫn rõ ràng trong menu và trên trang chủ để khách dễ chia sẻ tài liệu nội bộ. [Trang hồ sơ năng lực](screenshots/mobile-company-profile-390.png)

## Cải thiện theo thứ tự ưu tiên

| Ưu tiên | Quan sát hiện tại | Thay đổi đề xuất |
| --- | --- | --- |
| **P0 · Nút liên hệ trên toàn site** | Đầu trang desktop làm nổi “Yêu cầu báo giá”. Thanh dưới mobile có bốn lựa chọn, trong đó “Báo giá” được tô cam. [Desktop](screenshots/desktop-index-1440.png) · [Mobile](screenshots/mobile-index-390.png) | Đưa **Gọi điện** và **Nhắn Zalo** vào vùng dễ thấy của đầu trang desktop. Trên mobile, dùng thanh dưới hai nút có chữ rõ ràng. Dùng cam cho nền nút Gọi điện và đặt Nhắn Zalo ngay cạnh với độ rõ tương đương. Chuyển Báo giá và Hồ sơ vào menu hoặc các vị trí phù hợp trong nội dung. |
| **P0 · Liên hệ và báo giá** | Trang Liên hệ mobile đặt hai thẻ địa chỉ trước hotline và Zalo. Hai cột hẹp khiến nhãn chỉ đường xuống nhiều dòng. Các biểu mẫu hiện chỉ thông báo chưa gửi sau khi khách điền hợp lệ và bấm gửi vì hệ thống nhận yêu cầu chưa được kết nối. [Liên hệ mobile](screenshots/mobile-contact-390.png) · [Xử lý biểu mẫu](assets/js/quotation.js) · [Cấu hình](assets/js/config.js) | Đặt khối **Gọi 0972.644.264** và **Nhắn Zalo** ngay dưới tiêu đề Liên hệ. Đặt hai địa chỉ bên dưới, xếp một cột khi màn hình hẹp và rút nhãn thành “Chỉ đường”. Trong thời gian hệ thống chưa tiếp nhận yêu cầu, thay các biểu mẫu công khai bằng hai nút liên hệ và giữ mục “Nên chuẩn bị gì” trên trang Báo giá. |
| **P0 · Độ dễ đọc của nút** | CSS dùng chữ trắng trên cam `#FF7900` cho các nút chính và ô Báo giá mobile. Tỷ lệ tương phản tính từ hai mã màu khoảng **2,63:1**. [Màu giao diện](assets/css/variables.css) · [Kiểu nút](assets/css/components.css) · [Thanh mobile](assets/css/layout.css) | Dùng chữ và biểu tượng navy `#071E36` trên cam hiện có để đạt khoảng **6,40:1**. Khi chuyển sang cam đậm `#E56A00` lúc rê chuột, cặp màu này vẫn đạt khoảng **5,12:1**. Có thể dùng chữ trắng trên xanh `#0066B3` cho nút Zalo, khoảng **5,91:1**. Kiểm tra thêm viền focus, kích thước vùng bấm và khoảng chừa dưới thanh mobile. |
| **P1 · Đầu trang chủ và bố cục** | Khối đầu trang có ba slide tự chuyển, ảnh ghép, tiêu đề nhiều dòng và cụm điều khiển. Phần giới thiệu, danh mục sản phẩm, năng lực và quy trình kéo dài khoảng cuộn trước và sau nhóm dự án. [Trang chủ desktop](screenshots/desktop-index-1440.png) · [Mẫu trang chủ](tools/pages-home.mjs) | Dùng một khối đầu trang cố định với một ảnh triển khai rõ thiết bị, một tiêu đề ngắn và cặp nút liên hệ. Đưa ba thẻ giải pháp và ba dự án có ảnh lên sau khối mở đầu. Tóm tắt quy trình và năng lực ở trang chủ, liên kết tới trang Giới thiệu cho nội dung dài. |
| **P1 · Giải pháp và chi tiết dự án** | Trang giải pháp và trang dự án có nhiều ảnh, thông số và nội dung kỹ thuật. Khối hành động trong trang Hitachi hiện nhấn Báo giá và có số điện thoại, còn Zalo nằm ở khu vực dùng chung. [Chi tiết Hitachi](screenshots/desktop-project-hitachi-1440.png) · [Mẫu trang dự án](tools/pages-projects.mjs) | Mỗi nhóm giải pháp nên dẫn đến một dự án tương ứng. Ở đầu trang dự án, cho khách thấy hạng mục, ảnh và 2–3 thông số đã xác nhận. Ngay sau phần giải pháp hoặc kết quả, đặt khối “Trao đổi về dự án tương tự” với cả Gọi điện và Nhắn Zalo. |
| **P1 · Hình ảnh và nội dung công khai** | Dự án Stanley hiển thị khung “Cần bổ sung ảnh”. Một số ảnh tủ điện xuất hiện ở nhiều ngữ cảnh. Bộ ảnh hiện thiếu hình tổng thể xưởng và ảnh đặc trưng cho nhóm thiết bị. [Stanley mobile](screenshots/mobile-project-stanley-390.png) · [Danh sách tài nguyên](ASSET_CHECKLIST.md) | Dùng bố cục dạng bài tóm tắt cho Stanley trong thời gian chờ ảnh. Ưu tiên xin ảnh xưởng, máy móc, kiểm định và công trình đã lắp đặt được phép công bố. Chuẩn hóa tỉ lệ ảnh trên thẻ dự án, ví dụ 4:3, và giữ điểm cắt khác nhau theo từng ảnh để hiện đúng thiết bị. Dùng tên khách hàng hoặc logo theo phạm vi đã được duyệt. |
| **P2 · Chữ và giao diện đa ngôn ngữ** | Tiêu đề in hoa dài chiếm nhiều dòng trên mobile. Một số nhãn đang trộn Việt–Anh như “Tải Profile PDF”. EN/JA còn là bản tham khảo và có nội dung chi tiết hiển thị bằng tiếng Việt. [Trang hồ sơ mobile](screenshots/mobile-company-profile-390.png) · [Tình trạng bản dịch](README.md) | Dùng kiểu chữ câu cho tiêu đề dài, giữ in hoa ở nhãn ngắn. Thống nhất cách gọi “Hồ sơ năng lực”. Nếu EN/JA phục vụ khách hàng thường xuyên, ưu tiên duyệt menu, các nút liên hệ, trang giải pháp và một số dự án tiêu biểu trước khi mở rộng bản dịch. |

## Gợi ý bố cục trang chủ

**Đầu trang** → Logo, Giải pháp, Dự án, Hồ sơ năng lực, Liên hệ, Gọi điện và Nhắn Zalo. Trên mobile, nhóm nội dung nằm trong menu, còn hai nút liên hệ nằm ở thanh dưới.

**Khối mở đầu** → Tiêu đề mẫu “Cơ khí và tự động hóa cho nhà máy”. Dòng mô tả “Thiết kế, chế tạo, lắp đặt và cung ứng thiết bị công nghiệp theo yêu cầu.” Dùng một ảnh thi công thật, hai nút “Gọi 0972.644.264” và “Nhắn Zalo”, kèm liên kết chữ “Xem dự án tiêu biểu”.

**Ba nhóm giải pháp** → Cơ khí công nghiệp · Tự động hóa · Thiết bị công nghiệp. Mỗi thẻ dùng một ảnh và một câu mô tả hạng mục khách thường tìm, chẳng hạn “Giá kệ, băng tải và thiết bị nâng hạ” cho cơ khí.

**Dự án tiêu biểu → Năng lực → Liên hệ** → Chọn khoảng ba dự án có ảnh và thông tin đã duyệt. Đặt liên kết tải hồ sơ cạnh tóm tắt năng lực xưởng. Kết trang bằng một khối liên hệ gọn với hai nút cùng nhãn như ở đầu trang.

Về phần nhìn, dùng navy ở đầu trang và khối liên hệ, nền trắng hoặc xanh xám nhạt ở phần nội dung. Để đường chéo và họa tiết kỹ thuật xuất hiện ở một vài vị trí lớn. Dùng viền nhẹ cho thẻ, bỏ bớt chữ in hoa, nhãn song ngữ lặp và hiệu ứng tự chạy. Trên màn hình nhỏ, để ảnh theo sau phần giới thiệu và nút liên hệ để khách nhìn thấy nội dung chính trước khi cuộn.

## Cách kiểm tra sau khi chỉnh

1. **Thử ba hành trình.** Từ trang chủ, khách tìm được nút gọi ngay. Từ trang dự án, khách tìm được nút Zalo để hỏi về hạng mục tương tự. Từ trang liên hệ, khách chọn được giữa gọi, nhắn và chỉ đường. Mời 3–5 người thuộc nhóm khách hàng kỹ thuật hoặc mua hàng thử mà không gợi ý vị trí nút.
2. **Thử trực tiếp trên điện thoại.** Kiểm tra Android và iPhone, cả khi có và chưa có ứng dụng Zalo nếu có thể. Xác nhận đúng tài khoản nhận, đúng số gọi và thanh dưới không che nội dung, kể cả khi mở bàn phím hoặc xem ảnh. Dùng màn hình 320, 390 và 430 px để rà xuống dòng, vùng chạm và khả năng cuộn. Thử thêm thao tác Tab trên desktop.
3. **Xem dữ liệu sau khi đưa lên website.** Nếu có công cụ đo lường, theo dõi lượt bấm Gọi điện và Nhắn Zalo theo trang, vị trí nút và thiết bị. Đối chiếu với số cuộc gọi hoặc tin nhắn thực tế mà đội ngũ ghi nhận để biết bao nhiêu lượt bấm đã thành cuộc trao đổi. Dùng số liệu trước và sau thay đổi nếu có.

## Thông tin TD TECH nên xác nhận

- Số **0972.644.264** có phải đầu mối chính cho cả gọi điện và nhắn Zalo không? Nếu có khung giờ tư vấn hoặc tiếp nhận yêu cầu, dùng khung giờ thực tế khi viết nội dung.
- Giai đoạn tới, TD TECH muốn khách hỏi nhiều nhất về nhóm dịch vụ nào và có dự án nào được phép dùng ảnh làm hình chính?
- Khách hàng nước ngoài có thường truy cập website không? Câu trả lời giúp quyết định nên duyệt bản tiếng Anh hay tiếng Nhật trước và có cần thêm kênh liên hệ đã xác nhận bên cạnh Zalo hay không.
