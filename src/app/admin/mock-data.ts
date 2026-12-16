import { Brand, Color, Inquiry, PhoneModel, Product, ProductType, ShopSetting, TYPE_CODE_PREFIX, Testimonial } from './models';

const daysAgo = (n: number): string => new Date(Date.now() - n * 86400000).toISOString();

export const slugify = (s: string): string =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const formatCode = (type: ProductType, n: number): string =>
  `${TYPE_CODE_PREFIX[type]}-${String(n).padStart(4, '0')}`;

export const MOCK_BRANDS: Brand[] = [
  { id: 1, name: 'Apple', slug: 'apple', logoUrl: 'assets/img/brands/apple.svg' },
  { id: 2, name: 'Anker', slug: 'anker', logoUrl: 'assets/img/brands/anker.svg' },
  { id: 3, name: 'Baseus', slug: 'baseus', logoUrl: 'assets/img/brands/baseus.png' },
  { id: 4, name: 'Hoco', slug: 'hoco', logoUrl: 'assets/img/brands/hoco.svg' },
];

export const MOCK_COLORS: Color[] = [
  { id: 1, name: 'Đen', hex: '#1F2020' },
  { id: 2, name: 'Trắng', hex: '#F5F5F0' },
  { id: 3, name: 'Xanh dương', hex: '#276787' },
  { id: 4, name: 'Hồng', hex: '#F2D4D7' },
  { id: 5, name: 'Xanh lá', hex: '#394C38' },
  { id: 6, name: 'Tím', hex: '#B8AFE6' },
  { id: 7, name: 'Đỏ (PRODUCT)RED', hex: '#BA0C2E' },
  { id: 8, name: 'Vàng', hex: '#F9E479' },
  { id: 9, name: 'Titan tự nhiên', hex: '#BFB8AD' },
  { id: 10, name: 'Titan xanh', hex: '#394555' },
  { id: 11, name: 'Titan trắng', hex: '#F2F1ED' },
  { id: 12, name: 'Titan đen', hex: '#3C3C3D' },
  { id: 13, name: 'Tím đậm', hex: '#594F63' },
  { id: 14, name: 'Xanh lá nhạt', hex: '#CAD4C5' },
  { id: 15, name: 'Xanh mòng két', hex: '#B0D4D2' },
];

export const MOCK_PHONE_MODELS: PhoneModel[] = [
  { id: 1, name: 'iPhone SE 2022', generation: 'SE', releaseYear: 2022, storages: ['64GB', '128GB', '256GB'], colorIds: [1, 2, 7], isActive: true },
  { id: 2, name: 'iPhone 12 mini', generation: '12', releaseYear: 2020, storages: ['64GB', '128GB', '256GB'], colorIds: [1, 2, 3, 5, 6, 7], isActive: true },
  { id: 3, name: 'iPhone 13 mini', generation: '13', releaseYear: 2021, storages: ['128GB', '256GB', '512GB'], colorIds: [1, 2, 3, 4, 5, 7], isActive: true },
  { id: 4, name: 'iPhone 13', generation: '13', releaseYear: 2021, storages: ['128GB', '256GB', '512GB'], colorIds: [1, 2, 3, 4, 5, 7], isActive: true },
  { id: 5, name: 'iPhone 14', generation: '14', releaseYear: 2022, storages: ['128GB', '256GB', '512GB'], colorIds: [1, 2, 3, 6, 7, 8], isActive: true },
  { id: 6, name: 'iPhone 14 Pro Max', generation: '14', releaseYear: 2022, storages: ['128GB', '256GB', '512GB', '1TB'], colorIds: [1, 2, 8, 13], isActive: true },
  { id: 7, name: 'iPhone 15', generation: '15', releaseYear: 2023, storages: ['128GB', '256GB', '512GB'], colorIds: [1, 3, 4, 8, 14], isActive: true },
  { id: 8, name: 'iPhone 15 Pro', generation: '15', releaseYear: 2023, storages: ['128GB', '256GB', '512GB', '1TB'], colorIds: [9, 10, 11, 12], isActive: true },
  { id: 9, name: 'iPhone 16', generation: '16', releaseYear: 2024, storages: ['128GB', '256GB', '512GB'], colorIds: [1, 2, 4, 15], isActive: true },
];

const ALL_MODEL_IDS = MOCK_PHONE_MODELS.map(m => m.id);

type Seed = Partial<Product> & Pick<Product, 'type' | 'price'> & { created: number; sold?: number };

const usedPhone = (s: Partial<Product> & { phoneModelId: number; colorId: number; price: number; created: number; sold?: number }): Seed => ({
  type: 'phone', phoneCondition: 'used', brandId: 1, stock: 1, version: 'VN/A', accessories: 'Máy + cáp',
  warrantyMonths: 3, conditionGrade: 'good', batteryHealth: 90, status: 'available', ...s,
});

const seeds: Seed[] = [
  // ---------- iPhone cũ ----------
  usedPhone({ phoneModelId: 8, colorId: 9, storage: '256GB', conditionGrade: 'like_new', batteryHealth: 98, price: 23990000, originalPrice: 28990000, costPrice: 21500000, imei: '356789110000001', warrantyMonths: 6, accessories: 'Fullbox', description: 'Máy zin nguyên bản, chưa sửa chữa. Còn bảo hành Apple.', isFeatured: true, images: ['assets/img/iphone_15_pro.png'], created: 2 }),
  usedPhone({ phoneModelId: 7, colorId: 4, storage: '128GB', batteryHealth: 95, version: 'LL/A', price: 15490000, costPrice: 13800000, imei: '356789110000002', description: 'Viền có vài vết xước dăm nhỏ, màn đẹp.', images: ['assets/img/iphone15.png'], created: 4 }),
  usedPhone({ phoneModelId: 5, colorId: 6, storage: '128GB', conditionGrade: 'like_new', batteryHealth: 96, price: 13290000, originalPrice: 14990000, costPrice: 11900000, imei: '356789110000003', warrantyMonths: 6, accessories: 'Fullbox', description: 'Đẹp như mới, khách cũ lên đời.', status: 'reserved', images: ['assets/img/iphone14.png'], created: 6 }),
  usedPhone({ phoneModelId: 4, colorId: 3, storage: '128GB', batteryHealth: 89, version: 'LL/A', price: 10490000, costPrice: 9200000, imei: '356789110000004', description: 'Đã thay pin chính hãng.', isFeatured: true, images: ['assets/img/iphone13.png'], created: 8 }),
  usedPhone({ phoneModelId: 3, colorId: 5, storage: '128GB', conditionGrade: 'fair', batteryHealth: 84, version: 'Quốc tế', price: 8290000, costPrice: 7300000, imei: '356789110000005', warrantyMonths: 1, accessories: 'Máy', description: 'Lưng có vết cấn nhỏ góc dưới, chức năng hoàn hảo.', images: ['assets/img/iphone13mini_green.png'], created: 12 }),
  usedPhone({ phoneModelId: 2, colorId: 3, storage: '64GB', batteryHealth: 86, version: 'LL/A', price: 5990000, costPrice: 5100000, imei: '356789110000006', status: 'sold', images: ['assets/img/iphone12mini_blue.png'], created: 20, sold: 3 }),
  usedPhone({ phoneModelId: 1, colorId: 1, storage: '64GB', conditionGrade: 'like_new', batteryHealth: 100, price: 6490000, costPrice: 5600000, imei: '356789110000007', warrantyMonths: 6, accessories: 'Fullbox', description: 'Pin 100%, máy trưng bày.', status: 'sold', images: ['assets/img/iphoneSE.png'], created: 25, sold: 10 }),
  usedPhone({ phoneModelId: 6, colorId: 13, storage: '256GB', batteryHealth: 91, version: 'LL/A', price: 19990000, costPrice: 18100000, imei: '356789110000008', description: 'Face ID, True Tone đầy đủ.', isFeatured: true, images: ['assets/img/iphone14.png'], created: 0 }),

  // ---------- iPhone mới ----------
  { type: 'phone', phoneCondition: 'new', brandId: 1, phoneModelId: 9, colorId: 1, storage: '128GB', version: 'VN/A', accessories: 'Fullbox nguyên seal', price: 19990000, originalPrice: 22990000, costPrice: 18700000, stock: 3, warrantyMonths: 12, description: 'Mới 100% nguyên seal, bảo hành Apple 12 tháng.', status: 'available', isFeatured: true, images: ['assets/img/iphone15.png'], created: 1 },
  { type: 'phone', phoneCondition: 'new', brandId: 1, phoneModelId: 7, colorId: 14, storage: '128GB', version: 'VN/A', accessories: 'Fullbox nguyên seal', price: 16490000, costPrice: 15400000, stock: 1, warrantyMonths: 12, description: 'Mới 100% nguyên seal.', status: 'available', images: ['assets/img/iphone15.png'], created: 7 },

  // ---------- Hàng hoá ----------
  { type: 'accessory', accessoryCategory: 'op_lung', brandId: 3, name: 'Ốp lưng MagSafe trong suốt', compatibleModelIds: [4, 5, 7], price: 150000, costPrice: 60000, stock: 25, warrantyMonths: 0, description: 'Ốp trong suốt chống ố vàng, có nam châm MagSafe.', status: 'available', images: ['assets/img/pk.png'], created: 9 },
  { type: 'accessory', accessoryCategory: 'cuong_luc', brandId: 4, name: 'Kính cường lực full màn', compatibleModelIds: ALL_MODEL_IDS, price: 80000, costPrice: 20000, stock: 60, warrantyMonths: 0, description: 'Dán miễn phí tại shop.', status: 'available', images: [], created: 9 },
  { type: 'accessory', accessoryCategory: 'sac_cap', brandId: 2, name: 'Củ sạc nhanh Anker 20W', compatibleModelIds: ALL_MODEL_IDS, price: 290000, costPrice: 190000, stock: 2, warrantyMonths: 12, description: 'Sạc nhanh PD 20W, nhỏ gọn.', status: 'available', isFeatured: true, images: [], created: 15 },
  { type: 'accessory', accessoryCategory: 'sac_cap', brandId: 3, name: 'Cáp USB-C to Lightning 1m', compatibleModelIds: [1, 2, 3, 4, 5, 6], price: 120000, costPrice: 45000, stock: 0, warrantyMonths: 6, description: '', status: 'available', images: [], created: 15 },
  { type: 'accessory', accessoryCategory: 'pin_du_phong', brandId: 2, name: 'Pin dự phòng MagSafe 5000mAh', compatibleModelIds: [2, 3, 4, 5, 6, 7, 8, 9], price: 590000, costPrice: 420000, stock: 4, warrantyMonths: 12, description: '', status: 'available', images: [], created: 20 },

  // ---------- Dịch vụ ----------
  { type: 'service', serviceCategory: 'thay_pin', name: 'Thay pin iPhone (pin dung lượng chuẩn)', price: 450000, priceFrom: true, duration: '30 phút', warrantyMonths: 6, description: 'Giá tuỳ đời máy. Lấy ngay, không báo lỗi pin.', status: 'available', isFeatured: true, images: [], created: 30, stock: 0 },
  { type: 'service', serviceCategory: 'bao_hanh', name: 'Gói bảo hành mở rộng 6 tháng', price: 300000, priceFrom: false, duration: 'Áp dụng khi mua máy', warrantyMonths: 6, description: '1 đổi 1 trong 30 ngày đầu, bảo hành phần cứng (trừ rơi vỡ, vào nước).', status: 'available', images: [], created: 30, stock: 0 },
  { type: 'service', serviceCategory: 'bao_hanh', name: 'Gói bảo hành mở rộng 12 tháng', price: 550000, priceFrom: false, duration: 'Áp dụng khi mua máy', warrantyMonths: 12, description: '', status: 'available', images: [], created: 30, stock: 0 },
  { type: 'service', serviceCategory: 'sua_chua', name: 'Thay màn hình / kính lưng / sửa main', price: 300000, priceFrom: true, duration: '1–3 ngày', warrantyMonths: 3, description: 'Kiểm tra miễn phí, báo giá trước khi sửa.', status: 'available', images: [], created: 30, stock: 0 },
];

const counters: Record<ProductType, number> = { phone: 0, accessory: 0, service: 0 };

export const MOCK_PRODUCTS: Product[] = seeds.map(({ created, sold, ...s }, i) => {
  const id = i + 1;
  const code = formatCode(s.type, ++counters[s.type]);
  const name = s.type === 'phone' ? MOCK_PHONE_MODELS.find(m => m.id === s.phoneModelId)!.name : s.name!;
  return {
    brandId: null, originalPrice: null, costPrice: null, description: '', status: 'available',
    isFeatured: false, images: [], stock: 0, warrantyMonths: 0,
    ...s,
    id,
    code,
    name,
    slug: slugify(`${name} ${s.storage ?? ''} ${code}`),
    createdAt: daysAgo(created),
    updatedAt: daysAgo(sold ?? created),
    soldAt: sold !== undefined ? daysAgo(sold) : null,
  } as Product;
});

export const MOCK_INQUIRIES: Inquiry[] = [
  { id: 1, productId: 1, channel: 'zalo', handled: false, createdAt: daysAgo(0), note: '' },
  { id: 2, productId: 1, channel: 'call', handled: false, createdAt: daysAgo(0) },
  { id: 3, productId: 9, channel: 'zalo', handled: false, createdAt: daysAgo(0) },
  { id: 4, productId: 16, channel: 'call', handled: false, createdAt: daysAgo(0), note: 'Hỏi thay pin iPhone 11' },
  { id: 5, productId: 4, channel: 'zalo', handled: true, createdAt: daysAgo(1), note: 'Khách hẹn chiều mai qua xem' },
  { id: 6, productId: 3, channel: 'zalo', handled: true, createdAt: daysAgo(2), note: 'Đã cọc 500k' },
  { id: 7, productId: 1, channel: 'zalo', handled: true, createdAt: daysAgo(2) },
  { id: 8, productId: 13, channel: 'zalo', handled: true, createdAt: daysAgo(3) },
  { id: 9, productId: 6, channel: 'zalo', handled: true, createdAt: daysAgo(4), note: 'Đã chốt' },
  { id: 10, productId: 16, channel: 'zalo', handled: true, createdAt: daysAgo(5) },
  { id: 11, productId: 19, channel: 'call', handled: true, createdAt: daysAgo(9) },
];

export const MOCK_TESTIMONIALS: Testimonial[] = [
  { id: 1, customerName: 'Anh Minh', content: 'Máy đẹp đúng như mô tả, shop tư vấn nhiệt tình.', imageUrl: 'assets/img/avt1.JPG', productId: 6, isVisible: true, createdAt: daysAgo(3) },
  { id: 2, customerName: 'Chị Lan', content: 'Giá tốt, bảo hành rõ ràng. Sẽ ủng hộ tiếp.', imageUrl: 'assets/img/avt2.png', productId: 7, isVisible: true, createdAt: daysAgo(10) },
  { id: 3, customerName: 'Bạn Tuấn', content: 'Thay pin nhanh, 30 phút là xong.', productId: 16, isVisible: false, createdAt: daysAgo(30) },
];

export const MOCK_SETTINGS: ShopSetting = {
  shopName: 'MiniPhone',
  zaloPhone: '0900000000',
  hotline: '0900000000',
  address: 'Số 1 Đường ABC, Quận 1, TP.HCM',
  facebookUrl: 'https://facebook.com/miniphone.vn',
  openingHours: '8:30 - 21:30 hằng ngày',
};
