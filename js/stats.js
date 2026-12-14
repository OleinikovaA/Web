import { formatPrice } from './format.js';
import { calculateStats, countByCategory } from './collection.js';
const CATEGORY_ORDER = [
    'Телефон',
    'Ноутбук',
    'Навушники',
    'Смарт-годинник',
    'Планшет',
    'Акустика',
    'Камери'
];
export function renderStats(items, statsContainer, categoryStatsContainer) {
    const stats = calculateStats(items);
    const byCategory = countByCategory(items);
    const summaryRows = [
        ['Відібрано пристроїв', String(stats.count)],
        ['Є в наявності', String(stats.inStock)],
        ['Середня ціна', stats.average === null ? '—' : formatPrice(Math.round(stats.average))],
        ['Найнижча ціна', stats.min === null ? '—' : formatPrice(stats.min)],
        ['Найвища ціна', stats.max === null ? '—' : formatPrice(stats.max)]
    ];
    const summaryNodes = summaryRows.map(([termText, valueText]) => {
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
    });
    statsContainer.replaceChildren(...summaryNodes);
    const categoryNodes = CATEGORY_ORDER.map((catName) => {
        const row = document.createElement('div');
        row.className = 'stats-grid__item';
        const dt = document.createElement('dt');
        dt.className = 'stats-grid__term';
        dt.textContent = catName;
        const dd = document.createElement('dd');
        dd.className = 'stats-grid__value';
        dd.textContent = String(byCategory[catName] ?? 0);
        row.append(dt, dd);
        return row;
    });
    categoryStatsContainer.replaceChildren(...categoryNodes);
}
//# sourceMappingURL=stats.js.map