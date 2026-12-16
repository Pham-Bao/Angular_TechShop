import { Injectable } from '@angular/core';
import {
  Brand, Color, Inquiry, PhoneModel, Product, ProductStatus, ProductType, ShopSetting, Testimonial,
  TYPE_CODE_PREFIX, hasStock, isUsedPhone, statusesFor,
} from './models';
import {
  MOCK_BRANDS, MOCK_COLORS, MOCK_INQUIRIES, MOCK_PHONE_MODELS, MOCK_PRODUCTS, MOCK_SETTINGS, MOCK_TESTIMONIALS,
  formatCode, slugify,
} from './mock-data';

interface AdminDb {
  products: Product[];
  brands: Brand[];
  colors: Color[];
  phoneModels: PhoneModel[];
  inquiries: Inquiry[];
  testimonials: Testimonial[];
  settings: ShopSetting;
}

const STORAGE_KEY = 'miniphone_admin_db_v2';
const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v));

/**
 * Dữ liệu giả, lưu trong localStorage.
 * Khi có backend: thay các hàm bên dưới bằng lời gọi HttpClient tới API tương ứng.
 */
@Injectable({ providedIn: 'root' })
export class AdminDataService {
  private db: AdminDb = this.load();

  // ---------- Products ----------
  getProducts(): Product[] {
    return clone(this.db.products).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  getProduct(id: number): Product | undefined {
    const p = this.db.products.find(x => x.id === id);
    return p ? clone(p) : undefined;
  }

  newProductTemplate(type: ProductType): Product {
    const now = new Date().toISOString();
    const base: Product = {
      id: 0, type, code: this.nextCode(type), slug: '', name: '', brandId: null,
      price: 0, originalPrice: null, costPrice: null, description: '', status: 'available',
      isFeatured: false, images: [], stock: 0, warrantyMonths: 0, createdAt: now, updatedAt: now, soldAt: null,
    };
    if (type === 'phone') {
      const model = this.db.phoneModels.find(m => m.isActive);
      return {
        ...base, brandId: this.db.brands.find(b => b.slug === 'apple')?.id ?? null,
        phoneCondition: 'used', phoneModelId: model?.id ?? null, storage: model?.storages[0] ?? '',
        colorId: model?.colorIds[0] ?? null, version: 'VN/A', accessories: 'Máy + cáp',
        conditionGrade: 'good', batteryHealth: 90, imei: '', stock: 1, warrantyMonths: 3,
      };
    }
    if (type === 'accessory') {
      return { ...base, accessoryCategory: 'op_lung', compatibleModelIds: [], stock: 1 };
    }
    return { ...base, serviceCategory: 'thay_pin', priceFrom: false, duration: '' };
  }

  saveProduct(input: Product): Product {
    const p = clone(input);
    const now = new Date().toISOString();
    if (!p.id) {
      p.id = this.nextId(this.db.products);
      p.code = this.nextCode(p.type);
      p.createdAt = now;
    }
    if (p.type === 'phone') {
      p.name = this.db.phoneModels.find(m => m.id === p.phoneModelId)?.name ?? p.name;
    }
    this.normalize(p);
    p.slug = slugify(`${p.name} ${p.storage ?? ''} ${p.code}`);
    p.updatedAt = now;
    const idx = this.db.products.findIndex(x => x.id === p.id);
    if (idx >= 0) this.db.products[idx] = p; else this.db.products.push(p);
    this.persist();
    return clone(p);
  }

  setProductStatus(id: number, status: ProductStatus): void {
    const p = this.db.products.find(x => x.id === id);
    if (!p) return;
    p.status = status;
    p.updatedAt = new Date().toISOString();
    this.normalize(p);
    this.persist();
  }

  adjustStock(id: number, delta: number): void {
    const p = this.db.products.find(x => x.id === id);
    if (!p || !hasStock(p)) return;
    p.stock = Math.max(0, (p.stock ?? 0) + delta);
    p.updatedAt = new Date().toISOString();
    this.persist();
  }

  deleteProduct(id: number): void {
    this.db.products = this.db.products.filter(x => x.id !== id);
    this.db.inquiries = this.db.inquiries.filter(x => x.productId !== id);
    this.persist();
  }

  // ---------- Brands ----------
  getBrands(): Brand[] {
    return clone(this.db.brands);
  }

  saveBrand(input: Brand): void {
    const b = clone(input);
    b.slug = slugify(b.name);
    this.upsert(this.db.brands, b);
    this.persist();
  }

  countProductsOfBrand(brandId: number): number {
    return this.db.products.filter(p => p.brandId === brandId).length;
  }

  deleteBrand(id: number): boolean {
    if (this.countProductsOfBrand(id) > 0) return false;
    this.db.brands = this.db.brands.filter(x => x.id !== id);
    this.persist();
    return true;
  }

  // ---------- Colors ----------
  getColors(): Color[] {
    return clone(this.db.colors);
  }

  saveColor(input: Color): void {
    this.upsert(this.db.colors, clone(input));
    this.persist();
  }

  countProductsOfColor(colorId: number): number {
    return this.db.products.filter(p => p.colorId === colorId).length;
  }

  deleteColor(id: number): boolean {
    if (this.countProductsOfColor(id) > 0) return false;
    this.db.colors = this.db.colors.filter(x => x.id !== id);
    this.db.phoneModels.forEach(m => (m.colorIds = m.colorIds.filter(c => c !== id)));
    this.persist();
    return true;
  }

  // ---------- Phone models (đời máy) ----------
  getPhoneModels(): PhoneModel[] {
    return clone(this.db.phoneModels).sort((a, b) =>
      b.releaseYear - a.releaseYear || a.name.localeCompare(b.name, 'vi', { numeric: true }));
  }

  savePhoneModel(input: PhoneModel): void {
    const m = clone(input);
    this.upsert(this.db.phoneModels, m);
    // Đồng bộ tên các máy đang dùng đời này
    this.db.products.filter(p => p.phoneModelId === m.id).forEach(p => {
      p.name = m.name;
      p.slug = slugify(`${p.name} ${p.storage ?? ''} ${p.code}`);
    });
    this.persist();
  }

  countProductsOfModel(modelId: number): number {
    return this.db.products.filter(p => p.phoneModelId === modelId).length;
  }

  deletePhoneModel(id: number): boolean {
    if (this.countProductsOfModel(id) > 0) return false;
    this.db.phoneModels = this.db.phoneModels.filter(x => x.id !== id);
    this.db.products.forEach(p => {
      if (p.compatibleModelIds) p.compatibleModelIds = p.compatibleModelIds.filter(x => x !== id);
    });
    this.persist();
    return true;
  }

  // ---------- Inquiries ----------
  getInquiries(): Inquiry[] {
    return clone(this.db.inquiries).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  updateInquiry(input: Inquiry): void {
    const idx = this.db.inquiries.findIndex(x => x.id === input.id);
    if (idx >= 0) {
      this.db.inquiries[idx] = clone(input);
      this.persist();
    }
  }

  deleteInquiry(id: number): void {
    this.db.inquiries = this.db.inquiries.filter(x => x.id !== id);
    this.persist();
  }

  // ---------- Testimonials ----------
  getTestimonials(): Testimonial[] {
    return clone(this.db.testimonials).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  saveTestimonial(input: Testimonial): void {
    const t = clone(input);
    if (!t.id) t.createdAt = new Date().toISOString();
    this.upsert(this.db.testimonials, t);
    this.persist();
  }

  deleteTestimonial(id: number): void {
    this.db.testimonials = this.db.testimonials.filter(x => x.id !== id);
    this.persist();
  }

  // ---------- Settings ----------
  getSettings(): ShopSetting {
    return clone(this.db.settings);
  }

  saveSettings(s: ShopSetting): void {
    this.db.settings = clone(s);
    this.persist();
  }

  // ---------- Misc ----------
  resetToMock(): void {
    this.db = this.mockDb();
    this.persist();
  }

  /** Dọn các trường không thuộc loại sản phẩm & giữ trạng thái hợp lệ */
  private normalize(p: Product): void {
    if (!statusesFor(p).includes(p.status)) p.status = 'available';
    if (isUsedPhone(p)) {
      p.stock = 1;
      p.soldAt = p.status === 'sold' ? (p.soldAt ?? new Date().toISOString()) : null;
    } else {
      p.soldAt = null;
      delete p.conditionGrade; delete p.batteryHealth; delete p.imei;
    }
    if (p.type !== 'phone') {
      delete p.phoneCondition; delete p.phoneModelId; delete p.storage; delete p.colorId;
      delete p.version; delete p.accessories;
    }
    if (p.type !== 'accessory') { delete p.accessoryCategory; delete p.compatibleModelIds; }
    if (p.type !== 'service') { delete p.serviceCategory; delete p.priceFrom; delete p.duration; }
    else p.stock = 0;
  }

  /** Mã riêng theo loại: MP-0001, PK-0001, DV-0001 */
  private nextCode(type: ProductType): string {
    const prefix = TYPE_CODE_PREFIX[type] + '-';
    const max = this.db.products
      .filter(p => p.code.startsWith(prefix))
      .reduce((m, p) => Math.max(m, parseInt(p.code.slice(prefix.length), 10) || 0), 0);
    return formatCode(type, max + 1);
  }

  private upsert<T extends { id: number }>(list: T[], item: T): void {
    if (!item.id) {
      item.id = this.nextId(list);
      list.push(item);
    } else {
      const idx = list.findIndex(x => x.id === item.id);
      if (idx >= 0) list[idx] = item; else list.push(item);
    }
  }

  private nextId(list: { id: number }[]): number {
    return list.reduce((m, x) => Math.max(m, x.id), 0) + 1;
  }

  private mockDb(): AdminDb {
    return clone({
      products: MOCK_PRODUCTS, brands: MOCK_BRANDS, colors: MOCK_COLORS, phoneModels: MOCK_PHONE_MODELS,
      inquiries: MOCK_INQUIRIES, testimonials: MOCK_TESTIMONIALS, settings: MOCK_SETTINGS,
    });
  }

  private load(): AdminDb {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw) as AdminDb;
    } catch { /* dữ liệu hỏng -> dùng lại mock */ }
    localStorage.removeItem('miniphone_admin_db_v1');
    const db = this.mockDb();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    return db;
  }

  private persist(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.db));
  }
}
