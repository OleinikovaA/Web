import { DEVICES } from './data.js';
import { requireElement } from './dom.js';
import { ADMIN_RULES } from './validators.js';
import { clearFieldError, validateField, validateForm } from './form-validation.js';
import { formDataToItem } from './form-data.js';
import { createCard } from './card.js';
import { handleCatalogClick, updateFavoritesCounter } from './actions.js';
const form = requireElement('#device-add-form');
const summaryBox = requireElement('#add-error-summary');
const previewSection = requireElement('#add-preview-section');
const previewList = requireElement('#add-preview-list');
const previewJson = requireElement('#add-preview-json');
const cardTemplate = requireElement('#device-card-template');
const favoritesCounter = document.querySelector('#favorites-counter');
form.noValidate = true;
function getTodayIso() {
    return new Date().toISOString().slice(0, 10);
}
function buildContext() {
    return {
        items: DEVICES,
        currentId: null,
        today: getTodayIso(),
        formValues: {
            inStock: form.elements.inStock.checked
        }
    };
}
form.addEventListener('focusout', (event) => {
    const field = event.target;
    if (field.name && field.type !== 'hidden') {
        validateField(field, ADMIN_RULES, buildContext(), form);
    }
});
form.addEventListener('input', (event) => {
    const field = event.target;
    if (field.name && field.getAttribute('aria-invalid') === 'true') {
        validateField(field, ADMIN_RULES, buildContext(), form);
    }
});
form.addEventListener('change', (event) => {
    const field = event.target;
    if (!field.name) {
        return;
    }
    validateField(field, ADMIN_RULES, buildContext(), form);
    if (field.name === 'inStock') {
        const warrantyField = form.elements.warrantyMonths;
        if (warrantyField.getAttribute('aria-invalid') === 'true' || !field.checked) {
            validateField(warrantyField, ADMIN_RULES, buildContext(), form);
        }
    }
});
form.addEventListener('submit', (event) => {
    event.preventDefault();
    const isValid = validateForm(form, ADMIN_RULES, buildContext(), summaryBox);
    if (!isValid) {
        return;
    }
    const newItem = formDataToItem(new FormData(form));
    const cardNode = createCard(newItem, cardTemplate);
    previewList.replaceChildren(cardNode);
    previewJson.textContent = JSON.stringify(newItem, null, 2);
    previewSection.hidden = false;
    previewSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
form.addEventListener('reset', () => {
    summaryBox.hidden = true;
    summaryBox.replaceChildren();
    previewSection.hidden = true;
    for (const field of Array.from(form.elements)) {
        if (field.name) {
            field.setCustomValidity('');
            clearFieldError(field, form);
        }
    }
});
previewList.addEventListener('click', (event) => {
    if (favoritesCounter !== null) {
        handleCatalogClick(event, favoritesCounter);
    }
});
if (favoritesCounter !== null) {
    updateFavoritesCounter(favoritesCounter, 0);
}
//# sourceMappingURL=admin-page.js.map