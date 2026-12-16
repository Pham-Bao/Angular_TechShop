import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ProductNotificationModalComponent } from 'src/app/modal/components/product-notification-modal/product-notification-modal.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  isDropdownVisibleShop: boolean = false;

  // Nhãn hàng hiển thị dưới banner
  brands = [
    { key: 'apple', name: 'iPhone', logo: 'assets/img/brands/apple.svg' },
    { key: 'hoco', name: 'Hoco', logo: 'assets/img/brands/hoco.svg' },
    { key: 'baseus', name: 'Baseus', logo: 'assets/img/brands/baseus.png' },
    { key: 'anker', name: 'Anker', logo: 'assets/img/brands/anker.svg' },
    { key: 'kingkong', name: 'KingKong', logo: '' },
    { key: 'dr', name: 'DR+', logo: '' }
  ];

  constructor(private router: Router) {}

  goToBrand(brand: string) {
    this.router.navigate(['/product-page'], { queryParams: { brand } });
  }

  @ViewChild(ProductNotificationModalComponent) productModal!: ProductNotificationModalComponent;

  modalMessage: string = '';
  currentProduct: string = 'iPhone'; // sản phẩm shop đang kinh doanh

  openModal(product: string) {
    if (product !== this.currentProduct) {
      this.modalMessage = `Currently, the shop only sells ${this.currentProduct}`;
      this.productModal.show();
    } else {
      console.log('Go to iPhone page...');
      // ở đây bạn có thể navigate sang trang iPhone bằng router
    }
  }
}
