import { AfterViewInit, Component, ElementRef, EventEmitter, Input, NgZone, OnDestroy, Output } from '@angular/core';

/** Chồng ảnh vuốt được: kéo ảnh trên cùng sang trái/phải để xem ảnh kế tiếp. */
@Component({
  selector: 'app-photo-deck',
  templateUrl: './photo-deck.component.html',
  styleUrls: ['./photo-deck.component.css']
})
export class PhotoDeckComponent implements AfterViewInit, OnDestroy {
  @Input() images: string[] = []; // đường dẫn ảnh
  @Input() cardLabel = 'Xem ảnh lớn';
  @Output() pick = new EventEmitter<number>(); // bấm vào ảnh trên cùng
  @Output() topChange = new EventEmitter<number>(); // ảnh trên cùng vừa đổi

  top = 0;
  leaving = 0; // -1: đang bay sang trái, 1: sang phải
  spread = false; // false lúc mới vào trang, sau đó các ảnh xoè ra

  private card: HTMLElement | null = null;
  private startX = 0;
  private dx = 0;
  private moved = false;
  private timers: ReturnType<typeof setTimeout>[] = [];

  constructor(private host: ElementRef<HTMLElement>, private zone: NgZone) {}

  ngAfterViewInit() {
    this.timers.push(setTimeout(() => (this.spread = true), 150));
    // Ngoài zone để Angular không phải kiểm tra lại cả trang theo từng px kéo
    this.zone.runOutsideAngular(() => this.host.nativeElement.addEventListener('pointermove', this.onMove));
  }

  ngOnDestroy() {
    this.timers.forEach(clearTimeout);
  }

  depth(i: number) {
    return (i - this.top + this.images.length) % this.images.length;
  }

  onDown(event: PointerEvent, i: number) {
    if (this.depth(i) !== 0 || this.leaving || event.button !== 0) return;
    this.card = event.currentTarget as HTMLElement;
    this.card.setPointerCapture(event.pointerId);
    this.startX = event.clientX;
    this.dx = 0;
    this.moved = false;
  }

  onUp(cancelled = false) {
    if (!this.card) return;
    this.card.style.removeProperty('--x');
    this.card.style.removeProperty('--r');
    this.card.classList.remove('dragging');
    this.card = null;
    if (!cancelled && Math.abs(this.dx) > 70) this.next(Math.sign(this.dx));
  }

  onClick(i: number) {
    if (this.moved) {
      this.moved = false;
      return;
    }
    if (this.depth(i) === 0 && !this.leaving) this.pick.emit(i);
  }

  next(direction = -1) {
    if (this.leaving) return;
    this.leaving = direction;
    const upcoming = (this.top + 1) % this.images.length;
    this.topChange.emit(upcoming); // báo ngay khi ảnh bắt đầu bay để nội dung đổi cùng lúc
    this.timers.push(
      setTimeout(() => {
        this.leaving = 0;
        this.top = upcoming;
      }, 260)
    );
  }

  prev() {
    if (this.leaving) return;
    this.top = (this.top - 1 + this.images.length) % this.images.length;
    this.topChange.emit(this.top);
  }

  private onMove = (event: PointerEvent) => {
    if (!this.card) return;
    this.dx = event.clientX - this.startX;
    if (Math.abs(this.dx) > 6) this.moved = true;
    this.card.classList.add('dragging');
    this.card.style.setProperty('--x', `${this.dx}px`);
    this.card.style.setProperty('--r', `${this.dx * 0.05}deg`);
  };
}
