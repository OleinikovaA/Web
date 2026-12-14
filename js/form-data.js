import { parseOptionalNumber, readText } from './form-values.js';
import { isDeviceType } from './guards.js';
import { getNamedField } from './form-fields.js';
const CATEGORY_IMAGES = {
    Телефон: './assets/img/phone.jpg',
    Ноутбук: './assets/img/laptop.jpg',
    Навушники: './assets/img/headphones.jpg',
    'Смарт-годинник': './assets/img/watch.jpg',
    Планшет: './assets/img/tablet.jpg',
    Акустика: './assets/img/speaker.jpg',
    Камери: './assets/img/laptop.jpg',
};
export function normalizeSpaces(value) {
    return value.trim().replace(/\s+/g, ' ');
}
export function formDataToItem(formData, existingItem = null) {
    const title = normalizeSpaces(readText(formData, 'title'));
    if (title === '') {
        return { ok: false, field: 'title' };
    }
    const rawCategory = readText(formData, 'category');
    if (!isDeviceType(rawCategory)) {
        return { ok: false, field: 'category' };
    }
    const modelCode = normalizeSpaces(readText(formData, 'modelCode')).toUpperCase();
    if (modelCode === '') {
        return { ok: false, field: 'modelCode' };
    }
    const price = parseOptionalNumber(readText(formData, 'price'));
    if (price === null || price <= 0) {
        return { ok: false, field: 'price' };
    }
    const inStock = formData.has('inStock');
    const rawWarranty = readText(formData, 'warrantyMonths').trim();
    const warrantyMonths = parseOptionalNumber(rawWarranty);
    if (rawWarranty !== '' && warrantyMonths === null) {
        return { ok: false, field: 'warrantyMonths' };
    }
    const addedAt = readText(formData, 'addedAt').trim();
    if (addedAt === '') {
        return { ok: false, field: 'addedAt' };
    }
    const specs = normalizeSpaces(readText(formData, 'specs'));
    if (specs === '') {
        return { ok: false, field: 'specs' };
    }
    const summary = normalizeSpaces(readText(formData, 'summary'));
    if (summary === '') {
        return { ok: false, field: 'summary' };
    }
    const rawId = readText(formData, 'id').trim();
    const id = rawId !== ''
        ? rawId
        : existingItem !== null
            ? existingItem.id
            : crypto.randomUUID();
    return {
        ok: true,
        item: {
            id,
            title,
            category: rawCategory,
            modelCode,
            price,
            inStock,
            warrantyMonths,
            addedAt,
            image: existingItem?.image ?? CATEGORY_IMAGES[rawCategory],
            imageAlt: existingItem?.imageAlt ?? `Зображення пристрою ${title}`,
            specs,
            summary,
            manufacturer: existingItem?.manufacturer ?? 'TechCatalog Partner',
            specsList: [
                ['Код моделі', modelCode],
                ['Категорія', rawCategory],
                [
                    'Гарантія',
                    warrantyMonths !== null ? `${warrantyMonths} міс.` : 'Не вказано',
                ],
                ['Основні характеристики', specs],
            ],
            variants: existingItem?.variants ?? [
                { modification: `${title} (${modelCode})`, feature: specs, price },
            ],
        },
    };
}
export function fillForm(form, item) {
    const setText = (name, value) => {
        const field = getNamedField(form, name);
        if (field !== null) {
            field.value = value;
        }
    };
    setText('id', item.id);
    setText('title', item.title);
    setText('category', item.category);
    setText('modelCode', item.modelCode);
    setText('price', String(item.price));
    setText('warrantyMonths', item.warrantyMonths !== null
        ? String(item.warrantyMonths)
        : item.inStock
            ? '12'
            : '');
    setText('addedAt', item.addedAt);
    setText('specs', item.specs);
    setText('summary', item.summary);
    const inStockField = getNamedField(form, 'inStock');
    if (inStockField instanceof HTMLInputElement) {
        inStockField.checked = item.inStock;
    }
}
//# sourceMappingURL=form-data.js.map