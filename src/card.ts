import type { Gadget } from './types/gadget.js';
import { buildDetailsUrl, formatDate, formatPrice } from './format.js';
import { requireElement } from './dom.js';
import { createHighlightedText } from './highlight.js';

export function createCard(
  item: Gadget,
  template: HTMLTemplateElement,
  query = '',
): HTMLLIElement {
  const fragment = document.importNode(template.content, true);
  const listItem = requireElement('.catalog-list__item', HTMLLIElement, fragment);
  const card = requireElement('.device-card', HTMLElement, listItem);

  card.id = `device-${item.id}`;
  card.dataset.id = item.id;

  const badge = requireElement('.device-card__badge', HTMLSpanElement, card);
  badge.textContent = item.category;

  const status = requireElement('.device-card__status', HTMLSpanElement, card);
  status.dataset.inStock = String(item.inStock);
  status.textContent = item.inStock ? 'Є в наявності' : 'Немає в наявності';

  const detailsHref = buildDetailsUrl(item.id);

  const titleLink = requireElement('.device-card__title a', HTMLAnchorElement, card);
  titleLink.href = detailsHref;
  titleLink.replaceChildren(...createHighlightedText(item.title, query));

  const image = requireElement('.device-card__image', HTMLImageElement, card);
  image.src = item.image;
  image.alt = item.imageAlt;
  image.title = item.title;

  const specsText = requireElement('.device-card__specs-text', HTMLSpanElement, card);
  specsText.textContent = `${item.specs} `;

  const addedTime = requireElement('.device-card__date', HTMLTimeElement, card);
  addedTime.dateTime = item.addedAt;
  addedTime.textContent = `(${formatDate(item.addedAt)})`;

  const descriptionId = `description-${item.id}`;
  const toggleBtn = requireElement(
    '[data-action="toggle-description"]',
    HTMLButtonElement,
    card,
  );
  toggleBtn.setAttribute('aria-controls', descriptionId);
  toggleBtn.setAttribute('aria-expanded', 'false');

  const summary = requireElement('.device-card__summary', HTMLParagraphElement, card);
  summary.id = descriptionId;
  summary.hidden = true;
  summary.textContent = item.summary;

  const priceEl = requireElement('.device-card__price', HTMLDataElement, card);
  priceEl.value = String(item.price);
  priceEl.textContent = formatPrice(item.price);

  const favBtn = requireElement('[data-action="favorite"]', HTMLButtonElement, card);
  favBtn.setAttribute('aria-pressed', 'false');
  favBtn.setAttribute('aria-label', `Додати ${item.title} у вибране`);

  const compareBtn = requireElement('[data-action="compare"]', HTMLButtonElement, card);
  if (compareBtn instanceof HTMLButtonElement) {
    compareBtn.setAttribute('aria-pressed', 'false');
    compareBtn.setAttribute('aria-label', `Додати ${item.title} до порівняння`);
  }

  const detailsLink = requireElement('.device-card__details-link', HTMLAnchorElement, card);
  detailsLink.href = detailsHref;

  return listItem;
}