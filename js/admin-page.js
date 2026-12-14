import { DEVICES } from './data.js';
import { requireElement } from './dom.js';
import { ADMIN_RULES } from './validators.js';
import { getFields, getNamedField, isFormField } from './form-fields.js';
import { clearFieldError, renderErrorSummary, showFieldError, toRuleMap, validateField, validateForm, } from './form-validation.js';
import { formDataToItem } from './form-data.js';
import { createCard } from './card.js';
import { handleCatalogClick, updateFavoritesCounter } from './actions.js';
const form = requireElement('#device-add-form', HTMLFormElement);
const summaryBox = requireElement('#add-error-summary', HTMLElement);
const previewSection = requireElement('#add-preview-section', HTMLElement);
const previewList = requireElement('#add-preview-list', HTMLUListElement);
const previewJson = requireElement('#add-preview-json', HTMLElement);
const cardTemplate = requireElement('#device-card-template', HTMLTemplateElement);
const favoritesCounterEl = document.querySelector('#favorites-counter');
const favoritesCounter = favoritesCounterEl instanceof HTMLElement ? favoritesCounterEl : null;
const adminRuleMap = toRuleMap(ADMIN_RULES);
form.noValidate = true;
function getTodayIso() {
    return new Date().toISOString().slice(0, 10);
}
function isInStockChecked() {
    const field = getNamedField(form, 'inStock');
    return field instanceof HTMLInputElement ? field.checked : false;
}
function buildContext() {
    return {
        items: DEVICES,
        currentId: null,
        today: getTodayIso(),
        formValues: {
            inStock: isInStockChecked(),
        },
    };
}
form.addEventListener('focusout', (event) => {
    if (!(event.target instanceof Element) || !isFormField(event.target)) {
        return;
    }
    const field = event.target;
    if (field.name !== '' &&
        (!(field instanceof HTMLInputElement) || field.type !== 'hidden')) {
        validateField(field, adminRuleMap, buildContext(), form);
    }
});
form.addEventListener('input', (event) => {
    if (!(event.target instanceof Element) || !isFormField(event.target)) {
        return;
    }
    const field = event.target;
    if (field.name !== '' && field.getAttribute('aria-invalid') === 'true') {
        validateField(field, adminRuleMap, buildContext(), form);
    }
});
form.addEventListener('change', (event) => {
    if (!(event.target instanceof Element) || !isFormField(event.target)) {
        return;
    }
    const field = event.target;
    if (field.name === '') {
        return;
    }
    validateField(field, adminRuleMap, buildContext(), form);
    if (field.name === 'inStock' && field instanceof HTMLInputElement) {
        const warrantyField = getNamedField(form, 'warrantyMonths');
        if (warrantyField !== null &&
            (warrantyField.getAttribute('aria-invalid') === 'true' || !field.checked)) {
            validateField(warrantyField, adminRuleMap, buildContext(), form);
        }
    }
});
form.addEventListener('submit', (event) => {
    event.preventDefault();
    const isValid = validateForm(form, adminRuleMap, buildContext(), summaryBox);
    if (!isValid) {
        return;
    }
    const result = formDataToItem(new FormData(form));
    if (!result.ok) {
        const badField = getNamedField(form, result.field);
        const message = 'Некоректне значення поля форми.';
        if (badField !== null) {
            showFieldError(badField, message, form);
            renderErrorSummary([{ fieldId: badField.id, label: result.field, message }], summaryBox);
        }
        return;
    }
    const cardNode = createCard(result.item, cardTemplate);
    previewList.replaceChildren(cardNode);
    previewJson.textContent = JSON.stringify(result.item, null, 2);
    previewSection.hidden = false;
    previewSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
form.addEventListener('reset', () => {
    summaryBox.hidden = true;
    summaryBox.replaceChildren();
    previewSection.hidden = true;
    for (const field of getFields(form)) {
        if (field.name !== '') {
            field.setCustomValidity('');
            clearFieldError(field, form);
        }
    }
});
previewList.addEventListener('click', (event) => {
    if (favoritesCounter !== null) {
        handleCatalogClick(event, previewList, favoritesCounter);
    }
});
if (favoritesCounter !== null) {
    updateFavoritesCounter(favoritesCounter, 0);
}
//# sourceMappingURL=admin-page.js.map