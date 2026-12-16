import { Component } from '@angular/core';
import { AdminDataService } from '../admin-data.service';
import { Inquiry, Product, hasStock, isUsedPhone } from '../models';

interface TopItem { product: Product; count: number; }

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['../admin-shared.css', './dashboard.component.css'],
})
export class DashboardComponent {
  products: Product[] = [];
  inquiries: Inquiry[] = [];

  usedOnSale = 0;
  usedReserved = 0;
  newPhoneUnits = 0;
  accessoryUnits = 0;
  serviceCount = 0;
  stockValue = 0;
  soldThisMonth: Product[] = [];
  revenueThisMonth = 0;
  profitThisMonth = 0;
  inquiriesThisWeek = 0;
  pendingInquiries = 0;
  topInquired: TopItem[] = [];
  lowStock: Product[] = [];
  latestProducts: Product[] = [];
  recentInquiries: Inquiry[] = [];

  private productMap = new Map<number, Product>();

  constructor(private data: AdminDataService) {
    this.products = data.getProducts();
    this.inquiries = data.getInquiries();
    this.products.forEach(p => this.productMap.set(p.id, p));
    this.compute();
  }

  productOf(id: number): Product | undefined {
    return this.productMap.get(id);
  }

  private compute(): void {
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
    const weekAgo = now.getTime() - 7 * 86400000;
    const ps = this.products;

    const used = ps.filter(isUsedPhone);
    this.usedOnSale = used.filter(p => p.status === 'available').length;
    this.usedReserved = used.filter(p => p.status === 'reserved').length;
    this.newPhoneUnits = ps.filter(p => p.type === 'phone' && !isUsedPhone(p) && p.status === 'available').reduce((s, p) => s + p.stock, 0);
    this.accessoryUnits = ps.filter(p => p.type === 'accessory' && p.status === 'available').reduce((s, p) => s + p.stock, 0);
    this.serviceCount = ps.filter(p => p.type === 'service' && p.status === 'available').length;

    // Vốn tồn kho: máy cũ chưa bán + (máy mới, phụ kiện) × số lượng
    this.stockValue = ps.reduce((s, p) => {
      if (isUsedPhone(p)) return s + (p.status === 'available' || p.status === 'reserved' ? p.costPrice ?? 0 : 0);
      if (hasStock(p)) return s + (p.costPrice ?? 0) * p.stock;
      return s;
    }, 0);

    // Doanh thu/lãi: hiện chỉ tính được máy cũ (có trạng thái Đã bán). Hàng có số lượng cần thêm "phiếu bán" ở BE.
    this.soldThisMonth = used.filter(p => p.status === 'sold' && p.soldAt && new Date(p.soldAt).getTime() >= monthStart);
    this.revenueThisMonth = this.soldThisMonth.reduce((s, p) => s + p.price, 0);
    this.profitThisMonth = this.soldThisMonth.reduce((s, p) => s + (p.price - (p.costPrice ?? p.price)), 0);

    this.inquiriesThisWeek = this.inquiries.filter(i => new Date(i.createdAt).getTime() >= weekAgo).length;
    this.pendingInquiries = this.inquiries.filter(i => !i.handled).length;

    const counts = new Map<number, number>();
    this.inquiries.forEach(i => counts.set(i.productId, (counts.get(i.productId) ?? 0) + 1));
    this.topInquired = [...counts.entries()]
      .map(([id, count]) => ({ product: this.productMap.get(id)!, count }))
      .filter(x => !!x.product)
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    this.lowStock = ps.filter(p => hasStock(p) && p.status === 'available' && p.stock <= 2)
      .sort((a, b) => a.stock - b.stock);
    this.latestProducts = ps.filter(p => p.type !== 'service').slice(0, 5);
    this.recentInquiries = this.inquiries.slice(0, 5);
  }
}
