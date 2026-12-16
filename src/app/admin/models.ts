// Các model khớp với schema backend dự kiến (Product, Brand, Inquiry, Testimonial, ShopSetting).
// Khi có BE thật chỉ cần thay AdminDataService bằng HttpClient, giữ nguyên các interface này.

/** 3 loại sản phẩm: điện thoại (mới/cũ), hàng hoá (phụ kiện), dịch vụ */
export type ProductType = 'phone' | 'accessory' | 'service';
export type PhoneCondition = 'new' | 'used';
export type ConditionGrade = 'like_new' | 'good' | 'fair';
export type AccessoryCategory = 'op_lung' | 'cuong_luc' | 'sac_cap' | 'tai_nghe' | 'pin_du_phong' | 'khac';
export type ServiceCategory = 'thay_pin' | 'bao_hanh' | 'sua_chua' | 'khac';
export type ProductStatus = 'available' | 'reserved' | 'sold' | 'hidden';
export type InquiryChannel = 'zalo' | 'call';

export interface Brand {
  id: number;
  name: string;
  slug: string;
  logoUrl?: string;
}

/** Màu sắc dùng chung, có mã màu để hiển thị chấm màu trên web */
export interface Color {
  id: number;
  name: string;      // VD: Titan tự nhiên
  hex: string;       // VD: #BFB8AD
}

/** Đời iPhone — cấu hình sẵn dung lượng & màu để đăng máy nhanh, lọc phụ kiện tương thích */
export interface PhoneModel {
  id: number;
  name: string;          // VD: iPhone 15 Pro Max
  generation: string;    // VD: 15, 14, SE
  releaseYear: number;
  storages: string[];    // VD: ['256GB', '512GB', '1TB']
  colorIds: number[];
  isActive: boolean;     // Ẩn đời máy cũ không còn kinh doanh khỏi danh sách chọn
}

export const ALL_STORAGES = ['64GB', '128GB', '256GB', '512GB', '1TB'];

export interface Product {
  id: number;
  type: ProductType;
  code: string;            // MP-xxxx (máy), PK-xxxx (phụ kiện), DV-xxxx (dịch vụ) — khách gửi mã qua Zalo
  slug: string;
  name: string;            // Máy: tự lấy theo đời máy. Hàng hoá/dịch vụ: tự nhập
  brandId?: number | null; // Dịch vụ không cần hãng
  price: number;
  originalPrice?: number | null;
  costPrice?: number | null;   // Giá nhập — chỉ admin thấy
  description: string;
  status: ProductStatus;
  isFeatured: boolean;
  images: string[];
  stock: number;               // Máy mới & phụ kiện: số lượng tồn. Máy cũ luôn = 1. Dịch vụ: không dùng
  warrantyMonths: number;

  // ----- Chỉ cho điện thoại -----
  phoneCondition?: PhoneCondition;
  phoneModelId?: number | null;
  storage?: string;
  colorId?: number | null;
  version?: string;            // VN/A, LL/A, Quốc tế, Lock...
  accessories?: string;        // Phụ kiện kèm theo máy
  // Chỉ máy cũ:
  conditionGrade?: ConditionGrade;
  batteryHealth?: number;
  imei?: string;               // Chỉ admin thấy

  // ----- Chỉ cho hàng hoá -----
  accessoryCategory?: AccessoryCategory;
  compatibleModelIds?: number[];  // Các đời iPhone dùng được

  // ----- Chỉ cho dịch vụ -----
  serviceCategory?: ServiceCategory;
  priceFrom?: boolean;         // true = hiển thị "Từ 500.000 ₫"
  duration?: string;           // VD: 30 phút, 1–2 ngày

  createdAt: string;
  updatedAt: string;
  soldAt?: string | null;      // Chỉ máy cũ
}

export interface Inquiry {
  id: number;
  productId: number;
  channel: InquiryChannel;
  note?: string;
  handled: boolean;
  createdAt: string;
}

export interface Testimonial {
  id: number;
  customerName: string;
  content: string;
  imageUrl?: string;
  productId?: number | null;
  isVisible: boolean;
  createdAt: string;
}

export interface ShopSetting {
  shopName: string;
  zaloPhone: string;
  hotline: string;
  address: string;
  facebookUrl: string;
  openingHours: string;
}

export const TYPE_LABELS: Record<ProductType, string> = {
  phone: 'iPhone',
  accessory: 'Hàng hoá',
  service: 'Dịch vụ',
};

export const TYPE_CODE_PREFIX: Record<ProductType, string> = {
  phone: 'MP',
  accessory: 'PK',
  service: 'DV',
};

export const PHONE_CONDITION_LABELS: Record<PhoneCondition, string> = {
  new: 'Máy mới',
  used: 'Máy cũ',
};

export const CONDITION_LABELS: Record<ConditionGrade, string> = {
  like_new: 'Like new (99%)',
  good: 'Đẹp (95%)',
  fair: 'Trầy nhẹ (90%)',
};

export const ACCESSORY_CATEGORY_LABELS: Record<AccessoryCategory, string> = {
  op_lung: 'Ốp lưng',
  cuong_luc: 'Cường lực',
  sac_cap: 'Sạc / Cáp',
  tai_nghe: 'Tai nghe',
  pin_du_phong: 'Pin dự phòng',
  khac: 'Khác',
};

export const SERVICE_CATEGORY_LABELS: Record<ServiceCategory, string> = {
  thay_pin: 'Thay pin',
  bao_hanh: 'Gói bảo hành',
  sua_chua: 'Hỗ trợ sửa chữa',
  khac: 'Khác',
};

export const STATUS_LABELS: Record<ProductStatus, string> = {
  available: 'Đang bán',
  reserved: 'Đã cọc',
  sold: 'Đã bán',
  hidden: 'Ẩn',
};

/** Trạng thái hợp lệ theo loại: chỉ máy cũ (từng chiếc) mới có Đã cọc / Đã bán */
export function statusesFor(p: Pick<Product, 'type' | 'phoneCondition'>): ProductStatus[] {
  return isUsedPhone(p) ? ['available', 'reserved', 'sold', 'hidden'] : ['available', 'hidden'];
}

export const isUsedPhone = (p: Pick<Product, 'type' | 'phoneCondition'>): boolean =>
  p.type === 'phone' && p.phoneCondition === 'used';

/** Có quản lý số lượng tồn kho không (máy mới + phụ kiện) */
export const hasStock = (p: Pick<Product, 'type' | 'phoneCondition'>): boolean =>
  p.type === 'accessory' || (p.type === 'phone' && p.phoneCondition === 'new');

export const CHANNEL_LABELS: Record<InquiryChannel, string> = {
  zalo: 'Zalo',
  call: 'Gọi điện',
};
