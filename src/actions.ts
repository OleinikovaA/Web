import { pluralize } from './format.js';

export const CARD_ACTIONS = [
  'favorite',
  'toggle-description',
  'compare',
] as const;

export type CardAction = (typeof CARD_ACTIONS)[number];

const MAX_COMPARE_ITEMS = 3;

const DEVICE_FORMS = {
  one: 'пристрій',
  few: 'пристрої',
  many: 'пристроїв',
  other: 'пристроїв',
};

export function isCardAction(value: string | undefined): value is CardAction {
  return CARD_ACTIONS.some((action) => action === value);
}

export function updateFavoritesCounter(
  counterElement: HTMLElement,
  count: number,
): void {
  counterElement.textContent = `У вибраному: ${count} ${pluralize(count, DEVICE_FORMS)}`;
}

function toggleFavorite(
  button: HTMLButtonElement,
  container: HTMLElement,
  counterElement: HTMLElement,
): void {
  const isPressed = button.getAttribute('aria-pressed') === 'true';
  const nextState = !isPressed;
  button.setAttribute('aria-pressed', String(nextState));
  button.textContent = nextState ? '★ У вибраному' : '☆ У вибране';

  const favoriteCount = container.querySelectorAll(
    '[data-action="favorite"][aria-pressed="true"]',
  ).length;
  updateFavoritesCounter(counterElement, favoriteCount);
}

function toggleDescription(button: HTMLButtonElement, card: Element): void {
  const isExpanded = button.getAttribute('aria-expanded') === 'true';
  const nextState = !isExpanded;
  const targetId = button.getAttribute('aria-controls');
  const description =
    targetId !== null ? card.querySelector(`#${CSS.escape(targetId)}`) : null;

  button.setAttribute('aria-expanded', String(nextState));
  button.textContent = nextState ? 'Сховати опис' : 'Показати опис';

  if (description instanceof HTMLElement) {
    description.hidden = !nextState;
  }
}

function toggleCompare(
  button: HTMLButtonElement,
  container: HTMLElement,
  statusElement: HTMLElement | null,
): void {
  const isPressed = button.getAttribute('aria-pressed') === 'true';
  const currentSelected = container.querySelectorAll(
    '[data-action="compare"][aria-pressed="true"]',
  ).length;

  if (!isPressed && currentSelected >= MAX_COMPARE_ITEMS) {
    if (statusElement !== null) {
      statusElement.textContent = `До порівняння можна додати не більше ${MAX_COMPARE_ITEMS} пристроїв.`;
    }
    return;
  }

  const nextState = !isPressed;
  const nextCount = nextState ? currentSelected + 1 : currentSelected - 1;
  button.setAttribute('aria-pressed', String(nextState));
  button.textContent = nextState ? '✓ У порівнянні' : '⇄ Порівняти';

  if (statusElement !== null) {
    statusElement.textContent = `До порівняння вибрано: ${nextCount} із ${MAX_COMPARE_ITEMS}`;
  }
}

function runAction(
  action: CardAction,
  button: HTMLButtonElement,
  card: Element,
  container: HTMLElement,
  counterElement: HTMLElement,
  statusElement: HTMLElement | null,
): void {
  switch (action) {
    case 'favorite':
      toggleFavorite(button, container, counterElement);
      break;
    case 'toggle-description':
      toggleDescription(button, card);
      break;
    case 'compare':
      toggleCompare(button, container, statusElement);
      break;
    default: {
      const unreachable: never = action;
      throw new Error(`Невідома дія ${String(unreachable)}`);
    }
  }
}

export function handleCatalogClick(
  event: MouseEvent,
  list: HTMLElement,
  counterElement: HTMLElement,
  statusElement: HTMLElement | null = null,
): void {
  if (!(event.target instanceof Element)) {
    return;
  }

  const button = event.target.closest('[data-action]');
  if (!(button instanceof HTMLButtonElement)) {
    return;
  }

  if (!list.contains(button)) {
    return;
  }

  const card = button.closest('.device-card');
  const action = button.dataset.action;
  if (card === null || !isCardAction(action)) {
    return;
  }

  runAction(action, button, card, list, counterElement, statusElement);
}