/*
 * TD TECH – shared content data (single source for the build script and the browser).
 * Every fact below comes from "Ho_So_Nang_Luc_TD_TECH.pdf". Do not add invented figures.
 * Fields in Vietnamese are the default content; translations live in assets/i18n/*.json (see tools/translations.mjs).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.TDT_DATA = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  var IMG = 'assets/images/projects/';
  var illustrations = 'assets/images/illustrations/';
  var cartAlt = 'Hình minh họa xe đẩy công nghiệp ba tầng';

  var projects = [
    {
      slug: 'yamaha-dust-collector', file: 'project-yamaha-dust-collector.html', client: 'Yamaha', no: '01',
      title: 'Hệ thống máy lọc bụi & xử lý khí thải công nghiệp',
      area: 'Xử lý môi trường', cats: ['mechanical'], highlight: 'Buồng lọc bụi cỡ lớn · lắp đặt bằng xe cẩu chuyên dụng',
      summary: 'Thiết kế, chế tạo buồng lọc bụi cỡ lớn tích hợp sàn thao tác an toàn, hệ thống đường ống hút và lắp đặt bằng xe cẩu chuyên dụng đạt chuẩn HSE.',
      cover: IMG + 'yamaha-dust-collector.webp', thumb: IMG + 'yamaha-dust-collector-sm.webp', w: 768, h: 1024, pos: 'center 40%',
      specs: [['Khách hàng', 'Yamaha'], ['Nhóm giải pháp', 'Cơ khí – Xử lý môi trường & phụ trợ nhà xưởng'], ['Hạng mục', 'Buồng lọc bụi cỡ lớn, sàn thao tác an toàn, đường ống hút'], ['Thi công', 'Lắp đặt bằng xe cẩu chuyên dụng'], ['Tiêu chuẩn an toàn', 'HSE']],
      requirement: 'Xử lý bụi và khí thải công nghiệp cho nhà máy; thi công lắp đặt thiết bị cỡ lớn phải đáp ứng quy định an toàn lao động HSE của khách hàng.',
      solution: 'TD TECH thiết kế và chế tạo buồng lọc bụi cỡ lớn tích hợp sàn thao tác an toàn, kết hợp hệ thống đường ống hút; thiết bị được lắp đặt bằng xe cẩu chuyên dụng đạt chuẩn HSE.',
      result: 'Hồ sơ năng lực ghi nhận TD TECH đã thiết kế, chế tạo và lắp đặt hạng mục này cho Yamaha. Chưa có số liệu hiệu suất được cung cấp.',
      gallery: [{ src: IMG + 'yamaha-dust-collector.webp', alt: 'Cẩu lắp buồng lọc bụi công nghiệp cỡ lớn tại nhà máy Yamaha', cap: 'Lắp đặt buồng lọc bụi cỡ lớn bằng xe cẩu chuyên dụng.' }]
    },
    {
      slug: 'yamaha-lifting', file: 'project-yamaha-lifting.html', client: 'Yamaha', no: '02',
      title: 'Hệ thống bàn nâng hàng thủy lực công nghiệp 500kg',
      area: 'Thiết bị nâng hạ', cats: ['mechanical'], highlight: 'Tải trọng 500 kg · bạt xếp chuẩn CE',
      summary: 'Chế tạo bàn nâng chịu tải 500 kg tích hợp bạt xếp bảo vệ chống kẹp/chống bụi chuẩn CE và cụm trạm nguồn điều khiển di động.',
      cover: IMG + 'yamaha-lifting-table.webp', thumb: IMG + 'yamaha-lifting-table-sm.webp', w: 768, h: 1024, pos: 'center 55%',
      specs: [['Khách hàng', 'Yamaha'], ['Nhóm giải pháp', 'Cơ khí – Thiết bị nâng hạ'], ['Tải trọng', '500 kg'], ['Bảo vệ an toàn', 'Bạt xếp chống kẹp / chống bụi chuẩn CE'], ['Điều khiển', 'Cụm trạm nguồn điều khiển di động']],
      requirement: 'Bàn nâng hàng thủy lực tải trọng 500 kg, có bảo vệ chống kẹp và chống bụi theo chuẩn CE, điều khiển bằng trạm nguồn di động.',
      solution: 'TD TECH chế tạo bàn nâng chịu tải 500 kg tích hợp bạt xếp bảo vệ chuẩn CE và cụm trạm nguồn điều khiển di động.',
      result: 'Hồ sơ năng lực ghi nhận hạng mục đã được chế tạo cho Yamaha. Chưa có số liệu vận hành được cung cấp.',
      gallery: [{ src: IMG + 'yamaha-lifting-table.webp', alt: 'Bàn nâng thủy lực 500kg tích hợp bạt xếp bảo vệ và cụm điều khiển di động', cap: 'Bàn nâng hàng thủy lực tải trọng 500kg tích hợp bạt xếp bảo vệ an toàn chuẩn CE và cụm điều khiển di động.' }]
    },
    {
      slug: 'hitachi', file: 'project-hitachi.html', client: 'Hitachi', no: '03',
      title: 'Hệ thống giá kệ kho 3 tầng & pallet thép chứa cuộn tôn',
      area: 'Giá kệ & kết cấu chịu tải', cats: ['mechanical'], highlight: 'Pallet chịu tải 2.000 kg/kệ · kệ thép 3 tầng',
      summary: 'Thi công lắp đặt kết cấu khung thép chịu tải nặng trong kho và gia công hàng loạt lô pallet chữ V lót đệm cao su chịu tải 2.000 kg/kệ.',
      cover: IMG + 'hitachi-rack-coils.webp', thumb: IMG + 'hitachi-rack-coils-sm.webp', w: 1024, h: 767, pos: 'center',
      specs: [['Khách hàng', 'Hitachi'], ['Nhóm giải pháp', 'Cơ khí – Giá kệ kho & kết cấu chịu tải nặng'], ['Kết cấu', 'Khung thép 3 tầng chứa cuộn tôn'], ['Pallet', 'Pallet thép chữ V lót đệm cao su'], ['Tải trọng', '2.000 kg/kệ'], ['An toàn', 'Ốp bảo vệ chân cột chuẩn 5S']],
      requirement: 'Giá kệ kết cấu thép chứa cuộn tôn tải trọng nặng và pallet thép chuyên dụng, đáp ứng chuẩn an toàn kho vận 5S.',
      solution: 'TD TECH thi công lắp đặt kết cấu khung thép chịu tải nặng 3 tầng trong kho và gia công hàng loạt lô pallet chữ V lót đệm cao su chống trượt, chịu tải 2.000 kg/kệ; chân cột có ốp bảo vệ.',
      result: 'Theo hồ sơ năng lực, hệ thống giá kệ 3 tầng chứa cuộn tôn đã được đưa vào vận hành thực tế tại nhà máy Hitachi sau khi nghiệm thu chất tải.',
      gallery: [
        { src: IMG + 'hitachi-steel-pallet.webp', alt: 'Lô pallet thép chịu tải 2.000kg lót đệm cao su chống trượt', cap: 'Lô pallet thép chịu tải trọng nặng (Max Load 2.000kg) lót đệm cao su chống trượt – gia công hàng loạt tại xưởng TD TECH cho đối tác Hitachi.' },
        { src: IMG + 'hitachi-rack-frame.webp', alt: 'Khung kết cấu thép giá kệ 3 tầng tại nhà máy Hitachi', cap: 'Thi công lắp dựng hoàn thiện hệ thống khung kết cấu thép chịu tải nặng 3 tầng tại nhà máy Hitachi trước khi nghiệm thu chất tải.' },
        { src: IMG + 'hitachi-rack-coils.webp', alt: 'Giá kệ thép 3 tầng chứa cuộn tôn đang vận hành', cap: 'Hệ thống giá kệ kết cấu thép 3 tầng chứa cuộn tôn tích hợp ốp bảo vệ chân cột an toàn 5S đưa vào vận hành thực tế tại nhà máy Hitachi.' }
      ]
    },
    {
      slug: 'darfon', file: 'project-darfon.html', client: 'Darfon', no: '04',
      title: 'Dây chuyền băng tải lắp ráp 5 line đồng bộ',
      area: 'Băng tải & tự động hóa', cats: ['mechanical', 'automation'], highlight: '5 tuyến băng tải PVC khung nhôm · tủ biến tần',
      summary: 'Thiết kế, chế tạo và lắp đặt 5 tuyến băng tải PVC khung nhôm định hình tích hợp tủ điện biến tần điều khiển tốc độ, giàn đèn và khí nén phòng sạch.',
      cover: IMG + 'control-cabinet-darfon.webp', thumb: IMG + 'control-cabinet-darfon-sm.webp', w: 768, h: 1024, pos: 'center 40%',
      specs: [['Khách hàng', 'Darfon'], ['Nhóm giải pháp', 'Cơ khí + Tự động hóa'], ['Quy mô', '5 tuyến (line) băng tải lắp ráp'], ['Kết cấu', 'Băng tải PVC khung nhôm định hình'], ['Điều khiển', 'Tủ điện biến tần điều khiển tốc độ'], ['Hạng mục kèm theo', 'Giàn đèn, khí nén phòng sạch']],
      requirement: 'Dây chuyền lắp ráp 5 line vận hành trong nhà xưởng phòng sạch, cần điều khiển tốc độ băng tải, chiếu sáng và cấp khí nén.',
      solution: 'TD TECH thiết kế, chế tạo và lắp đặt 5 tuyến băng tải PVC khung nhôm định hình, tích hợp tủ điện biến tần điều khiển tốc độ, giàn đèn và hệ thống khí nén phòng sạch.',
      result: 'Hồ sơ năng lực ghi nhận tủ điện biến tần được tích hợp trực tiếp trên tuyến băng tải lắp ráp tại nhà xưởng phòng sạch của Darfon. Chưa có số liệu năng suất được cung cấp.',
      gallery: [{ src: IMG + 'control-cabinet-darfon.webp', alt: 'Tủ điện điều khiển biến tần tích hợp trên tuyến băng tải lắp ráp Darfon', cap: 'Tủ điện điều khiển biến tần tích hợp trực tiếp trên tuyến băng tải lắp ráp tại nhà xưởng phòng sạch của đối tác Darfon.' }]
    },
    {
      slug: 'suntory', file: 'project-suntory.html', client: 'Suntory', no: '05',
      title: 'Hệ thống giá kệ kho hàng công nghiệp 5 tầng',
      area: 'Giá kệ & kết cấu chịu tải', cats: ['mechanical'], highlight: 'Giá kệ Selective 5 tầng · sơn tĩnh điện',
      summary: 'Thiết kế và lắp đặt hệ thống giá kệ Selective sơn tĩnh điện tải trọng nặng, tích hợp thanh bảo vệ chân kệ đạt chuẩn an toàn kho vận 5S.',
      cover: IMG + 'suntory-rack.webp', thumb: IMG + 'suntory-rack-sm.webp', w: 1024, h: 768, pos: 'center',
      specs: [['Khách hàng', 'Suntory'], ['Nhóm giải pháp', 'Cơ khí – Giá kệ kho & kết cấu chịu tải nặng'], ['Loại kệ', 'Selective 5 tầng'], ['Hoàn thiện', 'Sơn tĩnh điện'], ['An toàn', 'Thanh bảo vệ chân kệ chuẩn 5S']],
      requirement: 'Giá kệ kho công nghiệp tải trọng nặng, đạt chuẩn an toàn kho vận 5S.',
      solution: 'TD TECH thiết kế và lắp đặt hệ thống giá kệ Selective 5 tầng sơn tĩnh điện, tích hợp thanh bảo vệ chân kệ.',
      result: 'Theo hồ sơ năng lực, hệ thống giá kệ kho Selective 5 tầng đã được lắp đặt hoàn thiện cho Tập đoàn Suntory.',
      gallery: [{ src: IMG + 'suntory-rack.webp', alt: 'Hệ thống giá kệ kho Selective 5 tầng sơn tĩnh điện tại Suntory', cap: 'Hệ thống giá kệ kho hàng công nghiệp Selective 5 tầng sơn tĩnh điện tải trọng nặng lắp đặt hoàn thiện cho Tập đoàn Suntory.' }]
    },
    {
      slug: 'sumitomo', file: 'project-sumitomo.html', client: 'Sumitomo', no: '06',
      title: 'Hệ thống hàng rào xếp an toàn kéo giãn di động',
      area: 'Phụ trợ nhà xưởng', cats: ['mechanical'], highlight: 'Gia công hàng loạt · bánh xe khóa phanh',
      summary: 'Gia công hàng loạt hàng rào thép sơn tĩnh điện cảnh báo an toàn 5S, tích hợp bánh xe di động có khóa phanh, đóng gói đạt chuẩn xuất xưởng.',
      cover: IMG + 'sumitomo-fence.webp', thumb: IMG + 'sumitomo-fence-sm.webp', w: 1024, h: 768, pos: 'center',
      specs: [['Khách hàng', 'Sumitomo'], ['Nhóm giải pháp', 'Cơ khí – Phụ trợ nhà xưởng'], ['Sản phẩm', 'Hàng rào xếp kéo giãn di động'], ['Vật liệu', 'Thép sơn tĩnh điện, cảnh báo an toàn 5S'], ['Cơ cấu di chuyển', 'Bánh xe di động có khóa phanh'], ['Hình thức', 'Gia công hàng loạt, kiểm định QC, đóng gói xuất xưởng']],
      requirement: 'Hàng rào cảnh báo an toàn 5S có thể kéo giãn, thu gọn và di chuyển linh hoạt trong nhà xưởng.',
      solution: 'TD TECH gia công hàng loạt hàng rào thép sơn tĩnh điện, tích hợp bánh xe di động có khóa phanh; sản phẩm được kiểm định QC và đóng gói đạt chuẩn xuất xưởng.',
      result: 'Theo hồ sơ năng lực, lô hàng rào đã được gia công, kiểm định QC và đóng gói tại xưởng cơ khí TD TECH cho Tập đoàn Sumitomo.',
      gallery: [{ src: IMG + 'sumitomo-fence.webp', alt: 'Lô hàng rào xếp an toàn kéo giãn di động bọc màng co tại xưởng TD TECH', cap: 'Lô hàng rào xếp an toàn kéo giãn di động gia công, kiểm định QC và đóng gói tại xưởng cơ khí TD TECH cho Tập đoàn Sumitomo.' }]
    },
    {
      slug: 'stanley', file: 'project-stanley.html', client: 'Stanley', no: '07',
      title: 'Sản xuất lô 2.000 xe đẩy thông minh',
      area: 'Gia công hàng loạt', cats: ['mechanical'], highlight: 'Lô 2.000 xe đẩy · gia công theo bản vẽ',
      summary: 'Gia công hàng loạt chuẩn xác theo bản vẽ kỹ thuật, tối ưu kết cấu di chuyển và công năng lưu trữ linh kiện trong nhà xưởng.',
      cover: illustrations + 'industrial-cart.webp', thumb: illustrations + 'industrial-cart-sm.webp', w: 1200, h: 900, pos: 'center', alt: cartAlt, illustration: true,
      specs: [['Khách hàng', 'Stanley'], ['Nhóm giải pháp', 'Cơ khí – Gia công hàng loạt, phụ trợ nhà xưởng'], ['Sản phẩm', 'Xe đẩy thông minh'], ['Số lượng', '2.000 xe'], ['Hình thức', 'Gia công hàng loạt theo bản vẽ kỹ thuật']],
      requirement: 'Sản xuất hàng loạt xe đẩy theo bản vẽ kỹ thuật của khách hàng, tối ưu kết cấu di chuyển và công năng lưu trữ linh kiện trong nhà xưởng.',
      solution: 'TD TECH gia công hàng loạt chuẩn xác theo bản vẽ kỹ thuật, tối ưu kết cấu di chuyển và công năng lưu trữ linh kiện.',
      result: 'Hồ sơ năng lực ghi nhận quy mô 2.000 xe đẩy. Hình minh họa trình bày một mẫu xe đẩy công nghiệp phổ thông.',
      gallery: []
    }
  ];

  var products = [
    { id: 'conveyor', tab: 'conveyor', name: 'Băng tải PVC khung nhôm', desc: 'Băng tải PVC khung nhôm định hình, tích hợp cảm biến đếm sản phẩm và cụm bánh xe di động.', img: IMG + 'conveyor-pvc-sm.webp', alt: 'Băng tải PVC khung nhôm định hình có bánh xe di động' },
    { id: 'lift', tab: 'conveyor', name: 'Bàn nâng thủy lực', desc: 'Bàn nâng hàng thủy lực tải trọng 500kg, bạt xếp bảo vệ chuẩn CE, điều khiển di động.', img: IMG + 'yamaha-lifting-table-sm.webp', alt: 'Bàn nâng thủy lực tích hợp bạt xếp bảo vệ' },
    { id: 'rack', tab: 'rack', name: 'Giá kệ kho công nghiệp', desc: 'Giá kệ Selective nhiều tầng sơn tĩnh điện, kệ kết cấu thép chứa cuộn tôn tải trọng nặng.', img: IMG + 'suntory-rack-sm.webp', alt: 'Giá kệ kho Selective nhiều tầng' },
    { id: 'pallet', tab: 'rack', name: 'Pallet thép chịu tải', desc: 'Pallet thép chữ V lót đệm cao su chống trượt, chịu tải 2.000 kg/kệ.', img: IMG + 'hitachi-steel-pallet-sm.webp', alt: 'Pallet thép chịu tải 2.000kg lót đệm cao su' },
    { id: 'cabinet', tab: 'electric', name: 'Tủ điện điều khiển', desc: 'Tủ PLC, tủ biến tần, tủ phân phối động lực – lắp ráp và kiểm tra QC tại xưởng.', img: IMG + 'control-cabinets-qc-sm.webp', alt: 'Lô tủ điện điều khiển bọc màng co sau kiểm tra QC' },
    { id: 'fence', tab: 'support', name: 'Hàng rào an toàn di động', desc: 'Hàng rào xếp kéo giãn sơn tĩnh điện, bánh xe di động có khóa phanh.', img: IMG + 'sumitomo-fence-sm.webp', alt: 'Hàng rào xếp an toàn kéo giãn di động' },
    { id: 'cart', tab: 'support', name: 'Xe đẩy công nghiệp', desc: 'Xe đẩy thông minh gia công hàng loạt theo bản vẽ, tối ưu lưu trữ linh kiện.', img: illustrations + 'industrial-cart-sm.webp', alt: cartAlt, illustration: true },
    { id: 'dust', tab: 'support', name: 'Hệ thống lọc bụi', desc: 'Buồng lọc bụi cỡ lớn, sàn thao tác an toàn và đường ống hút xử lý khí thải.', img: IMG + 'yamaha-dust-collector-sm.webp', alt: 'Buồng lọc bụi công nghiệp được cẩu lắp tại nhà máy' }
  ];

  var partners = [
    { name: 'Yamaha', logo: 'yamaha.webp' },
    { name: 'Hitachi', logo: 'hitachi.webp' },
    { name: 'Sumitomo', logo: 'sumitomo.webp', showName: true },
    { name: 'Stanley Electric', logo: 'stanley.webp' },
    { name: 'Suntory', logo: 'suntory.webp' },
    { name: 'Darfon', logo: 'darfon.webp' }
  ];

  return { projects: projects, products: products, partners: partners };
});
