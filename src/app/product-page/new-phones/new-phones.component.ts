import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { AdminDataService } from '../../admin/admin-data.service';
import { CartService } from '../../cart-to-payment/cart.service';
import { ACCESSORIES, PHONE_LINES, PhoneColor, PhoneLine, PhoneOption, PhoneVersion } from './new-phones-data';

const storageSize = (s: string) => parseInt(s, 10) * (s.endsWith('TB') ? 1024 : 1);

@Component({
  selector: 'app-new-phones',
  templateUrl: './new-phones.component.html',
  styleUrls: ['./new-phones.component.css']
})
export class NewPhonesComponent implements OnInit, OnDestroy {
  @ViewChild('lineup') lineup!: ElementRef<HTMLElement>;
  @ViewChild('sheet') sheet!: ElementRef<HTMLDialogElement>;

  readonly zalo = 'https://zalo.me/0944806416';
  readonly accessories = ACCESSORIES;
  readonly lines: PhoneLine[];

  shown: PhoneLine[] = [];
  keyword = '';

  /** Máy đang chọn trong bảng chọn mua */
  picked: { line: PhoneLine; version: PhoneVersion; color: PhoneColor; option: PhoneOption } | null = null;

  private querySub?: Subscription;

  constructor(
    private data: AdminDataService,
    private cart: CartService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.lines = this.buildLines();
  }

  ngOnInit() {
    // Ô tìm kiếm trên thanh menu dẫn về đây kèm ?q=
    this.querySub = this.route.queryParamMap.subscribe(params => {
      this.keyword = (params.get('q') ?? '').trim();
      const words = this.keyword.toLowerCase().split(/\s+/).filter(Boolean);
      this.shown = this.lines.filter(l => l.versions.some(v => {
        const text = `${v.name} ${v.options.map(o => o.storage).join(' ')}`.toLowerCase();
        return words.every(w => text.includes(w));
      }));
      // Chờ router cuộn về đầu trang xong rồi mới cuộn tới kết quả
      if (this.keyword) setTimeout(() => this.lineup.nativeElement.scrollIntoView(), 80);
    });
  }

  ngOnDestroy() {
    this.querySub?.unsubscribe();
  }

  clearSearch() {
    this.router.navigate([], { relativeTo: this.route, queryParams: {} });
  }

  jump(section: HTMLElement) {
    section.scrollIntoView({ behavior: 'smooth' });
  }

  // ----- Các dải thẻ vuốt ngang -----

  /** Không làm gì: chỉ để Angular cập nhật lại hai nút mũi tên khi dải thẻ cuộn */
  onCards() {}

  move(track: HTMLElement, direction: 1 | -1) {
    const step = this.step(track);
    const count = Math.max(1, Math.floor(track.clientWidth / step) - 1);
    track.scrollBy({ left: direction * step * count, behavior: 'smooth' });
  }

  atStart(track: HTMLElement) {
    return track.scrollLeft < 4;
  }

  atEnd(track: HTMLElement) {
    return track.scrollLeft + track.clientWidth > track.scrollWidth - 4;
  }

  private step(track: HTMLElement) {
    const [first, second] = Array.from(track.children) as HTMLElement[];
    return second ? second.offsetLeft - first.offsetLeft : track.clientWidth;
  }

  // ----- Chọn mua -----

  open(name: string, version = 0) {
    const line = this.lines.find(l => l.name === name);
    if (!line) return;
    this.picked = null;
    this.pickVersion(line, line.versions[version]);
    this.sheet.nativeElement.showModal();
  }

  /** Đổi phiên bản thì giữ màu và dung lượng đang chọn nếu bản kia cũng có */
  pickVersion(line: PhoneLine, version: PhoneVersion) {
    const color = version.colors.find(c => c.name === this.picked?.color.name) ?? version.colors[0];
    const option = version.options.find(o => o.storage === this.picked?.option.storage) ?? version.options[0];
    this.picked = { line, version, color, option };
  }

  close() {
    this.sheet.nativeElement.close();
  }

  buy() {
    if (!this.picked) return;
    const { version, color, option } = this.picked;
    this.close();
    this.cart.addToCart({
      name: `${version.name} - ${color.name} - ${option.storage}`,
      image: color.image,
      color: color.name,
      colorCode: color.hex,
      storage: option.storage,
      price: option.price,
      quantity: 1,
      selected: true
    });
    this.router.navigate(['/cart-to-payment/cart']);
  }

  /** Bản rẻ nhất của dòng máy, dùng cho dòng "Từ ...đ" */
  cheapest(line: PhoneLine): PhoneOption {
    return line.versions.flatMap(v => v.options).reduce((a, b) => (b.price < a.price ? b : a));
  }

  /** Danh mục có sẵn, ghép với máy mới đang bán trong admin */
  private buildLines(): PhoneLine[] {
    const lines = PHONE_LINES.map(l => ({ ...l, versions: l.versions.map(v => ({ ...v })) }));
    const colors = new Map(this.data.getColors().map(c => [c.id, c]));
    const onSale = this.data.getProducts()
      .filter(p => p.type === 'phone' && p.phoneCondition === 'new' && p.status === 'available' && p.price > 0);

    for (const p of onSale) {
      const stockColor = colors.get(p.colorId ?? 0);
      let version = lines.flatMap(l => l.versions).find(v => v.name === p.name);
      if (!version) {
        version = {
          name: p.name,
          colors: [{ name: stockColor?.name ?? '', hex: stockColor?.hex ?? '#ccc', image: p.images[0] ?? '' }],
          options: []
        };
        lines.push({ name: p.name, versions: [version] });
      }
      // Màu shop đang có đứng đầu
      const first = version.colors.find(c => c.name === stockColor?.name);
      if (first) version.colors = [first, ...version.colors.filter(c => c !== first)];

      const option: PhoneOption = {
        storage: p.storage ?? '',
        price: p.price,
        originalPrice: p.originalPrice && p.originalPrice > p.price ? p.originalPrice : null,
        inStock: p.stock > 0
      };
      version.options = [...version.options.filter(o => o.storage !== option.storage), option]
        .sort((a, b) => storageSize(a.storage) - storageSize(b.storage));
    }
    return lines.filter(l => l.versions.every(v => v.options.length));
  }
}
