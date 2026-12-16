import { Component } from '@angular/core';
import { AdminDataService } from '../admin-data.service';
import { Inquiry, Product } from '../models';

@Component({
  selector: 'app-admin-inquiries',
  template: `
    <div class="page-head">
      <div>
        <h1>Khách liên hệ</h1>
        <p>Mỗi lần khách bấm "Chat Zalo" hoặc "Gọi" trên trang máy sẽ được ghi lại ở đây</p>
      </div>
      <div class="btn-group">
        <button class="btn btn-sm" [class.btn-dark]="filter === 'pending'" [class.btn-outline-dark]="filter !== 'pending'" (click)="filter = 'pending'">
          Chưa xử lý ({{ pendingCount }})
        </button>
        <button class="btn btn-sm" [class.btn-dark]="filter === 'all'" [class.btn-outline-dark]="filter !== 'all'" (click)="filter = 'all'">
          Tất cả ({{ inquiries.length }})
        </button>
      </div>
    </div>

    <div class="card-box p-0">
      <div class="table-responsive">
        <table class="table table-admin">
          <thead>
            <tr><th class="ps-3">Thời gian</th><th>Kênh</th><th>Sản phẩm</th><th>Ghi chú</th><th class="text-center">Đã xử lý</th><th class="pe-3"></th></tr>
          </thead>
          <tbody>
            <tr *ngFor="let i of shown" [class.table-warning]="!i.handled">
              <td class="ps-3 text-nowrap">{{ i.createdAt | date:'HH:mm dd/MM/yyyy' }}</td>
              <td><span class="badge bg-light text-dark border">{{ i.channel | label:'channel' }}</span></td>
              <td>
                <ng-container *ngIf="productOf(i.productId) as p; else gone">
                  <a [routerLink]="['/admin/products', p.id]" class="text-decoration-none text-dark">
                    <span class="mono muted">{{ p.code }}</span> <b>{{ p.name }} {{ p.storage ?? '' }}</b>
                  </a>
                  <div class="muted">{{ p.price | vnd }} · {{ p.status | label:'status' }}</div>
                </ng-container>
                <ng-template #gone><span class="muted">Sản phẩm đã xoá</span></ng-template>
              </td>
              <td style="min-width:220px">
                <input class="form-control form-control-sm" [(ngModel)]="i.note" [name]="'note' + i.id"
                       (blur)="save(i)" placeholder="VD: hẹn qua xem, đã cọc...">
              </td>
              <td class="text-center">
                <input class="form-check-input" type="checkbox" [(ngModel)]="i.handled" [name]="'h' + i.id" (ngModelChange)="save(i)">
              </td>
              <td class="text-end pe-3">
                <button class="btn btn-sm btn-outline-danger" (click)="remove(i)">Xoá</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="empty" *ngIf="shown.length === 0">Không có liên hệ nào</div>
    </div>
  `,
  styleUrls: ['../admin-shared.css'],
})
export class InquiriesComponent {
  inquiries: Inquiry[] = [];
  filter: 'pending' | 'all' = 'pending';
  private products = new Map<number, Product>();

  constructor(private data: AdminDataService) {
    data.getProducts().forEach(p => this.products.set(p.id, p));
    this.inquiries = data.getInquiries();
    if (this.pendingCount === 0) this.filter = 'all';
  }

  get pendingCount(): number {
    return this.inquiries.filter(i => !i.handled).length;
  }

  get shown(): Inquiry[] {
    return this.filter === 'pending' ? this.inquiries.filter(i => !i.handled) : this.inquiries;
  }

  productOf(id: number): Product | undefined {
    return this.products.get(id);
  }

  save(i: Inquiry): void {
    this.data.updateInquiry(i);
  }

  remove(i: Inquiry): void {
    if (!confirm('Xoá lượt liên hệ này?')) return;
    this.data.deleteInquiry(i.id);
    this.inquiries = this.inquiries.filter(x => x.id !== i.id);
  }
}
