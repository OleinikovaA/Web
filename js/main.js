import { DEVICES } from './data.js';
import { requireElement } from './dom.js';
import { renderCatalog } from './catalog.js';
import { handleCatalogClick, updateFavoritesCounter } from './actions.js';
import { applyFilters } from './collection.js';
import { DEFAULT_STATE, readFilterState } from './filters.js';
import { isCategoryFilter, isSortKey } from './guards.js';
import { getNamedField, isFormField } from './form-fields.js';
import { debounce } from './debounce.js';
import { renderStats } from './stats.js';
import { pluralize } from './format.js';
const FOUND_FORMS = {
    one: 'пристрій',
    few: 'пристрої',
    many: 'пристроїв',
    other: 'пристроїв',
};
function readStateFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const query = params.get('query') ?? DEFAULT_STATE.query;
    const rawCategory = params.get('category') ?? DEFAULT_STATE.category;
    const rawSort = params.get('sort') ?? DEFAULT_STATE.sort;
    return {
        query,
        category: isCategoryFilter(rawCategory)
            ? rawCategory
            : DEFAULT_STATE.category,
        sort: isSortKey(rawSort) ? rawSort : DEFAULT_STATE.sort,
    };
}
function syncFormWithState(form, state) {
    const queryField = getNamedField(form, 'query');
    if (queryField !== null) {
        queryField.value = state.query;
    }
    const categoryInput = form.elements.namedItem('category');
    if (categoryInput instanceof RadioNodeList) {
        categoryInput.value = state.category;
    }
    else if (categoryInput instanceof Element && isFormField(categoryInput)) {
        categoryInput.value = state.category;
    }
    const sortField = getNamedField(form, 'sort');
    if (sortField !== null) {
        sortField.value = state.sort;
    }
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
const filterForm = requireElement('#filter-form', HTMLFormElement);
const catalogList = requireElement('#catalog-list', HTMLUListElement);
const cardTemplate = requireElement('#device-card-template', HTMLTemplateElement);
const favoritesCounter = requireElement('#favorites-counter', HTMLElement);
const resultsStatus = requireElement('#results-status', HTMLElement);
const statsSummary = requireElement('#stats-summary', HTMLElement);
const statsCategories = requireElement('#stats-categories', HTMLElement);
let currentState = readStateFromUrl();
syncFormWithState(filterForm, currentState);
function updatePage() {
    const filteredDevices = applyFilters(DEVICES, currentState);
    renderCatalog(filteredDevices, catalogList, cardTemplate, {
        query: currentState.query,
        category: currentState.category,
        hasData: DEVICES.length > 0,
    });
    renderStats(filteredDevices, statsSummary, statsCategories);
    updateFavoritesCounter(favoritesCounter, 0);
    const count = filteredDevices.length;
    resultsStatus.textContent = `Знайдено: ${count} ${pluralize(count, FOUND_FORMS)} із ${DEVICES.length}`;
    syncUrlWithState(currentState);
}
const handleSearchInput = debounce(() => {
    currentState = readFilterState(new FormData(filterForm));
    updatePage();
}, 250);
filterForm.addEventListener('input', (event) => {
    if (event.target instanceof Element && isFormField(event.target) && event.target.name === 'query') {
        handleSearchInput();
    }
});
filterForm.addEventListener('change', (event) => {
    if (event.target instanceof Element &&
        isFormField(event.target) &&
        (event.target.name === 'category' || event.target.name === 'sort')) {
        currentState = readFilterState(new FormData(filterForm));
        updatePage();
    }
});
filterForm.addEventListener('submit', (event) => {
    event.preventDefault();
    currentState = readFilterState(new FormData(filterForm));
    updatePage();
});
filterForm.addEventListener('reset', () => {
    currentState = { ...DEFAULT_STATE };
    updatePage();
});
catalogList.addEventListener('click', (event) => {
    if (event.target instanceof Element) {
        const resetBtn = event.target.closest('[data-action="reset-filters"]');
        if (resetBtn !== null && catalogList.contains(resetBtn)) {
            filterForm.reset();
            return;
        }
    }
    handleCatalogClick(event, catalogList, favoritesCounter, resultsStatus);
});
updatePage();
//# sourceMappingURL=main.js.map