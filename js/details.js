import { formatDate, formatPrice } from './format.js';
import { requireElement } from './dom.js';

export function renderNotFound(container, breadcrumbCurrent) {
  document.title = 'Позицію не знайдено — TechCatalog';
  breadcrumbCurrent.textContent = 'Позицію не знайдено';

  const section = document.createElement('section');
  section.className = 'notice details-layout__full';

  const heading = document.createElement('h1');
  heading.textContent = 'Позицію не знайдено';

  const text = document.createElement('p');
  text.textContent =
    'Запитаний пристрій відсутній у каталозі або передано некоректний ідентифікатор в адресному рядку.';

  const backLink = document.createElement('a');
  backLink.className = 'btn btn--primary';
  backLink.href = './index.html#catalog';
  backLink.textContent = '← Повернутися до каталогу';

  section.append(heading, text, backLink);
  container.replaceChildren(section);
}

export function renderDeviceDetails(item, container, template, breadcrumbCurrent) {
  document.title = `${item.title} — TechCatalog`;
  breadcrumbCurrent.textContent = item.title;

  const fragment = template.content.cloneNode(true);

  const titleEl = requireElement('.details-title', fragment);
  titleEl.textContent = item.title;

  const image = requireElement('.device-card__image', fragment);
  image.src = item.image;
  image.alt = item.imageAlt;
  image.title = item.title;

  const caption = requireElement('.device-figure__caption', fragment);
  caption.textContent = `${item.title} — дата додавання до каталогу: ${formatDate(item.addedAt)}`;

  const specsList = requireElement('.specs-list', fragment);
  const specRows = [
    ['Категорія', item.category],
    ['Статус наявності', item.inStock ? 'Є в наявності' : 'Немає в наявності'],
    ['Базова ціна', formatPrice(item.price)],
    ...item.specsList
  ];

  const dlElements = specRows.map(([termText, descText]) => {
    const row = document.createElement('div');
    row.className = 'specs-list__row';

    const dt = document.createElement('dt');
    dt.className = 'specs-list__term';
    dt.textContent = termText;

    const dd = document.createElement('dd');
    dd.className = 'specs-list__desc';
    dd.textContent = descText;

    row.append(dt, dd);
    return row;
  });
  specsList.replaceChildren(...dlElements);

  const overviewText = requireElement('.details-overview-text', fragment);
  overviewText.textContent = item.summary;

  const tbody = requireElement('.variants-tbody', fragment);
  const tableRows = item.variants.map((variant) => {
    const tr = document.createElement('tr');

    const th = document.createElement('th');
    th.scope = 'row';
    th.textContent = variant.modification;

    const featureTd = document.createElement('td');
    featureTd.textContent = variant.feature;

    const priceTd = document.createElement('td');
    priceTd.className = 'data-table__num';

    const dataEl = document.createElement('data');
    dataEl.value = String(variant.price);
    dataEl.textContent = formatPrice(variant.price);

    priceTd.append(dataEl);
    tr.append(th, featureTd, priceTd);
    return tr;
  });
  tbody.replaceChildren(...tableRows);

  const datalist = requireElement('#modifications-list', fragment);
  const options = item.variants.map((variant) => {
    const option = document.createElement('option');
    option.value = variant.modification;
    return option;
  });
  datalist.replaceChildren(...options);

  container.replaceChildren(fragment);
}