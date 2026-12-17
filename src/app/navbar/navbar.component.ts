import { Component, ElementRef, OnDestroy, OnInit, Renderer2, ViewChild } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { Subscription, filter } from 'rxjs';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit, OnDestroy {
  @ViewChild('tabs') tabs?: ElementRef<HTMLElement>;
  private routerSub?: Subscription;
  active = false;
  isSearchActive = false;
  activeCategory: string | null = null;
  activeNavItem: string | null = null;

  navItems = ['Home', 'Product', 'Cart'];

  // Danh mục hiển thị trên thanh điều hướng
  categories: { title: string; route: string }[] = [
    { title: 'Trang chủ', route: '/home-page' },
    { title: 'iPhone', route: '/product-page' },
    { title: 'Máy cũ', route: '/may-cu' },
    { title: 'Phụ kiện', route: '/phu-kien' },
    { title: 'Dịch vụ', route: '/dich-vu' },
    { title: 'Khách hàng', route: '/chi-an-khach-hang' }
  ];

  activeBgLeft = '0px';
  activeBgWidth = '0px';

  constructor(private router: Router, private renderer: Renderer2) {}

  ngOnInit() {
    this.updateActiveBg();
    this.syncActiveWithUrl(this.router.url);
    // Đánh dấu mục đang chọn theo trang hiện tại (kể cả lần load đầu)
    this.routerSub = this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(e => this.syncActiveWithUrl(e.urlAfterRedirects));
  }

  ngOnDestroy() {
    this.routerSub?.unsubscribe();
  }

  // Điện thoại: đưa mục đang chọn vào giữa hàng danh mục
  private centerActiveTab() {
    setTimeout(() => {
      const row = this.tabs?.nativeElement;
      const active = row?.querySelector<HTMLElement>('.active');
      if (!row || !active) return;
      const left = active.getBoundingClientRect().left - row.getBoundingClientRect().left + row.scrollLeft;
      row.scrollTo({ left: left - (row.clientWidth - active.offsetWidth) / 2, behavior: 'smooth' });
    });
  }

  private syncActiveWithUrl(url: string) {
    this.centerActiveTab();
    const path = url.split(/[?#]/)[0];
    // Giữ mục vừa bấm nếu nó dẫn đúng tới trang này
    const current = this.categories.find(c => c.title === this.activeCategory);
    if (current?.route === path) return;
    const match = this.categories.find(c => c.route === path);
    this.activeCategory = match ? match.title : null;
  }

  // Get category titles
  get categoryTitles(): string[] {
    return this.categories.map(category => category.title);
  }

  toggleSearch() {
    this.isSearchActive = !this.isSearchActive;
  }

  selectCategory(category: { title: string; route: string }) {
    this.activeCategory = category.title;
    this.activeNavItem = category.route === '/home-page' ? 'home' : category.route === '/product-page' ? 'product' : null;
    this.router.navigate([category.route]);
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
