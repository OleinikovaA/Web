import { DEVICES } from './data.js';
import { lookupItem } from './collection.js';
import { requireElement } from './dom.js';
import { ADMIN_RULES } from './validators.js';
import { getFields, getNamedField, isFormField } from './form-fields.js';
import { clearFieldError, renderErrorSummary, showFieldError, toRuleMap, validateField, validateForm, } from './form-validation.js';
import { fillForm, formDataToItem } from './form-data.js';
import { createCard } from './card.js';
function readItemId(search) {
    return new URLSearchParams(search).get('id');
}
const editContainer = requireElement('#edit-form-container', HTMLElement);
const notFoundSection = requireElement('#edit-not-found', HTMLElement);
const form = requireElement('#device-edit-form', HTMLFormElement);
const summaryBox = requireElement('#edit-error-summary', HTMLElement);
const previewSection = requireElement('#edit-preview-section', HTMLElement);
const previewList = requireElement('#edit-preview-list', HTMLUListElement);
const previewJson = requireElement('#edit-preview-json', HTMLElement);
const cardTemplate = requireElement('#device-card-template', HTMLTemplateElement);
const adminRuleMap = toRuleMap(ADMIN_RULES);
form.noValidate = true;
const lookupResult = lookupItem(DEVICES, readItemId(window.location.search));
const currentDevice = lookupResult.status === 'found' ? lookupResult.item : undefined;
if (currentDevice === undefined) {
    editContainer.hidden = true;
    notFoundSection.hidden = false;
}
else {
    editContainer.hidden = false;
    notFoundSection.hidden = true;
    fillForm(form, currentDevice);
}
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
        currentId: currentDevice?.id ?? null,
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
    if (currentDevice === undefined) {
        return;
    }
    const isValid = validateForm(form, adminRuleMap, buildContext(), summaryBox);
    if (!isValid) {
        return;
    }
    const result = formDataToItem(new FormData(form), currentDevice);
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
form.addEventListener('reset', (event) => {
    event.preventDefault();
    summaryBox.hidden = true;
    summaryBox.replaceChildren();
    previewSection.hidden = true;
    for (const field of getFields(form)) {
        if (field.name !== '') {
            field.setCustomValidity('');
            clearFieldError(field, form);
        }
    }
    if (currentDevice !== undefined) {
        fillForm(form, currentDevice);
    }
});
//# sourceMappingURL=admin-edit-page.js.map