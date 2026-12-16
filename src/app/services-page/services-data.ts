export interface ServiceGroup {
  key: string; // trùng tên ảnh trong assets/img/services
  title: string;
  headline: [string, string]; // tiêu đề trên banner, phần sau có màu cam
  summary: string;
  note: string; // dòng nổi bật trên thẻ, thay bằng giá khi có
  points: string[]; // các ý chính trên thẻ
  items: { name: string; text: string }[];
}

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    key: 'mua-ban',
    headline: ['Mua bán iPhone', 'cũ, mới, trả góp.'],
    title: 'Mua bán iPhone',
    summary: 'Mua, bán, ký gửi và trả góp iPhone cũ, mới. Được tư vấn và kiểm tra máy trước khi xuống tiền.',
    note: 'Có hỗ trợ trả góp',
    points: ['iPhone cũ và mới', 'Nhận ký gửi điện thoại', 'Xem máy trước khi mua'],
    items: [
      { name: 'Mua bán iPhone cũ, mới giá tốt', text: 'Đa dạng dòng máy, dung lượng, màu sắc và phân khúc giá.' },
      { name: 'Mua bán iPhone trả góp', text: 'Hỗ trợ mua máy trả góp, lãi suất 0% theo chương trình và điều kiện áp dụng.' },
      { name: 'Ký gửi điện thoại', text: 'Nhận ký gửi iPhone, hỗ trợ định giá, tìm kiếm khách mua và thanh toán theo thỏa thuận.' },
      { name: 'Tư vấn chọn mua iPhone', text: 'Hỗ trợ so sánh các dòng máy, kiểm tra nhu cầu và lựa chọn sản phẩm phù hợp.' },
      { name: 'Kiểm tra máy trước khi mua', text: 'Hỗ trợ kiểm tra ngoại hình, chức năng và tình trạng thiết bị theo khả năng kỹ thuật.' }
    ]
  },
  {
    key: 'sua-chua',
    headline: ['Bảo hành, sửa chữa', 'kể cả khi hết hạn.'],
    title: 'Bảo hành, sửa chữa',
    summary: 'Bảo hành toàn bộ máy bán ra, sửa phần cứng, phần mềm và hỗ trợ tiếp khi đã hết bảo hành.',
    note: 'Vệ sinh miễn phí',
    points: ['Bảo hành mọi máy bán', 'Sửa cả sau bảo hành', 'Báo giá trước khi sửa'],
    items: [
      { name: 'Bảo hành toàn bộ máy bán ra', text: 'Áp dụng theo chính sách bảo hành và điều kiện cụ thể của từng sản phẩm.' },
      { name: 'Hỗ trợ kỹ thuật sau bán hàng', text: 'Đồng hành cùng khách hàng trong quá trình sử dụng iPhone.' },
      { name: 'Hỗ trợ sửa chữa sau bảo hành', text: 'Khi hết thời gian bảo hành, khách hàng tiếp tục được hỗ trợ sửa chữa với chi phí ưu đãi theo chính sách cửa hàng.' },
      { name: 'Hỗ trợ linh kiện với giá gốc', text: 'Hỗ trợ chi phí linh kiện và thay thế theo giá nhập hoặc giá thỏa thuận, tùy từng trường hợp.' },
      { name: 'Kiểm tra, vệ sinh iPhone miễn phí', text: 'Kiểm tra tình trạng hoạt động và xác định sơ bộ lỗi của thiết bị. Hỗ trợ vệ sinh máy định kỳ theo điều kiện và phạm vi dịch vụ của cửa hàng.' },
      { name: 'Kiểm tra tình trạng pin', text: 'Đánh giá tình trạng pin, khả năng sử dụng và tư vấn khi cần thay thế.' },
      { name: 'Sửa chữa phần cứng, phần mềm', text: 'Tiếp nhận các lỗi màn hình, pin, camera, loa, mic, nguồn, phần mềm và những lỗi khác theo khả năng sửa chữa.' },
      { name: 'Tư vấn trước khi sửa chữa', text: 'Thông báo tình trạng máy, phương án xử lý và chi phí dự kiến trước khi tiến hành.' }
    ]
  },
  {
    key: 'phu-kien',
    headline: ['Phụ kiện iPhone', 'hợp đúng dòng máy.'],
    title: 'Phụ kiện',
    summary: 'Sạc, ốp lưng, cường lực, tai nghe và đồ MagSafe hợp với đúng dòng iPhone bạn đang dùng.',
    note: 'Nhiều mức giá',
    points: ['Sạc, cáp, pin dự phòng', 'Ốp lưng, kính cường lực', 'Tai nghe, đồ MagSafe'],
    items: [
      { name: 'Củ sạc và cáp sạc', text: 'Tư vấn phụ kiện phù hợp với từng dòng iPhone.' },
      { name: 'Ốp lưng và bao da', text: 'Nhiều mẫu mã, phong cách và mức giá.' },
      { name: 'Kính cường lực và miếng dán', text: 'Hỗ trợ lựa chọn và dán bảo vệ màn hình.' },
      { name: 'Tai nghe', text: 'Các dòng tai nghe có dây và không dây tương thích.' },
      { name: 'Pin dự phòng', text: 'Giải pháp sạc tiện lợi khi di chuyển.' },
      { name: 'Phụ kiện MagSafe', text: 'Sạc không dây, ví từ tính và phụ kiện tương thích.' },
      { name: 'Phụ kiện bảo vệ camera', text: 'Hạn chế trầy xước trong quá trình sử dụng.' }
    ]
  },
  {
    key: 'du-lieu',
    headline: ['Cài đặt máy mới,', 'chuyển dữ liệu.'],
    title: 'Cài đặt và dữ liệu',
    summary: 'Cài máy mới, chuyển dữ liệu, sao lưu, cập nhật iOS và bảo mật tài khoản.',
    note: 'Liên hệ báo giá',
    points: ['Chuyển sang máy mới', 'Sao lưu, khôi phục', 'Apple ID chính chủ'],
    items: [
      { name: 'Cài đặt iPhone mới', text: 'Hỗ trợ thiết lập ban đầu và các chức năng cơ bản.' },
      { name: 'Chuyển dữ liệu iPhone', text: 'Chuyển danh bạ, ảnh, video và dữ liệu từ máy cũ sang máy mới.' },
      { name: 'Sao lưu dữ liệu', text: 'Hỗ trợ sao lưu qua iCloud hoặc máy tính.' },
      { name: 'Khôi phục dữ liệu', text: 'Hỗ trợ khôi phục từ bản sao lưu sẵn có khi đáp ứng điều kiện.' },
      { name: 'Cập nhật iOS', text: 'Hướng dẫn cập nhật hệ điều hành phù hợp với thiết bị.' },
      { name: 'Cài đặt và tối ưu thiết bị', text: 'Hỗ trợ sắp xếp ứng dụng, cài đặt thông báo và cấu hình theo nhu cầu.' },
      { name: 'Hỗ trợ Apple ID và iCloud', text: 'Hướng dẫn đăng nhập, bảo mật và khôi phục tài khoản chính chủ.' },
      { name: 'Hỗ trợ xử lý lỗi phần mềm', text: 'Kiểm tra và khắc phục những lỗi phần mềm thông thường.' },
      { name: 'Tư vấn bảo mật dữ liệu', text: 'Hướng dẫn sử dụng Find My, xác thực hai yếu tố và các tính năng bảo vệ tài khoản.' }
    ]
  },
  {
    key: 'giao-nhan',
    headline: ['Giao nhận máy', 'tận nơi.'],
    title: 'Giao nhận tận nơi',
    summary: 'Giao máy tận nhà, gửi liên tỉnh, nhận máy sửa và giao trả theo lịch hẹn.',
    note: 'Liên hệ báo giá',
    points: ['Giao nhà, gửi liên tỉnh', 'Nhận máy sửa tận nơi', 'Kiểm tra máy khi nhận'],
    items: [
      { name: 'Giao iPhone tận nhà', text: 'Giao máy đến địa chỉ khách hàng theo khu vực phục vụ.' },
      { name: 'Giao hàng liên tỉnh', text: 'Hỗ trợ gửi điện thoại qua đơn vị vận chuyển phù hợp.' },
      { name: 'Giao máy theo yêu cầu', text: 'Chủ động sắp xếp thời gian giao nhận theo thỏa thuận.' },
      { name: 'Kiểm tra máy khi nhận', text: 'Hướng dẫn khách kiểm tra ngoại hình, phụ kiện và chức năng theo điều kiện giao dịch.' },
      { name: 'Đóng gói an toàn', text: 'Bảo vệ thiết bị trong quá trình vận chuyển.' },
      { name: 'Nhận máy sửa chữa tận nơi', text: 'Hỗ trợ tiếp nhận thiết bị nếu nằm trong khu vực và phạm vi phục vụ.' },
      { name: 'Giao trả máy sau sửa chữa', text: 'Hỗ trợ giao lại thiết bị cho khách sau khi hoàn tất sửa chữa.' },
      { name: 'Tư vấn và chốt đơn từ xa', text: 'Hỗ trợ khách hàng qua điện thoại, Zalo và mạng xã hội.' },
      { name: 'Hỗ trợ sau giao hàng', text: 'Tiếp nhận phản hồi và hướng dẫn khách hàng sau khi nhận máy.' }
    ]
  }
];

export const PROMISES = [
  { name: 'Bảo hành rõ ràng', text: 'Chính sách bảo hành minh bạch cho các thiết bị bán ra, theo điều kiện áp dụng của từng máy.' },
  { name: 'Hỗ trợ cả sau bảo hành', text: 'Hết thời gian bảo hành vẫn được hỗ trợ kỹ thuật và tư vấn phương án sửa chữa tiết kiệm.' },
  { name: 'Kiểm tra, vệ sinh miễn phí', text: 'Hỗ trợ chăm sóc thiết bị định kỳ theo phạm vi dịch vụ của cửa hàng.' },
  { name: 'Đồng hành lâu dài', text: 'Không chỉ bán điện thoại, mà còn hỗ trợ khách hàng trong suốt quá trình sử dụng.' }
];
