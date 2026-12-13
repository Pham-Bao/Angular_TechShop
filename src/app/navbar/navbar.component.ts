import { Component, OnInit, Renderer2 } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  isNavbarVisible = false;
  active = false;
  isSearchActive = false;
  activeCategory: string | null = null;
  activeNavItem: string | null = null;

  navItems = ['Home', 'Product', 'Cart'];

  // Array of categories
  // Danh mục hiển thị trên thanh điều hướng
  categories = [
    { title: 'iPhone' },
    { title: 'iPad' },
    { title: 'Mac' },
    { title: 'Watch' },
    { title: 'Phụ kiện' },
    { title: 'Âm thanh' },
    { title: 'Camera' },
    { title: 'Gia dụng' }
  ];

  activeBgLeft = '0px';
  activeBgWidth = '0px';

  constructor(private router: Router, private renderer: Renderer2) {}

  ngOnInit() {
    this.updateActiveBg();
  }

  // Get category titles
  get categoryTitles(): string[] {
    return this.categories.map(category => category.title);
  }

  toggleNavbar() {
    this.isNavbarVisible = !this.isNavbarVisible;
  }

  toggleSearch() {
    this.isSearchActive = !this.isSearchActive;
  }

  selectCategory(category: string) {
    this.activeCategory = category;
    this.isNavbarVisible = false;
    this.activeNavItem = 'product';
    this.router.navigate(['/product-page']);
  }

  search(keyword: string) {
    const q = keyword.trim();
    if (!q) return;
    this.router.navigate(['/product-page'], { queryParams: { q } });
  }

  navigateToPage(page: string) {
    this.activeNavItem = page;
    switch (page) {
      case 'home':
        this.router.navigate(['/home-page']);
        break;
      case 'product':
        this.router.navigate(['/product-page']);
        break;
      case 'cart':
        this.router.navigate(['/cart-to-payment/cart']);
        break;
    }
    this.updateActiveBg();
    this.isNavbarVisible = false;
  }

  updateActiveBg() {
    setTimeout(() => {
      const activeElement = document.querySelector('.navbar-menu li.active') as HTMLElement;
      if (activeElement) {
        this.activeBgLeft = `${activeElement.offsetLeft}px`;
        this.activeBgWidth = `${activeElement.clientWidth}px`;
      }
    }, 0);
  }
}
