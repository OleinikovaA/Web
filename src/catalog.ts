import type { Gadget } from './types/gadget.js';
import type { CategoryFilter } from './guards.js';
import { createCard } from './card.js';

export interface EmptyStateOptions {
  hasData: boolean;
  query: string;
  category: CategoryFilter;
}

export interface RenderCatalogOptions {
  query?: string;
  category?: CategoryFilter;
  hasData?: boolean;
}

export function createEmptyState({
  hasData,
  query,
  category,
}: EmptyStateOptions): HTMLLIElement {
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
  const categoryPart =
    category !== 'Усі' ? ` у категорії «${category}»` : '';
  message.textContent = `За запитом${queryPart}${categoryPart} нічого не знайдено.`;

  const resetBtn = document.createElement('button');
  resetBtn.type = 'button';
  resetBtn.className = 'btn btn--secondary';
  resetBtn.dataset.action = 'reset-filters';
  resetBtn.textContent = 'Скинути фільтри';

  emptyItem.append(message, resetBtn);
  return emptyItem;
}

export function renderCatalog(
  items: readonly Gadget[],
  container: HTMLUListElement,
  template: HTMLTemplateElement,
  options: RenderCatalogOptions = {},
): number {
  const { query = '', category = 'Усі', hasData = true } = options;

  if (items.length === 0) {
    container.replaceChildren(createEmptyState({ hasData, query, category }));
    return 0;
  }

  const cards = items.map((item) => createCard(item, template, query));
  container.replaceChildren(...cards);
  return cards.length;
}