import { createCard } from './card.js';

export function createEmptyState(message = 'У каталозі наразі немає пристроїв для відображення.') {
  const emptyItem = document.createElement('li');
  emptyItem.className = 'catalog-list__empty';
  emptyItem.textContent = message;
  return emptyItem;
}

export function renderCatalog(items, container, template) {
  if (items.length === 0) {
    container.replaceChildren(createEmptyState());
    return 0;
  }

  const cards = items.map((item) => createCard(item, template));
  container.replaceChildren(...cards);
  return cards.length;
}