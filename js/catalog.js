import { createCard } from './card.js';
import { DEFAULT_STATE } from './types/filter-state.js';
export function createEmptyState({ hasData, query, category }) {
    const emptyItem = document.createElement('li');
    emptyItem.className = 'catalog-list__empty';
    const message = document.createElement('p');
    if (!hasData) {
        message.textContent = 'У каталозі наразі немає жодного пристрою.';
        emptyItem.append(message);
        return emptyItem;
    }
    const trimmedQuery = query.trim();
    const queryPart = trimmedQuery !== '' ? ` «${trimmedQuery}»` : '';
    const categoryPart = category && category !== 'Усі' ? ` у категорії «${category}»` : '';
    message.textContent = `За запитом${queryPart}${categoryPart} нічого не знайдено.`;
    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'btn btn--secondary';
    resetBtn.dataset.action = 'reset-filters';
    resetBtn.textContent = 'Скинути фільтри';
    emptyItem.append(message, resetBtn);
    return emptyItem;
}
export function renderCatalog(items, container, template, options = {}) {
    const { query = '', category = 'Усі', hasData = true } = options;
    if (items.length === 0) {
        container.replaceChildren(createEmptyState({ hasData, query, category }));
        return 0;
    }
    const cards = items.map((item) => createCard(item, template, query));
    container.replaceChildren(...cards);
    return cards.length;
}
//# sourceMappingURL=catalog.js.map