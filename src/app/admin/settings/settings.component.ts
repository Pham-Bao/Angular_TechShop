import { Component } from '@angular/core';
import { AdminDataService } from '../admin-data.service';
import { ShopSetting } from '../models';

@Component({
  selector: 'app-admin-settings',
  template: `
    <div class="page-head">
      <div><h1>Cài đặt shop</h1><p>Thông tin liên hệ hiển thị trên website và nút Zalo/Gọi</p></div>
    </div>

    <div class="row g-3">
      <div class="col-lg-7">
        <div class="card-box">
          <div class="row g-3">
            <div class="col-12">
              <label class="form-label">Tên shop</label>
              <input class="form-control" [(ngModel)]="s.shopName" name="shopName">
            </div>
            <div class="col-md-6">
              <label class="form-label">Số Zalo</label>
              <input class="form-control" [(ngModel)]="s.zaloPhone" name="zaloPhone">
            </div>
            <div class="col-md-6">
              <label class="form-label">Hotline</label>
              <input class="form-control" [(ngModel)]="s.hotline" name="hotline">
            </div>
            <div class="col-12">
              <label class="form-label">Địa chỉ</label>
              <input class="form-control" [(ngModel)]="s.address" name="address">
            </div>
            <div class="col-md-6">
              <label class="form-label">Facebook</label>
              <input class="form-control" [(ngModel)]="s.facebookUrl" name="facebookUrl">
            </div>
            <div class="col-md-6">
              <label class="form-label">Giờ mở cửa</label>
              <input class="form-control" [(ngModel)]="s.openingHours" name="openingHours">
            </div>
            <div class="col-12 d-flex align-items-center gap-3">
              <button class="btn btn-primary" (click)="save()">Lưu cài đặt</button>
              <span class="text-success small" *ngIf="saved">Đã lưu ✓</span>
            </div>
          </div>
        </div>

        <div class="card-box mt-3">
          <h2 class="fs-6 fw-bold">Dữ liệu demo</h2>
          <p class="muted">Dữ liệu admin hiện lưu tạm trong trình duyệt (localStorage) cho tới khi có backend.</p>
          <button class="btn btn-outline-danger btn-sm" (click)="reset()">Khôi phục dữ liệu mẫu ban đầu</button>
        </div>
      </div>

      <div class="col-lg-5">
        <div class="card-box">
          <h2 class="fs-6 fw-bold mb-3">Xem trước nút liên hệ</h2>
          <div class="d-flex gap-2">
            <a class="btn btn-primary flex-fill" [href]="'https://zalo.me/' + s.zaloPhone" target="_blank">Chat Zalo</a>
            <a class="btn btn-outline-dark flex-fill" [href]="'tel:' + s.hotline">Gọi {{ s.hotline }}</a>
          </div>
          <hr>
          <div class="muted">
            <div><b>{{ s.shopName }}</b></div>
            <div>{{ s.address }}</div>
            <div>{{ s.openingHours }}</div>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['../admin-shared.css'],
})
export class SettingsComponent {
  s: ShopSetting;
  saved = false;

  constructor(private data: AdminDataService) {
    this.s = data.getSettings();
  }

  save(): void {
    this.data.saveSettings(this.s);
    this.saved = true;
    setTimeout(() => (this.saved = false), 2000);
  }

  reset(): void {
    if (!confirm('Xoá toàn bộ thay đổi và khôi phục dữ liệu mẫu?')) return;
    this.data.resetToMock();
    this.s = this.data.getSettings();
  }
}
