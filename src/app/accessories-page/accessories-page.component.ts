import { Component, ElementRef, ViewChild } from '@angular/core';
import { ACCESSORY_CATEGORIES, ACCESSORY_TABS, Accessory, BRANDS, Feature, REASONS, SPOTLIGHTS } from './accessories-data';

@Component({
  selector: 'app-accessories-page',
  templateUrl: './accessories-page.component.html',
  styleUrls: ['./accessories-page.component.css']
})
export class AccessoriesPageComponent {
  @ViewChild('track') track!: ElementRef<HTMLElement>;
  @ViewChild('shop') shop!: ElementRef<HTMLElement>;

  readonly img = 'assets/img/accessories/';
  readonly zalo = 'https://zalo.me/0944806416';
  readonly categories = ACCESSORY_CATEGORIES;
  readonly spotlights = SPOTLIGHTS;
  readonly tabs = ACCESSORY_TABS;
  readonly reasons = REASONS;
  readonly brands = BRANDS;

  tab = ACCESSORY_TABS[0];
  slide = 0;

  private dragFrom: { x: number; left: number } | null = null;

  asFeature(tile: Accessory | Feature): Feature | null {
    return 'title' in tile ? tile : null;
  }

  asProduct(tile: Accessory | Feature): Accessory | null {
    return 'name' in tile ? tile : null;
  }

  selectTab(key: string) {
    this.tab = this.tabs.find(t => t.key === key) ?? this.tabs[0];
  }

  /** Bấm icon danh mục hoặc dải tâm điểm: mở tab rồi cuộn xuống lưới sản phẩm */
  browse(key: string) {
    this.selectTab(key);
    this.shop.nativeElement.scrollIntoView({ behavior: 'smooth' });
  }

  // ----- Dải "Tâm điểm": vuốt trên điện thoại, kéo chuột hoặc bấm nút trên máy tính -----

  goTo(index: number) {
    const el = this.track.nativeElement;
    el.scrollTo({ left: index * this.step(el), behavior: 'smooth' });
  }

  onScroll() {
    const el = this.track.nativeElement;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    this.slide = atEnd ? this.spotlights.length - 1 : Math.round(el.scrollLeft / this.step(el));
  }

  dragStart(event: PointerEvent) {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    this.dragFrom = { x: event.clientX, left: this.track.nativeElement.scrollLeft };
  }

  dragMove(event: PointerEvent) {
    if (!this.dragFrom) return;
    const el = this.track.nativeElement;
    el.classList.add('dragging');
    el.scrollLeft = this.dragFrom.left - (event.clientX - this.dragFrom.x);
  }

  dragEnd(event: PointerEvent) {
    if (!this.dragFrom) return;
    const moved = event.clientX - this.dragFrom.x;
    const start = Math.round(this.dragFrom.left / this.step(this.track.nativeElement));
    this.dragFrom = null;
    this.track.nativeElement.classList.remove('dragging');
    if (Math.abs(moved) < 5) return;
    const target = Math.abs(moved) > 60 ? start - Math.sign(moved) : start;
    this.goTo(Math.max(0, Math.min(this.spotlights.length - 1, target)));
  }

  private step(el: HTMLElement) {
    const [first, second] = Array.from(el.children) as HTMLElement[];
    return second.offsetLeft - first.offsetLeft;
  }
}
