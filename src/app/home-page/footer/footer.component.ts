import { Component } from '@angular/core';
import { Router } from '@angular/router';

interface FooterColumn {
  key: string;
  title: string;
  links: { label: string; route?: string }[];
}

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  columns: FooterColumn[] = [
    {
      key: 'services',
      title: 'Loại dịch vụ',
      links: [
        { label: 'Điện thoại', route: '/product-page' },
        { label: 'Phụ kiện', route: '/product-page' },
        { label: 'Laptop' },
        { label: 'iPad' },
        { label: 'Sửa chữa', route: '/dich-vu' },
        { label: 'Giỏ hàng', route: '/cart-to-payment/cart' }
      ]
    },
    {
      key: 'policies',
      title: 'Chính sách',
      links: [
        { label: 'Khuyến mãi' },
        { label: 'Khách hàng', route: '/chi-an-khach-hang' },
        { label: 'Giảm giá' },
        { label: 'Giải quyết khiếu nại' },
        { label: 'Tuyển dụng' },
        { label: 'Phục vụ khách hàng' },
        { label: 'Giao hàng' }
      ]
    }
  ];

  // Chỉ có tác dụng trên điện thoại; màn hình lớn luôn mở sẵn
  expandedSections: { [key: string]: boolean } = {};

  constructor(private router: Router) {}

  // Ẩn form đánh giá trong luồng mua hàng để khách tập trung thanh toán
  get isCheckout(): boolean {
    return this.router.url.startsWith('/cart-to-payment');
  }

  toggleSection(section: string) {
    this.expandedSections[section] = !this.expandedSections[section];
  }
}
