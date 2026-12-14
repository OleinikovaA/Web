import { DEVICE_TYPES, type DeviceType } from './types/gadget.js';
import { SORT_KEYS, type SortKey } from './types/filter-state.js';

export type CategoryFilter = DeviceType | 'Усі';

export function isDeviceType(value: string): value is DeviceType {
  return DEVICE_TYPES.some((type) => type === value);
}

export function isCategoryFilter(value: string): value is CategoryFilter {
  return value === 'Усі' || isDeviceType(value);
}

export function isSortKey(value: string): value is SortKey {
  return SORT_KEYS.some((key) => key === value);
}