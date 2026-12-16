import { Component } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { AdminAuthService } from '../admin-auth.service';
import { AdminDataService } from '../admin-data.service';

@Component({
  selector: 'app-admin-layout',
  templateUrl: './admin-layout.component.html',
  styleUrls: ['./admin-layout.component.css'],
})
export class AdminLayoutComponent {
  menuOpen = false;
  pendingInquiries = 0;

  readonly menu = [
    { path: 'dashboard', label: 'Tổng quan', icon: '📊' },
    { path: 'products', label: 'Sản phẩm', icon: '📦' },
    { path: 'inquiries', label: 'Khách liên hệ', icon: '💬' },
    { path: 'phone-config', label: 'Đời máy & Màu', icon: '🎨' },
    { path: 'brands', label: 'Thương hiệu', icon: '🏷️' },
    { path: 'testimonials', label: 'Đánh giá khách', icon: '⭐' },
    { path: 'settings', label: 'Cài đặt shop', icon: '⚙️' },
  ];

  constructor(public auth: AdminAuthService, private data: AdminDataService, private router: Router) {
    this.refreshBadge();
    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(() => {
      this.menuOpen = false;
      this.refreshBadge();
    });
  }

  refreshBadge(): void {
    this.pendingInquiries = this.data.getInquiries().filter(i => !i.handled).length;
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/admin/login']);
  }
}
