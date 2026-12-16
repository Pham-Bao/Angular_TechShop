import { Component } from '@angular/core';
import { AdminDataService } from '../admin-data.service';
import { Brand } from '../models';

@Component({
  selector: 'app-admin-brands',
  template: `
    <div class="page-head">
      <div><h1>Thương hiệu</h1><p>Apple và các hãng phụ kiện (Anker, Baseus...)</p></div>
    </div>

    <div class="row g-3">
      <div class="col-lg-4">
        <div class="card-box">
          <h2 class="fs-6 fw-bold mb-3">{{ editing.id ? 'Sửa thương hiệu' : 'Thêm thương hiệu' }}</h2>
          <label class="form-label">Tên thương hiệu *</label>
          <input class="form-control mb-3" [(ngModel)]="editing.name" name="name" placeholder="VD: Oppo">
          <label class="form-label">Link logo</label>
          <input class="form-control mb-3" [(ngModel)]="editing.logoUrl" name="logoUrl" placeholder="assets/img/brands/...">
          <div class="alert alert-danger py-2" *ngIf="error">{{ error }}</div>
          <div class="d-flex gap-2">
            <button class="btn btn-primary" (click)="save()">{{ editing.id ? 'Cập nhật' : 'Thêm' }}</button>
            <button class="btn btn-light" *ngIf="editing.id" (click)="resetForm()">Huỷ</button>
          </div>
        </div>
      </div>

      <div class="col-lg-8">
        <div class="card-box p-0">
          <table class="table table-admin">
            <thead><tr><th class="ps-3">Logo</th><th>Tên</th><th>Slug</th><th class="text-center">Số SP</th><th class="pe-3"></th></tr></thead>
            <tbody>
              <tr *ngFor="let b of brands">
                <td class="ps-3" style="width:70px">
                  <img *ngIf="b.logoUrl; else noLogo" [src]="b.logoUrl" class="thumb" alt="">
                  <ng-template #noLogo><span class="thumb thumb-empty">—</span></ng-template>
                </td>
                <td class="fw-semibold">{{ b.name }}</td>
                <td class="mono muted">{{ b.slug }}</td>
                <td class="text-center">{{ counts[b.id] }}</td>
                <td class="text-end pe-3 text-nowrap">
                  <button class="btn btn-sm btn-outline-primary me-1" (click)="edit(b)">Sửa</button>
                  <button class="btn btn-sm btn-outline-danger" (click)="remove(b)">Xoá</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['../admin-shared.css'],
})
export class BrandsComponent {
  brands: Brand[] = [];
  counts: Record<number, number> = {};
  editing: Brand = this.blank();
  error = '';

  constructor(private data: AdminDataService) {
    this.reload();
  }

  reload(): void {
    this.brands = this.data.getBrands();
    this.counts = {};
    this.brands.forEach(b => (this.counts[b.id] = this.data.countProductsOfBrand(b.id)));
  }

  edit(b: Brand): void {
    this.editing = { ...b };
    this.error = '';
  }

  resetForm(): void {
    this.editing = this.blank();
    this.error = '';
  }

  save(): void {
    const name = this.editing.name.trim();
    if (!name) { this.error = 'Chưa nhập tên hãng'; return; }
    if (this.brands.some(b => b.id !== this.editing.id && b.name.toLowerCase() === name.toLowerCase())) {
      this.error = 'Hãng này đã có'; return;
    }
    this.data.saveBrand({ ...this.editing, name });
    this.resetForm();
    this.reload();
  }

  remove(b: Brand): void {
    if (!confirm(`Xoá hãng ${b.name}?`)) return;
    if (!this.data.deleteBrand(b.id)) {
      alert(`Không xoá được: còn ${this.counts[b.id]} sản phẩm thuộc ${b.name}.`);
      return;
    }
    this.reload();
  }

  private blank(): Brand {
    return { id: 0, name: '', slug: '', logoUrl: '' };
  }
}
