import { Component } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { ScrollRevealService } from './scroll-reveal.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'MiniPhone';
  isAdmin = location.pathname.startsWith('/admin');

  private path = '';

  constructor(router: Router, reveal: ScrollRevealService) {
    router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(e => {
      this.isAdmin = (e as NavigationEnd).urlAfterRedirects.startsWith('/admin');
      // Chỉ đổi tham số (vd. tìm kiếm) thì không chạy lại hiệu ứng
      const path = (e as NavigationEnd).urlAfterRedirects.split(/[?#]/)[0];
      if (path === this.path) return;
      this.path = path;
      this.isAdmin ? reveal.stop() : reveal.start();
    });
  }
}
