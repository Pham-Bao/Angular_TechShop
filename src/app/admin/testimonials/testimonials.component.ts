import { Component } from '@angular/core';
import { AdminDataService } from '../admin-data.service';
import { Product, Testimonial } from '../models';

@Component({
  selector: 'app-admin-testimonials',
  template: `
    <div class="page-head">
      <div><h1>Đánh giá khách</h1><p>Hiển thị ở trang "Tri ân khách hàng"</p></div>
      <button class="btn btn-primary" (click)="startNew()" *ngIf="!editing">+ Thêm đánh giá</button>
    </div>

    <div class="card-box mb-3" *ngIf="editing">
      <h2 class="fs-6 fw-bold mb-3">{{ editing.id ? 'Sửa đánh giá' : 'Thêm đánh giá' }}</h2>
      <div class="row g-3">
        <div class="col-md-4">
          <label class="form-label">Tên khách *</label>
          <input class="form-control" [(ngModel)]="editing.customerName" name="customerName">
        </div>
        <div class="col-md-4">
          <label class="form-label">Sản phẩm đã mua / dịch vụ</label>
          <select class="form-select" [(ngModel)]="editing.productId" name="productId">
            <option [ngValue]="null">— Không chọn —</option>
            <option *ngFor="let p of products" [ngValue]="p.id">{{ p.code }} · {{ p.name }} {{ p.storage ?? '' }}</option>
          </select>
        </div>
        <div class="col-md-4">
          <label class="form-label">Link ảnh khách nhận máy</label>
          <input class="form-control" [(ngModel)]="editing.imageUrl" name="imageUrl" placeholder="assets/img/...">
        </div>
        <div class="col-12">
          <label class="form-label">Nội dung *</label>
          <textarea class="form-control" rows="3" [(ngModel)]="editing.content" name="content"></textarea>
        </div>
        <div class="col-12 d-flex align-items-center gap-3">
          <div class="form-check form-switch m-0">
            <input class="form-check-input" type="checkbox" id="tvis" [(ngModel)]="editing.isVisible" name="isVisible">
            <label class="form-check-label" for="tvis">Hiển thị trên web</label>
          </div>
          <div class="flex-grow-1"></div>
          <span class="text-danger small" *ngIf="error">{{ error }}</span>
          <button class="btn btn-light" (click)="editing = null">Huỷ</button>
          <button class="btn btn-primary" (click)="save()">Lưu</button>
        </div>
      </div>
    </div>

    <div class="t-grid">
      <div class="card-box t-card" *ngFor="let t of list" [class.dim]="!t.isVisible">
        <div class="d-flex gap-3">
          <img *ngIf="t.imageUrl; else noAvt" [src]="t.imageUrl" class="avt" alt="">
          <ng-template #noAvt><div class="avt avt-empty">{{ t.customerName.charAt(0) }}</div></ng-template>
          <div class="flex-grow-1 min-w-0">
            <div class="fw-semibold">{{ t.customerName }}</div>
            <div class="muted" *ngIf="productName(t.productId) as pn">Mua {{ pn }}</div>
            <div class="muted">{{ t.createdAt | date:'dd/MM/yyyy' }} · {{ t.isVisible ? 'Đang hiện' : 'Đang ẩn' }}</div>
          </div>
        </div>
        <p class="mt-2 mb-3">“{{ t.content }}”</p>
        <div class="d-flex gap-2">
          <button class="btn btn-sm btn-outline-secondary" (click)="toggle(t)">{{ t.isVisible ? 'Ẩn' : 'Hiện' }}</button>
          <button class="btn btn-sm btn-outline-primary" (click)="edit(t)">Sửa</button>
          <button class="btn btn-sm btn-outline-danger" (click)="remove(t)">Xoá</button>
        </div>
      </div>
    </div>
    <div class="card-box empty" *ngIf="list.length === 0">Chưa có đánh giá nào</div>
  `,
  styleUrls: ['../admin-shared.css'],
  styles: [`
    .t-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 12px; }
    .t-card.dim { opacity: .6; }
    .avt { width: 48px; height: 48px; border-radius: 50%; object-fit: cover; flex-shrink: 0; }
    .avt-empty { background: #0071e3; color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700; }
    .min-w-0 { min-width: 0; }
  `],
})
export class TestimonialsComponent {
  list: Testimonial[] = [];
  products: Product[] = [];
  editing: Testimonial | null = null;
  error = '';

  constructor(private data: AdminDataService) {
    this.products = data.getProducts();
    this.reload();
  }

  reload(): void {
    this.list = this.data.getTestimonials();
  }

  productName(id?: number | null): string {
    const p = id ? this.products.find(x => x.id === id) : undefined;
    return p ? `${p.name} ${p.storage ?? ''}`.trim() : '';
  }

  startNew(): void {
    this.error = '';
    this.editing = { id: 0, customerName: '', content: '', imageUrl: '', productId: null, isVisible: true, createdAt: '' };
  }

  edit(t: Testimonial): void {
    this.error = '';
    this.editing = { ...t };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  save(): void {
    if (!this.editing) return;
    if (!this.editing.customerName.trim() || !this.editing.content.trim()) {
      this.error = 'Cần nhập tên khách và nội dung';
      return;
    }
    this.data.saveTestimonial(this.editing);
    this.editing = null;
    this.reload();
  }

  toggle(t: Testimonial): void {
    this.data.saveTestimonial({ ...t, isVisible: !t.isVisible });
    this.reload();
  }

  remove(t: Testimonial): void {
    if (!confirm(`Xoá đánh giá của ${t.customerName}?`)) return;
    this.data.deleteTestimonial(t.id);
    this.reload();
  }
}
