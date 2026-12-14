import type { Gadget } from './types/gadget.js';
import { DEVICE_TYPES } from './types/gadget.js';
import { formatPrice } from './format.js';
import { calculateStats, countByCategory } from './collection.js';

function createStatRow(termText: string, valueText: string): HTMLDivElement {
  const row = document.createElement('div');
  row.className = 'stats-grid__item';

  const dt = document.createElement('dt');
  dt.className = 'stats-grid__term';
  dt.textContent = termText;

  const dd = document.createElement('dd');
  dd.className = 'stats-grid__value';
  dd.textContent = valueText;

  row.append(dt, dd);
  return row;
}

export function renderStats(
  items: readonly Gadget[],
  statsContainer: HTMLElement,
  categoryStatsContainer: HTMLElement,
): void {
  const stats = calculateStats(items);
  const byCategory = countByCategory(items);

  const summaryRows: readonly (readonly [string, string])[] = [
    ['Відібрано пристроїв', String(stats.count)],
    ['Є в наявності', String(stats.inStock)],
    [
      'Середня ціна',
      stats.average === null ? '—' : formatPrice(Math.round(stats.average)),
    ],
    ['Найнижча ціна', stats.min === null ? '—' : formatPrice(stats.min)],
    ['Найвища ціна', stats.max === null ? '—' : formatPrice(stats.max)],
  ];

  statsContainer.replaceChildren(
    ...summaryRows.map(([termText, valueText]) => createStatRow(termText, valueText)),
  );

  categoryStatsContainer.replaceChildren(
    ...DEVICE_TYPES.map((catName) =>
      createStatRow(catName, String(byCategory[catName])),
    ),
  );
}