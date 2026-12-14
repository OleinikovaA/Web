const CATEGORY_IMAGES = {
    Телефон: './assets/img/phone.jpg',
    Ноутбук: './assets/img/laptop.jpg',
    Навушники: './assets/img/headphones.jpg',
    'Смарт-годинник': './assets/img/watch.jpg',
    Планшет: './assets/img/tablet.jpg',
    Акустика: './assets/img/speaker.jpg',
    Камери: './assets/img/laptop.jpg'
};
export function normalizeSpaces(value) {
    return String(value).trim().replace(/\s+/g, ' ');
}
export function formDataToItem(formData, existingItem = null) {
    const title = normalizeSpaces(formData.get('title') ?? '');
    const category = String(formData.get('category') ?? 'Телефон');
    const modelCode = normalizeSpaces(formData.get('modelCode') ?? '').toUpperCase();
    const price = Number(formData.get('price'));
    const inStock = formData.has('inStock');
    const rawWarranty = String(formData.get('warrantyMonths') ?? '').trim();
    const warrantyMonths = rawWarranty === '' ? null : Number(rawWarranty);
    const addedAt = String(formData.get('addedAt') ?? '');
    const specs = normalizeSpaces(formData.get('specs') ?? '');
    const summary = normalizeSpaces(formData.get('summary') ?? '');
    const rawId = String(formData.get('id') ?? '').trim();
    return {
        id: rawId !== '' ? rawId : existingItem?.id ?? crypto.randomUUID(),
        title,
        category,
        modelCode,
        price,
        inStock,
        warrantyMonths,
        addedAt,
        image: existingItem?.image ?? CATEGORY_IMAGES[category] ?? './assets/img/phone.jpg',
        imageAlt: existingItem?.imageAlt ?? `Зображення пристрою ${title}`,
        specs,
        summary,
        manufacturer: existingItem?.manufacturer ?? 'TechCatalog Partner',
        specsList: [
            ['Код моделі', modelCode],
            ['Категорія', category],
            ['Гарантія', warrantyMonths !== null ? `${warrantyMonths} міс.` : 'Не вказано'],
            ['Основні характеристики', specs]
        ],
        variants: existingItem?.variants ?? [
            { modification: `${title} (${modelCode})`, feature: specs, price }
        ]
    };
}
export function fillForm(form, item) {
    if (form.elements.id) {
        form.elements.id.value = item.id ?? '';
    }
    if (form.elements.title) {
        form.elements.title.value = item.title ?? '';
    }
    if (form.elements.category) {
        form.elements.category.value = item.category ?? 'Телефон';
    }
    if (form.elements.modelCode) {
        form.elements.modelCode.value = item.modelCode ?? 'TC-1001';
    }
    if (form.elements.price) {
        form.elements.price.value = item.price !== undefined ? String(item.price) : '';
    }
    if (form.elements.inStock) {
        form.elements.inStock.checked = Boolean(item.inStock);
    }
    if (form.elements.warrantyMonths) {
        form.elements.warrantyMonths.value =
            item.warrantyMonths !== null && item.warrantyMonths !== undefined
                ? String(item.warrantyMonths)
                : item.inStock
                    ? '12'
                    : '';
    }
    if (form.elements.addedAt) {
        form.elements.addedAt.value = item.addedAt ?? '';
    }
    if (form.elements.specs) {
        form.elements.specs.value = item.specs ?? '';
    }
    if (form.elements.summary) {
        form.elements.summary.value = item.summary ?? '';
    }
}
//# sourceMappingURL=form-data.js.map