import { Component, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { PROMISES, SERVICE_GROUPS } from './services-data';

@Component({
  selector: 'app-services-page',
  templateUrl: './services-page.component.html',
  styleUrls: ['./services-page.component.css']
})
export class ServicesPageComponent {
  @ViewChildren('row') rows!: QueryList<ElementRef<HTMLElement>>;

  readonly groups = SERVICE_GROUPS;
  readonly promises = PROMISES;
  readonly slideImages = SERVICE_GROUPS.map(g => `assets/img/services/${g.key}-doc.webp`);

  slide = 0; // nhóm dịch vụ đang hiện trên banner

  // Nhóm đang mở trong danh sách chi tiết
  openKey: string | null = SERVICE_GROUPS[0].key;

  toggle(key: string) {
    this.openKey = this.openKey === key ? null : key;
  }

  showDetail(key: string) {
    const index = this.groups.findIndex(g => g.key === key);
    const wasOpen = this.openKey === key;
    this.openKey = key;
    // Chờ nhóm cũ đóng xong rồi mới cuộn, để dừng đúng chỗ
    setTimeout(() => this.rows.get(index)?.nativeElement.scrollIntoView({ behavior: 'smooth' }), wasOpen ? 0 : 320);
  }
}
