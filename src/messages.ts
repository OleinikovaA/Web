import type { FormField } from './form-fields.js';

type MessageKey =
  | 'valueMissing'
  | 'tooShort'
  | 'tooLong'
  | 'rangeUnderflow'
  | 'rangeOverflow'
  | 'stepMismatch'
  | 'typeMismatch'
  | 'patternMismatch'
  | 'badInput';

const MESSAGE_KEYS: readonly MessageKey[] = [
  'valueMissing',
  'tooShort',
  'tooLong',
  'rangeUnderflow',
  'rangeOverflow',
  'stepMismatch',
  'typeMismatch',
  'patternMismatch',
  'badInput',
];

const MESSAGES: Record<MessageKey, (field: FormField) => string> = {
  valueMissing: () => 'Заповніть це обов’язкове поле.',
  tooShort: (field) => {
    if (field instanceof HTMLSelectElement) {
      return 'Значення занадто коротке.';
    }
    return `Введіть щонайменше ${field.minLength} символів (зараз ${field.value.length}).`;
  },
  tooLong: (field) => {
    if (field instanceof HTMLSelectElement) {
      return 'Значення занадто довге.';
    }
    return `Введіть не більше ${field.maxLength} символів (зараз ${field.value.length}).`;
  },
  rangeUnderflow: (field) => {
    const min = field instanceof HTMLInputElement ? field.min : '';
    return `Значення має бути не менше ${min}.`;
  },
  rangeOverflow: (field) => {
    const max = field instanceof HTMLInputElement ? field.max : '';
    return `Значення має бути не більше ${max}.`;
  },
  stepMismatch: (field) => {
    const step = field instanceof HTMLInputElement ? field.step : '';
    return `Вкажіть значення з кроком ${step}.`;
  },
  typeMismatch: (field) => {
    if (field instanceof HTMLInputElement && field.type === 'email') {
      return 'Введіть коректну електронну адресу у форматі name@example.com.';
    }
    if (field instanceof HTMLInputElement && field.type === 'url') {
      return 'Введіть коректну веб-адресу, що починається з https://.';
    }
    return 'Введіть значення у правильному форматі.';
  },
  patternMismatch: (field) =>
    field.dataset.patternMessage ?? 'Значення не відповідає очікуваному формату.',
  badInput: () => 'Введіть коректне числове значення.',
};

export function getNativeMessage(field: FormField): string {
  const failed = MESSAGE_KEYS.find((key) => field.validity[key]);
  return failed === undefined ? '' : MESSAGES[failed](field);
}