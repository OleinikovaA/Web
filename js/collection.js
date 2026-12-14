import { DEVICE_TYPES } from './types/gadget.js';
export function normalize(text) {
    return text.trim().toLowerCase().replace(/\s+/g, ' ');
}
export function matchesQuery(item, rawQuery) {
    const query = normalize(rawQuery);
    if (query === '') {
        return true;
    }
    const haystack = normalize(`${item.title} ${item.category} ${item.specs}`);
    return haystack.includes(query);
}
export function filterByQuery(items, rawQuery) {
    return items.filter((item) => matchesQuery(item, rawQuery));
}
export function filterByCategory(items, category) {
    if (category === 'Усі') {
        return [...items];
    }
    return items.filter((item) => item.category === category);
}
export function compareByPriceAsc(a, b) {
    return a.price - b.price || a.title.localeCompare(b.title, 'uk');
}
export function compareByPriceDesc(a, b) {
    return b.price - a.price || a.title.localeCompare(b.title, 'uk');
}
export function compareByTitleAsc(a, b) {
    return a.title.localeCompare(b.title, 'uk');
}
export function compareByDateDesc(a, b) {
    return b.addedAt.localeCompare(a.addedAt) || a.title.localeCompare(b.title, 'uk');
}
const COMPARATORS = {
    'title-asc': compareByTitleAsc,
    'price-asc': compareByPriceAsc,
    'price-desc': compareByPriceDesc,
    'date-desc': compareByDateDesc,
};
export function getComparator(sortKey) {
    return COMPARATORS[sortKey];
}
export function applyFilters(items, state) {
    const byQuery = filterByQuery(items, state.query);
    const byCategory = filterByCategory(byQuery, state.category);
    return byCategory.toSorted(getComparator(state.sort));
}
function createEmptyCounts() {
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
export function countByCategory(items) {
    const counts = createEmptyCounts();
    for (const item of items) {
        counts[item.category] += 1;
    }
    return counts;
}
export function calculateStats(items) {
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
export function findById(items, id) {
    return items.find((item) => item.id === id);
}
export function lookupItem(items, id) {
    const item = id === null ? undefined : findById(items, id);
    return item === undefined
        ? { status: 'not-found', id }
        : { status: 'found', item };
}
export function getSearchPreviews(items) {
    return items.map(({ id, title, price }) => ({ id, title, price }));
}
export { DEVICE_TYPES };
//# sourceMappingURL=collection.js.map