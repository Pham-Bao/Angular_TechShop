import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminDataService } from '../admin-data.service';
import {
  ACCESSORY_CATEGORY_LABELS, AccessoryCategory, Brand, CONDITION_LABELS, Color, ConditionGrade, PhoneModel, Product,
  ProductType, SERVICE_CATEGORY_LABELS, STATUS_LABELS, ServiceCategory, TYPE_LABELS, hasStock, isUsedPhone, statusesFor,
} from '../models';

@Component({
  selector: 'app-admin-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['../admin-shared.css', './product-form.component.css'],
})
export class ProductFormComponent {
  product!: Product;
  isNew = true;
  notFound = false;
  brands: Brand[] = [];
  models: PhoneModel[] = [];
  colors: Color[] = [];
  newImageUrl = '';
  errors: string[] = [];
  saved = false;

  readonly typeOptions = Object.entries(TYPE_LABELS) as [ProductType, string][];
  readonly conditions = Object.entries(CONDITION_LABELS) as [ConditionGrade, string][];
  readonly accessoryCategories = Object.entries(ACCESSORY_CATEGORY_LABELS) as [AccessoryCategory, string][];
  readonly serviceCategories = Object.entries(SERVICE_CATEGORY_LABELS) as [ServiceCategory, string][];
  readonly statusLabels = STATUS_LABELS;
  readonly versions = ['VN/A', 'LL/A', 'ZA/A', 'J/A', 'KH/A', 'Quốc tế', 'Lock'];

  constructor(private data: AdminDataService, route: ActivatedRoute, private router: Router) {
    this.brands = data.getBrands();
    this.models = data.getPhoneModels();
    this.colors = data.getColors();

    const idParam = route.snapshot.paramMap.get('id');
    const typeParam = route.snapshot.queryParamMap.get('type') as ProductType | null;
    const found = idParam ? data.getProduct(+idParam) : undefined;
    if (found) {
      this.product = found;
      this.isNew = false;
    } else {
      this.notFound = !!idParam;
      this.product = data.newProductTemplate(typeParam && TYPE_LABELS[typeParam] ? typeParam : 'phone');
    }
  }

  // ---------- Helpers cho template ----------
  get isUsed(): boolean { return isUsedPhone(this.product); }
  get hasStock(): boolean { return hasStock(this.product); }
  get statuses() { return statusesFor(this.product); }

  /** Đời máy cho ô chọn: đang kinh doanh + đời hiện tại của máy (kể cả đã ngừng) */
  get selectableModels(): PhoneModel[] {
    return this.models.filter(m => m.isActive || m.id === this.product.phoneModelId);
  }

  get currentModel(): PhoneModel | undefined {
    return this.models.find(m => m.id === this.product.phoneModelId);
  }

  get modelColors(): Color[] {
    const ids = this.currentModel?.colorIds ?? [];
    return this.colors.filter(c => ids.includes(c.id));
  }

  get selectedColor(): Color | undefined {
    return this.colors.find(c => c.id === this.product.colorId);
  }

  get displayName(): string {
    const p = this.product;
    if (p.type === 'phone') return [this.currentModel?.name, p.storage, this.selectedColor?.name].filter(Boolean).join(' · ');
    return p.name;
  }

  get profit(): number | null {
    const { price, costPrice } = this.product;
    return price && costPrice ? price - costPrice : null;
  }

  get zaloPreview(): string {
    const p = this.product;
    const what = p.type === 'phone'
      ? `${this.currentModel?.name ?? '...'} ${p.storage ?? ''} ${this.selectedColor?.name ?? ''}`.trim()
      : p.name || '...';
    const verb = p.type === 'service' ? 'Mình muốn hỏi dịch vụ' : 'Mình quan tâm';
    return `${verb} ${p.code} – ${what}, giá ${p.priceFrom ? 'từ ' : ''}${(p.price || 0).toLocaleString('vi-VN')}đ`;
  }

  // ---------- Thao tác ----------
  changeType(t: ProductType): void {
    if (!this.isNew || t === this.product.type) return;
    const keep = { price: this.product.price, description: this.product.description, images: this.product.images };
    this.product = { ...this.data.newProductTemplate(t), ...keep };
  }

  changePhoneCondition(c: 'new' | 'used'): void {
    const p = this.product;
    p.phoneCondition = c;
    if (c === 'used') {
      p.conditionGrade = p.conditionGrade ?? 'good';
      p.batteryHealth = p.batteryHealth ?? 90;
      p.stock = 1;
      p.warrantyMonths = 3;
      p.accessories = 'Máy + cáp';
    } else {
      p.stock = Math.max(p.stock, 1);
      p.warrantyMonths = 12;
      p.accessories = 'Fullbox nguyên seal';
      if (!statusesFor(p).includes(p.status)) p.status = 'available';
    }
  }

  onModelChange(): void {
    const m = this.currentModel;
    if (!m) return;
    if (!m.storages.includes(this.product.storage ?? '')) this.product.storage = m.storages[0];
    if (!m.colorIds.includes(this.product.colorId ?? 0)) this.product.colorId = m.colorIds[0] ?? null;
  }

  toggleCompatible(id: number): void {
    const list = this.product.compatibleModelIds ??= [];
    const i = list.indexOf(id);
    if (i >= 0) list.splice(i, 1); else list.push(id);
  }

  selectCompatible(gen: string | 'all' | 'none'): void {
    if (gen === 'none') { this.product.compatibleModelIds = []; return; }
    const ids = this.models.filter(m => gen === 'all' || m.generation === gen).map(m => m.id);
    this.product.compatibleModelIds = Array.from(new Set([...(this.product.compatibleModelIds ?? []), ...ids]));
  }

  get generations(): string[] {
    return Array.from(new Set(this.models.map(m => m.generation))).filter(Boolean);
  }

  addImageUrl(): void {
    const url = this.newImageUrl.trim();
    if (url) this.product.images.push(url);
    this.newImageUrl = '';
  }

  onFilesPicked(ev: Event): void {
    const input = ev.target as HTMLInputElement;
    Array.from(input.files ?? []).forEach(f => this.resizeToDataUrl(f).then(url => this.product.images.push(url)));
    input.value = '';
  }

  removeImage(i: number): void {
    this.product.images.splice(i, 1);
  }

  moveImage(i: number, dir: -1 | 1): void {
    const j = i + dir;
    const imgs = this.product.images;
    if (j < 0 || j >= imgs.length) return;
    [imgs[i], imgs[j]] = [imgs[j], imgs[i]];
  }

  save(goBack: boolean): void {
    this.errors = this.validate();
    this.saved = false;
    if (this.errors.length) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const result = this.data.saveProduct(this.product);
    if (goBack) {
      this.router.navigate(['/admin/products'], { queryParams: { type: result.type } });
    } else {
      this.product = result;
      this.isNew = false;
      this.saved = true;
      this.router.navigate(['/admin/products', result.id], { replaceUrl: true });
    }
  }

  private validate(): string[] {
    const p = this.product;
    const e: string[] = [];
    if (p.type === 'phone') {
      if (!p.phoneModelId) e.push('Chưa chọn đời máy');
      if (!p.storage) e.push('Chưa chọn dung lượng');
      if (!p.colorId) e.push('Chưa chọn màu');
      if (this.isUsed && (p.batteryHealth == null || p.batteryHealth < 0 || p.batteryHealth > 100)) e.push('Pin phải trong khoảng 0–100%');
    } else if (!p.name.trim()) {
      e.push(p.type === 'service' ? 'Chưa nhập tên dịch vụ' : 'Chưa nhập tên hàng hoá');
    }
    if (p.type === 'accessory' && !p.compatibleModelIds?.length) e.push('Chọn ít nhất 1 đời máy tương thích');
    if (!p.price || p.price <= 0) e.push('Giá bán phải lớn hơn 0');
    if (p.originalPrice && p.originalPrice <= p.price) e.push('Giá gốc (gạch ngang) phải lớn hơn giá bán');
    if (this.hasStock && (p.stock == null || p.stock < 0)) e.push('Số lượng tồn không hợp lệ');
    return e;
  }

  /** Thu nhỏ ảnh về tối đa 1000px để localStorage không bị đầy (BE thật sẽ upload file). */
  private resizeToDataUrl(file: File, max = 1000): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const scale = Math.min(1, max / Math.max(img.width, img.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext('2d')!;
          ctx.fillStyle = '#fff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.8));
        };
        img.src = reader.result as string;
      };
      reader.readAsDataURL(file);
    });
  }
}
