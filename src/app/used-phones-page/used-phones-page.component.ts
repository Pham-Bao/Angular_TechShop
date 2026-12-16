import { Component } from '@angular/core';
import { AdminDataService } from '../admin/admin-data.service';
import { ConditionGrade, isUsedPhone } from '../admin/models';

/** Chỉ gồm thông tin cho khách xem, không có giá nhập và IMEI */
interface UsedPhone {
  code: string;
  name: string;
  line: string;
  storage: string;
  color: string;
  grade: ConditionGrade;
  battery?: number;
  warranty: number;
  version: string;
  accessories: string;
  price: number;
  originalPrice: number | null;
  discount: number;
  image: string;
  reserved: boolean;
  createdAt: string;
}

type SortKey = 'new' | 'asc' | 'desc';

@Component({
  selector: 'app-used-phones-page',
  templateUrl: './used-phones-page.component.html',
  styleUrls: ['./used-phones-page.component.css']
})
export class UsedPhonesPageComponent {
  readonly zalo = 'https://zalo.me/0944806416';

  readonly grades: { key: ConditionGrade; percent: string; title: string; text: string }[] = [
    { key: 'like_new', percent: '99%', title: 'Như mới', text: 'Máy rất đẹp, nhìn kỹ mới thấy dấu vết sử dụng.' },
    { key: 'good', percent: '95%', title: 'Đẹp', text: 'Có vài vết xước dăm nhỏ ở viền hoặc lưng máy.' },
    { key: 'fair', percent: '90%', title: 'Trầy nhẹ', text: 'Có vết trầy hoặc cấn nhìn thấy được, đổi lại giá mềm hơn.' }
  ];

  readonly sorts: { key: SortKey; title: string }[] = [
    { key: 'new', title: 'Mới đăng' },
    { key: 'asc', title: 'Giá thấp đến cao' },
    { key: 'desc', title: 'Giá cao đến thấp' }
  ];

  private readonly phones: UsedPhone[];
  readonly lines: string[];

  line = '';
  grade: ConditionGrade | '' = '';
  sort: SortKey = 'new';
  shown: UsedPhone[] = [];

  constructor(data: AdminDataService) {
    const models = new Map(data.getPhoneModels().map(m => [m.id, m]));
    const colors = new Map(data.getColors().map(c => [c.id, c.name]));

    this.phones = data.getProducts()
      .filter(p => isUsedPhone(p) && (p.status === 'available' || p.status === 'reserved'))
      .map(p => {
        const original = p.originalPrice && p.originalPrice > p.price && p.price > 0 ? p.originalPrice : null;
        return {
          code: p.code,
          name: p.name,
          line: models.get(p.phoneModelId ?? 0)?.generation ?? '',
          storage: p.storage ?? '',
          color: colors.get(p.colorId ?? 0) ?? '',
          grade: p.conditionGrade ?? 'good',
          battery: p.batteryHealth,
          warranty: p.warrantyMonths,
          version: p.version ?? '',
          accessories: p.accessories ?? '',
          price: p.price,
          originalPrice: original,
          discount: original ? Math.round((1 - p.price / original) * 100) : 0,
          image: p.images[0] ?? '',
          reserved: p.status === 'reserved',
          createdAt: p.createdAt
        };
      });

    // Chỉ hiện những dòng đang có máy, đời mới đứng trước
    this.lines = [...new Set(this.phones.map(p => p.line).filter(Boolean))]
      .sort((a, b) => (parseInt(b, 10) || 0) - (parseInt(a, 10) || 0));
    this.update();
  }

  percent(grade: ConditionGrade) {
    return this.grades.find(g => g.key === grade)!.percent;
  }

  setLine(line: string) {
    this.line = line;
    this.update();
  }

  setGrade(value: string) {
    this.grade = value as ConditionGrade | '';
    this.update();
  }

  setSort(value: string) {
    this.sort = value as SortKey;
    this.update();
  }

  clear() {
    this.line = '';
    this.grade = '';
    this.update();
  }

  /** Số cột còn trống ở hàng cuối, để ô "bán máy" lấp vừa khít */
  rest(columns: number) {
    return columns - (this.shown.length % columns);
  }

  private update() {
    // Máy chưa có giá luôn nằm cuối khi sắp theo giá
    const byPrice = (p: UsedPhone) => p.price || (this.sort === 'asc' ? Infinity : 0);
    this.shown = this.phones
      .filter(p => (!this.line || p.line === this.line) && (!this.grade || p.grade === this.grade))
      .sort((a, b) => {
        if (this.sort === 'new') return b.createdAt.localeCompare(a.createdAt);
        const [x, y] = [byPrice(a), byPrice(b)];
        return x === y ? 0 : (x < y ? -1 : 1) * (this.sort === 'asc' ? 1 : -1);
      });
  }
}
