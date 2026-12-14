import { formatDate, formatPrice } from './format.js';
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
export function renderDeviceDetails(item, container, breadcrumbCurrent) {
    document.title = `${item.title} — TechCatalog`;
    breadcrumbCurrent.textContent = item.title;
    const heroSection = document.createElement('section');
    heroSection.className = 'details-layout';
    const headerDiv = document.createElement('div');
    headerDiv.className = 'details-layout__full';
    const titleEl = document.createElement('h1');
    titleEl.textContent = item.title;
    const metaP = document.createElement('p');
    metaP.className = 'device-card__meta';
    const badge = document.createElement('span');
    badge.className = 'device-card__badge';
    badge.textContent = item.category;
    const status = document.createElement('span');
    status.className = 'device-card__status';
    status.dataset.inStock = String(item.inStock);
    status.textContent = item.inStock ? 'Є в наявності' : 'Немає в наявності';
    metaP.append(badge, status);
    headerDiv.append(titleEl, metaP);
    const mediaDiv = document.createElement('div');
    mediaDiv.className = 'details-hero__media';
    const figure = document.createElement('figure');
    figure.className = 'device-figure';
    const image = document.createElement('img');
    image.className = 'device-card__image';
    image.src = item.image;
    image.alt = item.imageAlt;
    image.title = item.title;
    const caption = document.createElement('figcaption');
    caption.className = 'device-figure__caption';
    caption.textContent = `${item.manufacturer} • Код моделі: ${item.modelCode} • Додано: ${formatDate(item.addedAt)}`;
    figure.append(image, caption);
    mediaDiv.append(figure);
    const specsDiv = document.createElement('div');
    specsDiv.className = 'details-hero__specs';
    const specsHeading = document.createElement('h2');
    specsHeading.textContent = 'Технічні характеристики';
    const specsList = document.createElement('dl');
    specsList.className = 'specs-list';
    const specRows = [
        ['Категорія', item.category],
        ['Виробник', item.manufacturer],
        ['Базова ціна', formatPrice(item.price)],
        [
            'Гарантія',
            item.warrantyMonths !== null
                ? `${item.warrantyMonths} міс.`
                : 'Не надається (немає в наявності)',
        ],
        ...item.specsList,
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
    specsList.append(...dlElements);
    specsDiv.append(specsHeading, specsList);
    heroSection.append(headerDiv, mediaDiv, specsDiv);
    const summarySection = document.createElement('section');
    summarySection.className = 'prose-block';
    const summaryH2 = document.createElement('h2');
    summaryH2.textContent = 'Огляд пристрою';
    const summaryP = document.createElement('p');
    summaryP.textContent = item.summary;
    summarySection.append(summaryH2, summaryP);
    const variantsSection = document.createElement('section');
    const variantsH2 = document.createElement('h2');
    variantsH2.textContent = 'Доступні модифікації та ціни';
    const table = document.createElement('table');
    const thead = document.createElement('thead');
    const headTr = document.createElement('tr');
    const headers = [
        ['Модифікація', ''],
        ['Ключова особливість', ''],
        ['Ціна', 'data-table__num'],
    ];
    for (const [colTitle, cls] of headers) {
        const th = document.createElement('th');
        th.scope = 'col';
        if (cls !== '') {
            th.className = cls;
        }
        th.textContent = colTitle;
        headTr.append(th);
    }
    thead.append(headTr);
    const tbody = document.createElement('tbody');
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
    tbody.append(...tableRows);
    table.append(thead, tbody);
    const backP = document.createElement('p');
    const backLink = document.createElement('a');
    backLink.className = 'btn btn--secondary';
    backLink.href = './index.html#catalog';
    backLink.textContent = '← Повернутися до каталогу';
    backP.append(backLink);
    variantsSection.append(variantsH2, table, backP);
    container.replaceChildren(heroSection, summarySection, variantsSection);
}
export function renderLookupResult(result, container, breadcrumbCurrent) {
    switch (result.status) {
        case 'found':
            renderDeviceDetails(result.item, container, breadcrumbCurrent);
            break;
        case 'not-found':
            renderNotFound(container, breadcrumbCurrent);
            break;
        default: {
            const unreachable = result;
            throw new Error(`Невідомий статус пошуку: ${String(unreachable)}`);
        }
    }
}
//# sourceMappingURL=details-page.js.map