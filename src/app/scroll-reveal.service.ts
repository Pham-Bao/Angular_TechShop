import { Injectable, NgZone } from '@angular/core';

const WAIT = 'reveal-wait'; // khai báo trong styles.css
const SKIP = 'dialog, script, style, template, router-outlet, br';
const WHOLE = 'a, button, p, h1, h2, h3, h4, img, video, picture, svg, canvas, iframe, table, form, label';

/**
 * Hiện dần nội dung khi mở trang và khi cuộn tới.
 * Tự chia trang thành từng khối nên trang mới không cần khai báo gì thêm.
 */
@Injectable({ providedIn: 'root' })
export class ScrollRevealService {
  private observer?: IntersectionObserver;
  // Phần tử được theo dõi → các khối hiện ra cùng lúc với nó
  private groups = new Map<Element, HTMLElement[]>();
  private timer = 0;

  constructor(private zone: NgZone) {
    // Dùng phím Tab tới một ô đang ẩn thì hiện ngay
    this.zone.runOutsideAngular(() => document.addEventListener('focusin', e => {
      (e.target as Element).closest?.('.' + WAIT)?.classList.remove(WAIT);
    }));
  }

  /** Gọi sau mỗi lần đổi trang */
  start() {
    this.stop();
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.zone.runOutsideAngular(() => requestAnimationFrame(() => {
      this.stop();
      document.querySelectorAll<HTMLElement>('.bgr > *:not(app-navbar)').forEach(page => this.split(page));
      this.groups.forEach(blocks => blocks.forEach(b => b.classList.add(WAIT)));
      // Chờ router đưa trang về đúng vị trí cuộn rồi mới bắt đầu
      this.timer = window.setTimeout(() => this.observe(), 40);
    }));
  }

  stop() {
    clearTimeout(this.timer);
    this.observer?.disconnect();
    this.groups.forEach(blocks => blocks.forEach(b => b.classList.remove(WAIT)));
    this.groups.clear();
  }

  private split(el: HTMLElement) {
    if (el.matches(SKIP)) return;
    const style = getComputedStyle(el);
    if (style.display === 'none' || style.position === 'fixed' || style.position === 'sticky') return;

    const children = Array.from(el.children).filter((c): c is HTMLElement => c instanceof HTMLElement && !c.matches(SKIP));
    const hasText = Array.from(el.childNodes).some(n => n.nodeType === Node.TEXT_NODE && n.textContent!.trim());
    if (!children.length || hasText || el.matches(WHOLE)) {
      this.add(el, [el]);
      return;
    }

    // Dải vuốt ngang: các thẻ lần lượt hiện khi dải vào màn hình, kể cả thẻ còn nằm ngoài mép phải
    const low = el.offsetHeight <= 120; // hàng nút thì hiện cả hàng, tránh chữ bị cắt khi trượt lên
    if (/auto|scroll/.test(style.overflowX) && (low || el.scrollWidth > el.clientWidth + 4)) {
      this.add(el, low ? [el] : children);
      return;
    }

    // Khối rộng hết trang hoặc cao thì chia nhỏ tiếp, nhờ vậy nền của khối không bị nháy
    const fullWidth = el.offsetWidth >= document.documentElement.clientWidth * 0.97;
    if (style.display === 'inline' || style.display === 'contents' || fullWidth || el.offsetHeight > innerHeight * 0.65) {
      children.forEach(c => this.split(c));
    } else {
      this.add(el, [el]);
    }
  }

  private add(trigger: Element, blocks: HTMLElement[]) {
    this.groups.set(trigger, blocks);
  }

  private observe() {
    this.observer = new IntersectionObserver(entries => {
      const blocks = entries
        .filter(e => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
        .flatMap(e => {
          this.observer!.unobserve(e.target);
          return this.groups.get(e.target) ?? [];
        });
      blocks.forEach((block, i) => this.show(block, Math.min(i, 7) * 80));
    }, { rootMargin: '0px 0px -7% 0px' });
    this.groups.forEach((_, trigger) => this.observer!.observe(trigger));
  }

  private show(block: HTMLElement, delay: number) {
    if (!block.classList.contains(WAIT)) return;
    block.classList.remove(WAIT);
    block.animate(
      [{ opacity: 0, translate: '0 32px' }, { translate: '0 0' }],
      { duration: 850, delay, easing: 'cubic-bezier(0.22, 0.7, 0.2, 1)', fill: 'backwards' }
    );
  }
}
