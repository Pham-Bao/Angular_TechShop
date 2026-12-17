import { AfterViewChecked, Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { CUSTOMER_PHOTOS, CustomerPhoto, FEATURED_IDS, PHOTO_GROUPS, PhotoGroup } from './customer-photos';

const STORAGE_KEY = 'miniphone_saved_photos';
const BATCH = 24; // số ảnh mỗi lần hiện trên điện thoại

@Component({
  selector: 'app-customer-appreciation',
  templateUrl: './customer-appreciation.component.html',
  styleUrls: ['./customer-appreciation.component.css']
})
export class CustomerAppreciationComponent implements AfterViewChecked {
  @ViewChild('viewer') viewer!: ElementRef<HTMLDialogElement>;
  @ViewChild('large') large?: ElementRef<HTMLImageElement>;
  @ViewChild('tabs') tabs!: ElementRef<HTMLElement>;
  @ViewChild('pill') pill!: ElementRef<HTMLElement>;
  @ViewChild('gallery') gallery!: ElementRef<HTMLElement>;

  readonly groups = PHOTO_GROUPS;
  readonly heart =
    'M12 21s-7.5-4.6-10-9.3C.3 8.300 2 4.500 5.600 4.100 8.200 3.800 10.400 5.200 12 7.400c1.600-2.200 3.800-3.600 6.400-3.300 3.600.4 5.300 4.200 3.600 7.600C19.500 16.400 12 21 12 21z';
  readonly featured = FEATURED_IDS.map(id => CUSTOMER_PHOTOS.find(p => p.id === id)).filter((p): p is CustomerPhoto => !!p);
  readonly featuredImages = this.featured.map(p => `assets/img/customers/full/${p.id}.webp`);
  readonly total = CUSTOMER_PHOTOS.length;

  tab: PhotoGroup | 'all' | 'saved' = 'all';
  saved = this.loadSaved();
  photos: CustomerPhoto[] = CUSTOMER_PHOTOS;
  // Mỗi đợt là một lưới riêng nên bấm "Xem thêm" không làm ảnh cũ đổi chỗ
  batches: CustomerPhoto[][] = [];
  shown = 1;

  constructor() {
    this.split();
  }

  // Ảnh đang xem lớn; viewerList giữ nguyên danh sách lúc mở
  current: CustomerPhoto | null = null;
  related: CustomerPhoto[] = [];
  touchX = 0;
  private viewerList: CustomerPhoto[] = [];

  selectTab(tab: PhotoGroup | 'all' | 'saved') {
    this.tab = tab;
    this.shown = 1;
    this.refresh();
    // Đang ở giữa lưới ảnh thì đưa về đầu nhóm mới
    const navHeight = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const top = this.gallery.nativeElement.offsetTop - 72 - navHeight;
    if (window.scrollY > top) window.scrollTo({ top });
    setTimeout(() => {
      const box = this.tabs.nativeElement;
      const active = box.querySelector<HTMLElement>('.active')!;
      box.scrollTo({ left: active.offsetLeft - (box.clientWidth - active.offsetWidth) / 2, behavior: 'smooth' });
    });
  }

  // Nền trắng trượt theo nhóm đang chọn
  ngAfterViewChecked() {
    const active = this.tabs.nativeElement.querySelector<HTMLElement>('.active');
    if (!active) return;
    const style = this.pill.nativeElement.style;
    style.width = `${active.offsetWidth}px`;
    style.transform = `translateX(${active.offsetLeft}px)`;
  }

  toggleSave(photo: CustomerPhoto) {
    if (!this.saved.delete(photo.id)) this.saved.add(photo.id);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...this.saved]));
    } catch {
      // Trình duyệt chặn localStorage: ảnh đã lưu chỉ giữ tới khi tải lại trang
    }
    if (this.tab === 'saved') this.refresh();
  }

  open(photo: CustomerPhoto) {
    this.viewerList = this.photos.includes(photo) ? this.photos : CUSTOMER_PHOTOS;
    this.show(photo);
    this.viewer.nativeElement.showModal();
  }

  close() {
    this.viewer.nativeElement.close();
  }

  get position() {
    return this.current ? this.viewerList.indexOf(this.current) + 1 : 0;
  }

  get viewerCount() {
    return this.viewerList.length;
  }

  step(delta: number) {
    const count = this.viewerList.length;
    this.show(this.viewerList[(this.position - 1 + delta + count) % count]);
    this.large?.nativeElement.animate(
      [{ transform: `translateX(${delta * 60}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }],
      { duration: 260, easing: 'ease-out' }
    );
  }

  onSwipe(event: TouchEvent) {
    const dx = event.changedTouches[0].clientX - this.touchX;
    if (Math.abs(dx) > 50 && this.viewerList.length > 1) this.step(dx < 0 ? 1 : -1);
  }

  openRelated(photo: CustomerPhoto) {
    if (!this.viewerList.includes(photo)) this.viewerList = CUSTOMER_PHOTOS;
    this.show(photo);
    this.viewer.nativeElement.scrollTop = 0;
  }

  @HostListener('document:keydown', ['$event'])
  onKey(event: KeyboardEvent) {
    if (!this.current) return;
    if (event.key === 'ArrowRight') this.step(1);
    if (event.key === 'ArrowLeft') this.step(-1);
  }

  groupLabel(photo: CustomerPhoto) {
    return PHOTO_GROUPS.find(g => g.key === photo.group)!.label;
  }

  trackByIndex(index: number) {
    return index;
  }

  trackById(_: number, photo: CustomerPhoto) {
    return photo.id;
  }

  private show(photo: CustomerPhoto) {
    this.current = photo;
    const same = CUSTOMER_PHOTOS.filter(p => p.group === photo.group);
    const at = same.indexOf(photo);
    this.related = [...same.slice(at + 1), ...same.slice(0, at)].slice(0, 6);
  }

  private refresh() {
    this.photos = CUSTOMER_PHOTOS.filter(
      p => this.tab === 'all' || (this.tab === 'saved' ? this.saved.has(p.id) : p.group === this.tab)
    );
    this.split();
  }

  private split() {
    const size = matchMedia('(max-width: 700px)').matches ? BATCH : CUSTOMER_PHOTOS.length;
    this.batches = [];
    for (let i = 0; i < this.photos.length; i += size) this.batches.push(this.photos.slice(i, i + size));
  }

  private loadSaved(): Set<string> {
    try {
      return new Set<string>(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'));
    } catch {
      return new Set<string>();
    }
  }
}
