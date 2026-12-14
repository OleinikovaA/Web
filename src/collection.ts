import type { DeviceType, Gadget, GadgetPreview } from './types/gadget.js';
import { DEVICE_TYPES } from './types/gadget.js';
import type { FilterState, SortKey } from './types/filter-state.js';

export type Comparator<T> = (a: T, b: T) => number;

export interface CatalogStats {
  count: number;
  inStock: number;
  min: number | null;
  max: number | null;
  average: number | null;
}

export type LookupResult =
  | { status: 'found'; item: Gadget }
  | { status: 'not-found'; id: string | null };

export function normalize(text: string): string {
  return text.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function matchesQuery(item: Gadget, rawQuery: string): boolean {
  const query = normalize(rawQuery);
  if (query === '') {
    return true;
  }
  const haystack = normalize(`${item.title} ${item.category} ${item.specs}`);
  return haystack.includes(query);
}

export function filterByQuery(
  items: readonly Gadget[],
  rawQuery: string,
): Gadget[] {
  return items.filter((item) => matchesQuery(item, rawQuery));
}

export function filterByCategory(
  items: readonly Gadget[],
  category: DeviceType | 'Усі',
): Gadget[] {
  if (category === 'Усі') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}

export function compareByPriceAsc(a: Gadget, b: Gadget): number {
  return a.price - b.price || a.title.localeCompare(b.title, 'uk');
}

export function compareByPriceDesc(a: Gadget, b: Gadget): number {
  return b.price - a.price || a.title.localeCompare(b.title, 'uk');
}

export function compareByTitleAsc(a: Gadget, b: Gadget): number {
  return a.title.localeCompare(b.title, 'uk');
}

export function compareByDateDesc(a: Gadget, b: Gadget): number {
  return b.addedAt.localeCompare(a.addedAt) || a.title.localeCompare(b.title, 'uk');
}

const COMPARATORS = {
  'title-asc': compareByTitleAsc,
  'price-asc': compareByPriceAsc,
  'price-desc': compareByPriceDesc,
  'date-desc': compareByDateDesc,
} satisfies Record<SortKey, Comparator<Gadget>>;

export function getComparator(sortKey: SortKey): Comparator<Gadget> {
  return COMPARATORS[sortKey];
}

export function applyFilters(
  items: readonly Gadget[],
  state: FilterState,
): Gadget[] {
  const byQuery = filterByQuery(items, state.query);
  const byCategory = filterByCategory(byQuery, state.category);
  return byCategory.toSorted(getComparator(state.sort));
}

function createEmptyCounts(): Record<DeviceType, number> {
  return {
    Телефон: 0,
    Ноутбук: 0,
    Навушники: 0,
    'Смарт-годинник': 0,
    Планшет: 0,
    Акустика: 0,
    Камери: 0,
  };
}

export function countByCategory(
  items: readonly Gadget[],
): Record<DeviceType, number> {
  const counts = createEmptyCounts();
  for (const item of items) {
    counts[item.category] += 1;
  }
  return counts;
}

export function calculateStats(items: readonly Gadget[]): CatalogStats {
  if (items.length === 0) {
    return {
      count: 0,
      inStock: 0,
      min: null,
      max: null,
      average: null,
    };
  }

  let inStock = 0;
  let min = Infinity;
  let max = -Infinity;
  let priceSum = 0;

  for (const item of items) {
    if (item.inStock) {
      inStock += 1;
    }
    if (item.price < min) {
      min = item.price;
    }
    if (item.price > max) {
      max = item.price;
    }
    priceSum += item.price;
  }

  return {
    count: items.length,
    inStock,
    min,
    max,
    average: priceSum / items.length,
  };
}

export function findById<T extends { readonly id: string }>(
  items: readonly T[],
  id: string,
): T | undefined {
  return items.find((item) => item.id === id);
}

export function lookupItem(
  items: readonly Gadget[],
  id: string | null,
): LookupResult {
  const item = id === null ? undefined : findById(items, id);
  return item === undefined
    ? { status: 'not-found', id }
    : { status: 'found', item };
}

export function getSearchPreviews(items: readonly Gadget[]): GadgetPreview[] {
  return items.map(({ id, title, price }) => ({ id, title, price }));
}

export { DEVICE_TYPES };