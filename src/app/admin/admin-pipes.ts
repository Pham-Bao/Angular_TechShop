import { Pipe, PipeTransform } from '@angular/core';
import {
  ACCESSORY_CATEGORY_LABELS, CHANNEL_LABELS, CONDITION_LABELS, PHONE_CONDITION_LABELS, SERVICE_CATEGORY_LABELS,
  STATUS_LABELS, TYPE_LABELS,
} from './models';

@Pipe({ name: 'vnd' })
export class VndPipe implements PipeTransform {
  transform(v: number | null | undefined): string {
    if (v === null || v === undefined || isNaN(v)) return '—';
    return Math.round(v).toLocaleString('vi-VN') + ' ₫';
  }
}

const LABELS: Record<string, Record<string, string>> = {
  status: STATUS_LABELS,
  condition: CONDITION_LABELS,
  channel: CHANNEL_LABELS,
  type: TYPE_LABELS,
  phoneCondition: PHONE_CONDITION_LABELS,
  accessoryCategory: ACCESSORY_CATEGORY_LABELS,
  serviceCategory: SERVICE_CATEGORY_LABELS,
};

/** Dùng: {{ p.status | label:'status' }}, {{ p.type | label:'type' }} ... */
@Pipe({ name: 'label' })
export class LabelPipe implements PipeTransform {
  transform(v: string | null | undefined, kind: keyof typeof LABELS): string {
    if (!v) return '';
    return LABELS[kind]?.[v] ?? v;
  }
}
