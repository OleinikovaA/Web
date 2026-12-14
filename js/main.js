import { DEVICES } from './data.js';
import { requireElement } from './dom.js';
import { renderCatalog } from './catalog.js';
import { handleCatalogClick, updateFavoritesCounter } from './actions.js';
import { applyFilters } from './collection.js';
import { DEFAULT_STATE, readFilterState } from './filters.js';
import { debounce } from './debounce.js';
import { renderStats } from './stats.js';
import { pluralize } from './format.js';
const FOUND_FORMS = {
    one: 'пристрій',
    few: 'пристрої',
    many: 'пристроїв',
    other: 'пристроїв'
};
const ALLOWED_CATEGORIES = new Set([
    'Усі',
    'Телефон',
    'Ноутбук',
    'Навушники',
    'Смарт-годинник',
    'Планшет',
    'Акустика',
    'Камери'
]);
const ALLOWED_SORTS = new Set(['title-asc', 'price-asc', 'price-desc', 'date-desc']);
function readStateFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const query = params.get('query') ?? DEFAULT_STATE.query;
    const rawCategory = params.get('category') ?? DEFAULT_STATE.category;
    const rawSort = params.get('sort') ?? DEFAULT_STATE.sort;
    return {
        query,
        category: ALLOWED_CATEGORIES.has(rawCategory) ? rawCategory : DEFAULT_STATE.category,
        sort: ALLOWED_SORTS.has(rawSort) ? rawSort : DEFAULT_STATE.sort
    };
}
function syncFormWithState(form, state) {
    form.elements.query.value = state.query;
    form.elements.category.value = state.category;
    form.elements.sort.value = state.sort;
}
function syncUrlWithState(state) {
    const url = new URL(window.location.href);
    if (state.query.trim() !== '') {
        url.searchParams.set('query', state.query);
    }
    else {
        url.searchParams.delete('query');
    }
    if (state.category !== DEFAULT_STATE.category) {
        url.searchParams.set('category', state.category);
    }
    else {
        url.searchParams.delete('category');
    }
    if (state.sort !== DEFAULT_STATE.sort) {
        url.searchParams.set('sort', state.sort);
    }
    else {
        url.searchParams.delete('sort');
    }
    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
}
const filterForm = requireElement('#filter-form');
const catalogList = requireElement('#catalog-list');
const cardTemplate = requireElement('#device-card-template');
const favoritesCounter = requireElement('#favorites-counter');
const resultsStatus = requireElement('#results-status');
const statsSummary = requireElement('#stats-summary');
const statsCategories = requireElement('#stats-categories');
let currentState = readStateFromUrl();
syncFormWithState(filterForm, currentState);
function updatePage() {
    const filteredDevices = applyFilters(DEVICES, currentState);
    renderCatalog(filteredDevices, catalogList, cardTemplate, {
        query: currentState.query,
        category: currentState.category,
        hasData: DEVICES.length > 0
    });
    renderStats(filteredDevices, statsSummary, statsCategories);
    updateFavoritesCounter(favoritesCounter, 0);
    const count = filteredDevices.length;
    resultsStatus.textContent = `Знайдено: ${count} ${pluralize(count, FOUND_FORMS)} із ${DEVICES.length}`;
    syncUrlWithState(currentState);
}
const handleSearchInput = debounce(() => {
    currentState = readFilterState(filterForm);
    updatePage();
}, 250);
filterForm.addEventListener('input', (event) => {
    if (event.target.name === 'query') {
        handleSearchInput();
    }
});
filterForm.addEventListener('change', (event) => {
    if (event.target.name === 'category' || event.target.name === 'sort') {
        currentState = readFilterState(filterForm);
        updatePage();
    }
});
filterForm.addEventListener('submit', (event) => {
    event.preventDefault();
    currentState = readFilterState(filterForm);
    updatePage();
});
filterForm.addEventListener('reset', () => {
    currentState = { ...DEFAULT_STATE };
    updatePage();
});
catalogList.addEventListener('click', (event) => {
    const resetBtn = event.target.closest('[data-action="reset-filters"]');
    if (resetBtn !== null && catalogList.contains(resetBtn)) {
        filterForm.reset();
        return;
    }
    handleCatalogClick(event, favoritesCounter);
});
updatePage();
//# sourceMappingURL=main.js.map