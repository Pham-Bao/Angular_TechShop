import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminDataService } from '../admin-data.service';
import {
  Brand, Color, PhoneModel, Product, ProductStatus, ProductType, STATUS_LABELS, TYPE_LABELS,
  hasStock, isUsedPhone, statusesFor,
} from '../models';

type Tab = ProductType | 'all';

@Component({
  selector: 'app-admin-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['../admin-shared.css', './product-list.component.css'],
})
export class ProductListComponent {
  all: Product[] = [];
  brandName = new Map<number, string>();
  colorMap = new Map<number, Color>();
  models: PhoneModel[] = [];
  inquiryCount = new Map<number, number>();

  tab: Tab = 'all';
  keyword = '';
  status: ProductStatus | '' = '';
  phoneModelId: number | '' = '';
  phoneCondition: 'new' | 'used' | '' = '';

  readonly tabs: { key: Tab; label: string }[] = [
    { key: 'all', label: 'Tất cả' },
    ...(Object.entries(TYPE_LABELS) as [ProductType, string][]).map(([key, label]) => ({ key, label })),
  ];
  readonly statusLabels = STATUS_LABELS;
  readonly hasStock = hasStock;
  readonly isUsedPhone = isUsedPhone;
  readonly statusesFor = statusesFor;

  constructor(private data: AdminDataService, route: ActivatedRoute, private router: Router) {
    data.getBrands().forEach(b => this.brandName.set(b.id, b.name));
    data.getColors().forEach(c => this.colorMap.set(c.id, c));
    this.models = data.getPhoneModels();
    route.queryParamMap.subscribe(q => {
      const t = q.get('type') as Tab | null;
      this.tab = t && this.tabs.some(x => x.key === t) ? t : 'all';
    });
    this.reload();
  }

  reload(): void {
    this.all = this.data.getProducts();
    this.inquiryCount.clear();
    this.data.getInquiries().forEach(i => this.inquiryCount.set(i.productId, (this.inquiryCount.get(i.productId) ?? 0) + 1));
  }

  setTab(t: Tab): void {
    this.router.navigate([], { queryParams: { type: t === 'all' ? null : t } });
  }

  countOf(t: Tab): number {
    return t === 'all' ? this.all.length : this.all.filter(p => p.type === t).length;
  }

  get filtered(): Product[] {
    const kw = this.keyword.trim().toLowerCase();
    return this.all.filter(p =>
      (this.tab === 'all' || p.type === this.tab) &&
      (!kw || `${p.code} ${p.name} ${p.storage ?? ''} ${this.colorName(p)} ${p.imei ?? ''}`.toLowerCase().includes(kw)) &&
      (this.status === '' || p.status === this.status) &&
      (this.phoneModelId === '' || p.phoneModelId === +this.phoneModelId || p.compatibleModelIds?.includes(+this.phoneModelId)) &&
      (this.phoneCondition === '' || p.phoneCondition === this.phoneCondition));
  }

  get lowStockCount(): number {
    return this.all.filter(p => hasStock(p) && p.status === 'available' && p.stock <= 2).length;
  }

  colorName(p: Product): string {
    return p.colorId ? this.colorMap.get(p.colorId)?.name ?? '' : '';
  }

  compatibleText(p: Product): string {
    const ids = p.compatibleModelIds ?? [];
    if (!ids.length) return 'Chưa chọn đời máy';
    if (ids.length >= this.models.length) return 'Mọi đời iPhone';
    return this.models.filter(m => ids.includes(m.id)).map(m => m.name.replace('iPhone ', '')).join(', ');
  }

  changeStatus(p: Product, status: ProductStatus): void {
    this.data.setProductStatus(p.id, status);
    this.reload();
  }

  changeStock(p: Product, delta: number): void {
    this.data.adjustStock(p.id, delta);
    this.reload();
  }

  toggleFeatured(p: Product): void {
    this.data.saveProduct({ ...p, isFeatured: !p.isFeatured });
    this.reload();
  }

  remove(p: Product): void {
    if (confirm(`Xoá ${p.code} - ${p.name}? Thao tác này không hoàn tác được.`)) {
      this.data.deleteProduct(p.id);
      this.reload();
    }
  }
}
