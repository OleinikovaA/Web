import type { DeviceType } from './types/gadget.js';

const priceFormatter = new Intl.NumberFormat('uk-UA', {
  style: 'currency',
  currency: 'UAH',
  maximumFractionDigits: 0,
});

const dateFormatter = new Intl.DateTimeFormat('uk-UA', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const pluralRules = new Intl.PluralRules('uk-UA');

export interface PluralForms {
  one: string;
  few: string;
  many: string;
  other: string;
}

export function formatPrice(price: number): string {
  return priceFormatter.format(price);
}

export function formatDate(isoDate: string): string {
  const [yearPart, monthPart, dayPart] = isoDate.split('-');
  const year = Number(yearPart);
  const month = Number(monthPart);
  const day = Number(dayPart);
  const date = new Date(year, month - 1, day);
  return dateFormatter.format(date);
}

export function pluralize(count: number, forms: PluralForms): string {
  const rule = pluralRules.select(count);
  switch (rule) {
    case 'one':
    case 'few':
    case 'many':
      return forms[rule];
    default:
      return forms.other;
  }
}

export function buildDetailsUrl(id: string): string {
  return `details.html?id=${encodeURIComponent(id)}`;
}

export function assertNever(value: never): never {
  throw new Error(`Неочікуване значення: ${String(value)}`);
}

export function deviceTypeLabel(type: DeviceType): string {
  switch (type) {
    case 'Телефон':
      return 'Смартфони та телефони';
    case 'Ноутбук':
      return 'Ноутбуки та ультрабуки';
    case 'Навушники':
      return 'Бездротові та студійні навушники';
    case 'Смарт-годинник':
      return 'Смарт-годинники та фітнес-трекери';
    case 'Планшет':
      return 'Планшети для роботи та творчості';
    case 'Акустика':
      return 'Портативна та домашня акустика';
    case 'Камери':
      return 'Фото- та відеокамери';
    default:
      return assertNever(type);
  }
}