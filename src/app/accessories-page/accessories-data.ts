export interface Accessory {
  name: string;
  text: string;
  image: string; // tên file trong assets/img/accessories
  price?: number; // điền giá thì thẻ hiện giá, bỏ trống thì hiện "Liên hệ báo giá"
  tag?: string; // chữ cam phía trên tên, vd: 'Mới'
}

export interface Feature {
  label: string;
  title: string;
  image: string;
  wide?: boolean; // thẻ ngang thay vì thẻ lớn
  look?: 'dark' | 'light' | 'above'; // ảnh phủ kín thẻ: ảnh tối chữ trắng, ảnh sáng chữ đen, above = chữ ở trên
}

export interface AccessoryTab {
  key: string;
  title: string;
  tiles: (Accessory | Feature)[]; // xếp theo thứ tự này trên lưới 4 cột
}

const CLEAR_CASE: Accessory = { name: 'Ốp lưng MagSafe trong suốt', text: 'Giữ nguyên màu máy', image: 'op-trong-suot.webp' };
const FOLIO: Accessory = { name: 'Bao da iPhone', text: 'Che cả mặt trước và mặt sau', image: 'bao-da.svg' };
const GLASS: Accessory = { name: 'Kính cường lực KingKong', text: 'Chọn và dán tại shop', image: 'cuong-luc.webp' };
const LENS: Accessory = { name: 'Kính bảo vệ camera', text: 'Hạn chế trầy xước ống kính', image: 'kinh-camera.webp' };
const CHARGER: Accessory = { name: 'Củ sạc iPhone', text: 'Hoco, Baseus, Anker', image: 'cu-sac.svg' };
const CABLE: Accessory = { name: 'Cáp sạc iPhone', text: 'Đầu Lightning và USB-C', image: 'cap-sac.webp' };
const BANK: Accessory = { name: 'Pin dự phòng', text: 'Sạc khi đang di chuyển', image: 'pin-du-phong.svg' };
const PUCK: Accessory = { name: 'Sạc không dây MagSafe', text: 'Hít đúng vị trí, khỏi cắm dây', image: 'sac-magsafe.webp' };
const WALLET: Accessory = { name: 'Ví MagSafe', text: 'Gắn sau lưng máy, đựng thẻ', image: 'vi-magsafe.webp' };
const AIRPODS: Accessory = { name: 'AirPods', text: 'Kết nối nhanh với iPhone', image: 'airpods.webp' };
const BUDS: Accessory = { name: 'Tai nghe không dây', text: 'Nhiều mẫu, nhiều mức giá', image: 'tai-nghe-khong-day.svg' };
const WIRED_L: Accessory = { name: 'Tai nghe Lightning', text: 'Cho iPhone 14 trở về trước', image: 'tai-nghe-lightning.svg' };
const WIRED_C: Accessory = { name: 'Tai nghe USB-C', text: 'Cho iPhone 15 trở về sau', image: 'tai-nghe-usb-c.svg' };

// Mỗi tab cần lấp kín lưới 4 cột: thẻ lớn = 4 ô, thẻ ngang = 2 ô, sản phẩm = 1 ô
export const ACCESSORY_TABS: AccessoryTab[] = [
  {
    key: 'noi-bat', title: 'Nổi bật',
    tiles: [
      { label: 'Ốp lưng và bao da', title: 'Thay ốp mới, máy như mới.', image: 'op-mau.webp' },
      CLEAR_CASE, GLASS, CABLE, AIRPODS, WALLET, LENS,
      { label: 'Sạc và pin', title: 'Đủ bộ sạc cho mọi nơi.', image: 'sac-cap-do.webp', wide: true, look: 'dark' }
    ]
  },
  {
    key: 'op', title: 'Ốp và bảo vệ',
    tiles: [{ label: 'Ốp lưng và bao da', title: 'Vừa khít từng dòng iPhone.', image: 'op-xanh.webp' }, CLEAR_CASE, FOLIO, GLASS, LENS]
  },
  {
    key: 'sac', title: 'Sạc và pin',
    tiles: [{ label: 'Củ sạc và cáp', title: 'Đúng chân sạc, đúng máy bạn.', image: 'sac-bo-den.webp', look: 'light' }, CHARGER, CABLE, BANK, PUCK]
  },
  {
    key: 'magsafe', title: 'MagSafe',
    tiles: [{ label: 'MagSafe', title: 'Đưa lại gần là hít.', image: 'magsafe-trang.webp', look: 'above' }, PUCK, WALLET, CLEAR_CASE, BANK]
  },
  {
    key: 'tai-nghe', title: 'Tai nghe',
    tiles: [{ label: 'Tai nghe', title: 'Có dây hay không dây đều có.', image: 'airpods-hop.webp', look: 'dark' }, AIRPODS, BUDS, WIRED_L, WIRED_C]
  }
];

// Hàng icon đầu trang, bấm vào thì mở tab tương ứng. icon = tên file trong assets/img/accessories/icons
export const ACCESSORY_CATEGORIES = [
  { title: 'Ốp lưng và bao da', tab: 'op', icon: 'op-lung' },
  { title: 'Kính cường lực', tab: 'op', icon: 'cuong-luc' },
  { title: 'Củ sạc và cáp', tab: 'sac', icon: 'cu-sac' },
  { title: 'Pin dự phòng', tab: 'sac', icon: 'pin' },
  { title: 'MagSafe', tab: 'magsafe', icon: 'magsafe' },
  { title: 'Tai nghe', tab: 'tai-nghe', icon: 'tai-nghe' },
  { title: 'Bảo vệ camera', tab: 'op', icon: 'camera' }
];

export const SPOTLIGHTS = [
  { title: 'MagSafe cho iPhone của bạn.', text: 'Sạc không dây, ví từ tính và ốp lưng, gắn vào là dính.', image: 'magsafe.webp', tab: 'magsafe', look: 'light' },
  { title: 'Tai nghe cho cả ngày dài.', text: 'AirPods và các dòng tai nghe có dây, không dây hợp với iPhone.', image: 'airpods-den.webp', tab: 'tai-nghe', look: 'photo' },
  { title: 'Bảo vệ màn hình với KingKong.', text: 'Shop giúp bạn chọn đúng loại kính và dán tại chỗ.', image: 'cuong-luc-bo-ba.webp', tab: 'op', look: 'cool' },
  { title: 'Sạc đúng chuẩn, yên tâm dùng.', text: 'Củ, cáp và pin dự phòng của Hoco, Baseus, Anker.', image: 'sac-ban-lam-viec.webp', tab: 'sac', look: 'room' }
];

export const REASONS = [
  { title: 'Chọn đúng dòng máy.', text: 'Bạn nói đang dùng iPhone nào, shop tư vấn món vừa và hợp với máy đó.', icon: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM9 12l2 2 4-4' },
  { title: 'Dán màn hình tại shop.', text: 'Hỗ trợ lựa chọn và dán bảo vệ màn hình, bạn không phải tự dán.', icon: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4' },
  { title: 'Giao tận nơi.', text: 'Giao theo khu vực phục vụ, gửi liên tỉnh qua đơn vị vận chuyển.', icon: 'M2 6h12v10H2zM14 10h4l4 3v3h-8zM6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z' },
  { title: 'Hỏi trước, mua sau.', text: 'Gửi ảnh máy hoặc món bạn cần qua Zalo, shop báo giá cho bạn.', icon: 'M4 5h16v11H11l-5 4v-4H4zM8 9h8M8 12h5' }
];

export const BRANDS = ['Hoco', 'Baseus', 'Anker', 'KingKong', 'DR+'];
