import { Component } from '@angular/core';
import { AdminDataService } from '../admin-data.service';
import { ALL_STORAGES, Color, PhoneModel } from '../models';

@Component({
  selector: 'app-admin-phone-config',
  templateUrl: './phone-config.component.html',
  styleUrls: ['../admin-shared.css', './phone-config.component.css'],
})
export class PhoneConfigComponent {
  models: PhoneModel[] = [];
  colors: Color[] = [];
  colorMap = new Map<number, Color>();
  modelCounts: Record<number, number> = {};
  colorCounts: Record<number, number> = {};

  editingModel: PhoneModel | null = null;
  editingColor: Color = this.blankColor();
  modelError = '';
  colorError = '';
  customStorage = '';

  constructor(private data: AdminDataService) {
    this.reload();
  }

  reload(): void {
    this.models = this.data.getPhoneModels();
    this.colors = this.data.getColors();
    this.colorMap = new Map(this.colors.map(c => [c.id, c]));
    this.modelCounts = {};
    this.models.forEach(m => (this.modelCounts[m.id] = this.data.countProductsOfModel(m.id)));
    this.colorCounts = {};
    this.colors.forEach(c => (this.colorCounts[c.id] = this.data.countProductsOfColor(c.id)));
  }

  /** Các dung lượng gợi ý + dung lượng lạ đang dùng trong đời máy */
  get storageOptions(): string[] {
    const extra = (this.editingModel?.storages ?? []).filter(s => !ALL_STORAGES.includes(s));
    return [...ALL_STORAGES, ...extra];
  }

  // ---------- Đời máy ----------
  newModel(): void {
    this.modelError = '';
    this.editingModel = {
      id: 0, name: 'iPhone ', generation: '', releaseYear: new Date().getFullYear(),
      storages: ['128GB', '256GB'], colorIds: [], isActive: true,
    };
  }

  editModel(m: PhoneModel): void {
    this.modelError = '';
    this.editingModel = { ...m, storages: [...m.storages], colorIds: [...m.colorIds] };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  toggleIn<T>(list: T[], v: T): void {
    const i = list.indexOf(v);
    if (i >= 0) list.splice(i, 1); else list.push(v);
  }

  addCustomStorage(): void {
    const v = this.customStorage.trim().toUpperCase();
    if (v && this.editingModel && !this.editingModel.storages.includes(v)) this.editingModel.storages.push(v);
    this.customStorage = '';
  }

  saveModel(): void {
    const m = this.editingModel;
    if (!m) return;
    m.name = m.name.trim();
    if (!m.name || m.name === 'iPhone') { this.modelError = 'Chưa nhập tên đời máy'; return; }
    if (this.models.some(x => x.id !== m.id && x.name.toLowerCase() === m.name.toLowerCase())) {
      this.modelError = 'Đời máy này đã có'; return;
    }
    if (!m.storages.length) { this.modelError = 'Chọn ít nhất 1 dung lượng'; return; }
    if (!m.colorIds.length) { this.modelError = 'Chọn ít nhất 1 màu'; return; }
    m.storages = this.sortStorages(m.storages);
    this.data.savePhoneModel(m);
    this.editingModel = null;
    this.reload();
  }

  toggleActive(m: PhoneModel): void {
    this.data.savePhoneModel({ ...m, isActive: !m.isActive });
    this.reload();
  }

  removeModel(m: PhoneModel): void {
    if (!confirm(`Xoá đời máy ${m.name}?`)) return;
    if (!this.data.deletePhoneModel(m.id)) {
      alert(`Không xoá được: còn ${this.modelCounts[m.id]} máy thuộc ${m.name}. Hãy tắt "Đang kinh doanh" thay vì xoá.`);
      return;
    }
    this.reload();
  }

  // ---------- Màu ----------
  editColor(c: Color): void {
    this.colorError = '';
    this.editingColor = { ...c };
  }

  resetColor(): void {
    this.colorError = '';
    this.editingColor = this.blankColor();
  }

  saveColor(): void {
    const c = this.editingColor;
    c.name = c.name.trim();
    c.hex = c.hex.trim().toUpperCase();
    if (!c.name) { this.colorError = 'Chưa nhập tên màu'; return; }
    if (!/^#[0-9A-F]{6}$/.test(c.hex)) { this.colorError = 'Mã màu phải dạng #RRGGBB'; return; }
    if (this.colors.some(x => x.id !== c.id && x.name.toLowerCase() === c.name.toLowerCase())) {
      this.colorError = 'Màu này đã có'; return;
    }
    this.data.saveColor(c);
    this.resetColor();
    this.reload();
  }

  removeColor(c: Color): void {
    if (!confirm(`Xoá màu ${c.name}? Màu sẽ bị gỡ khỏi các đời máy.`)) return;
    if (!this.data.deleteColor(c.id)) {
      alert(`Không xoá được: còn ${this.colorCounts[c.id]} máy đang dùng màu ${c.name}.`);
      return;
    }
    this.reload();
  }

  private blankColor(): Color {
    return { id: 0, name: '', hex: '#000000' };
  }

  private sortStorages(list: string[]): string[] {
    const toGb = (s: string) => parseFloat(s) * (s.toUpperCase().includes('TB') ? 1024 : 1);
    return [...list].sort((a, b) => toGb(a) - toGb(b));
  }
}
