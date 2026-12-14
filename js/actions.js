import { pluralize } from './format.js';
const DEVICE_FORMS = {
    one: 'пристрій',
    few: 'пристрої',
    many: 'пристроїв',
    other: 'пристроїв'
};
export function updateFavoritesCounter(counterElement, count) {
    counterElement.textContent = `У вибраному: ${count} ${pluralize(count, DEVICE_FORMS)}`;
}
function toggleFavorite(button, container, counterElement) {
    const isPressed = button.getAttribute('aria-pressed') === 'true';
    const nextState = !isPressed;
    button.setAttribute('aria-pressed', String(nextState));
    button.textContent = nextState ? '★ У вибраному' : '☆ У вибране';
    const favoriteCount = container.querySelectorAll('[data-action="favorite"][aria-pressed="true"]').length;
    updateFavoritesCounter(counterElement, favoriteCount);
}
function toggleDescription(button, card) {
    const isExpanded = button.getAttribute('aria-expanded') === 'true';
    const nextState = !isExpanded;
    const targetId = button.getAttribute('aria-controls');
    const description = targetId ? card.querySelector(`#${CSS.escape(targetId)}`) : null;
    button.setAttribute('aria-expanded', String(nextState));
    button.textContent = nextState ? 'Сховати опис' : 'Показати опис';
    if (description !== null) {
        description.hidden = !nextState;
    }
}
export function handleCatalogClick(event, counterElement) {
    const button = event.target.closest('[data-action]');
    if (button === null || !event.currentTarget.contains(button)) {
        return;
    }
    const card = button.closest('.device-card');
    if (card === null) {
        return;
    }
    if (button.dataset.action === 'favorite') {
        toggleFavorite(button, event.currentTarget, counterElement);
    }
    else if (button.dataset.action === 'toggle-description') {
        toggleDescription(button, card);
    }
}
//# sourceMappingURL=actions.js.map