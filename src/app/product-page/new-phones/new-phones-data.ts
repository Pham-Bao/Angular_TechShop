export interface PhoneColor {
  name: string;
  hex: string;
  image: string;
}

export interface PhoneOption {
  storage: string;
  price: number;
  originalPrice?: number | null;
  inStock?: boolean;
}

export interface PhoneVersion {
  name: string;
  colors: PhoneColor[];
  options: PhoneOption[];
}

/** Một thẻ trong hàng "Mọi phiên bản". iPhone 18 Pro có hai phiên bản là Pro và Pro Max */
export interface PhoneLine {
  name: string;
  /** Tên hiện trên thẻ nếu khác `name` */
  title?: string;
  /** Ảnh lớn của thẻ. Không có thì dùng ảnh máy theo màu */
  card?: string;
  isNew?: boolean;
  versions: PhoneVersion[];
}

const IMG = 'assets/img/phones/';
const color = (name: string, hex: string, file: string): PhoneColor => ({ name, hex, image: `${IMG}${file}.webp` });

const proColors = (file: string) => [
  color('Đỏ Burgundy', '#4d1822', `${file}-burgundy`),
  color('Xanh Glacier', '#cfdcec', `${file}-glacier`),
  color('Bạc', '#f2f2f2', `${file}-silver`),
  color('Đen', '#3c3c3c', `${file}-black`)
];

/**
 * Danh mục iPhone mới. Giá đang để tạm theo giá niêm yết trên apple.com/vn (tháng 12/2026),
 * shop đổi lại theo giá bán của mình. Máy mới đăng trong admin cùng tên và dung lượng sẽ dùng giá trong admin.
 */
export const PHONE_LINES: PhoneLine[] = [
  {
    name: 'iPhone Duo',
    card: IMG + 'card-duo.webp',
    isNew: true,
    versions: [{
      name: 'iPhone Duo',
      colors: [color('Trắng Star White', '#f7f6f5', 'duo-star-white'), color('Xanh đen Night Sky', '#394452', 'duo-night-sky')],
      options: [{ storage: '256GB', price: 64999000 }, { storage: '512GB', price: 71499000 }, { storage: '1TB', price: 84499000 }, { storage: '2TB', price: 103999000 }]
    }]
  },
  {
    name: 'iPhone 18 Pro',
    title: 'iPhone 18 Pro và iPhone 18 Pro Max',
    card: IMG + 'card-18-pro.webp',
    isNew: true,
    versions: [
      {
        name: 'iPhone 18 Pro',
        colors: proColors('18-pro'),
        options: [{ storage: '256GB', price: 38999000 }, { storage: '512GB', price: 45499000 }, { storage: '1TB', price: 58499000 }, { storage: '2TB', price: 77999000 }]
      },
      {
        name: 'iPhone 18 Pro Max',
        colors: proColors('18-pro-max'),
        options: [{ storage: '256GB', price: 41999000 }, { storage: '512GB', price: 48499000 }, { storage: '1TB', price: 61499000 }, { storage: '2TB', price: 80999000 }]
      }
    ]
  },
  {
    name: 'iPhone Air',
    card: IMG + 'card-air.webp',
    versions: [{
      name: 'iPhone Air',
      colors: [
        color('Xanh da trời', '#d3e6f2', 'air-skyblue'),
        color('Vàng nhạt', '#f3e8d2', 'air-lightgold'),
        color('Trắng mây', '#fcfcfc', 'air-cloudwhite'),
        color('Đen không gian', '#171717', 'air-spaceblack')
      ],
      options: [{ storage: '256GB', price: 34999000 }, { storage: '512GB', price: 41499000 }, { storage: '1TB', price: 54499000 }]
    }]
  },
  {
    name: 'iPhone 17',
    card: IMG + 'card-17.webp',
    versions: [{
      name: 'iPhone 17',
      colors: [
        color('Tím oải hương', '#e0cfee', '17-lavender'),
        color('Xanh lá xô thơm', '#bbc89d', '17-sage'),
        color('Xanh lam khói', '#aabfde', '17-mistblue'),
        color('Trắng', '#fafafa', '17-white'),
        color('Đen', '#3c3f42', '17-black')
      ],
      options: [{ storage: '256GB', price: 28999000 }, { storage: '512GB', price: 35499000 }]
    }]
  },
  {
    name: 'iPhone 17e',
    card: IMG + 'card-17e.webp',
    versions: [{
      name: 'iPhone 17e',
      colors: [color('Hồng', '#f8d9d8', '17e-softpink'), color('Trắng', '#fafafa', '17e-white'), color('Đen', '#4d5154', '17e-black')],
      options: [{ storage: '256GB', price: 21999000 }, { storage: '512GB', price: 28499000 }]
    }]
  },
  {
    name: 'iPhone 16',
    card: IMG + 'card-16.webp',
    versions: [{
      name: 'iPhone 16',
      colors: [
        color('Xanh lưu ly', '#8f9ff0', '16-ultramarine'),
        color('Xanh mòng két', '#a9cfcb', '16-teal'),
        color('Hồng', '#eda3d3', '16-pink'),
        color('Trắng', '#fafafa', '16-white'),
        color('Đen', '#3c4042', '16-black')
      ],
      options: [{ storage: '128GB', price: 24999000 }]
    }]
  },
  {
    // Chưa có giá sẵn: thẻ này chỉ hiện khi admin đang bán iPhone 15 mới
    name: 'iPhone 15',
    versions: [{
      name: 'iPhone 15',
      colors: [
        color('Hồng', '#f7d9dc', '15-pink'),
        color('Vàng', '#f6ebc0', '15-yellow'),
        color('Xanh lá nhạt', '#d3e3cb', '15-green'),
        color('Xanh dương', '#d3e2e9', '15-blue'),
        color('Đen', '#3f4246', '15-black')
      ],
      options: []
    }]
  }
];

const ACC = 'assets/img/accessories/';

/** Vài món tiêu biểu, bấm vào là sang trang Phụ kiện */
export const ACCESSORIES = [
  { name: 'Ốp trong suốt MagSafe', text: 'Nhìn rõ màu máy', image: ACC + 'op-trong-suot.webp' },
  { name: 'Ví da MagSafe', text: 'Để được vài thẻ', image: ACC + 'vi-magsafe.webp' },
  { name: 'Tai nghe không dây', text: 'Kèm hộp sạc', image: ACC + 'airpods.webp' },
  { name: 'Dán bảo vệ camera', text: 'Chống trầy ống kính', image: ACC + 'kinh-camera.webp' },
  { name: 'Cáp sạc', text: 'Dây bện, đầu USB-C', image: ACC + 'cap-sac.webp' }
];
