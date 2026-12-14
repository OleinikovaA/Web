import { DEVICES } from './data.js';
import { requireElement } from './dom.js';
import { ADMIN_RULES } from './validators.js';
import { clearFieldError, validateField, validateForm } from './form-validation.js';
import { fillForm, formDataToItem } from './form-data.js';
import { createCard } from './card.js';
const editContainer = requireElement('#edit-form-container');
const notFoundSection = requireElement('#edit-not-found');
const form = requireElement('#device-edit-form');
const summaryBox = requireElement('#edit-error-summary');
const previewSection = requireElement('#edit-preview-section');
const previewList = requireElement('#edit-preview-list');
const previewJson = requireElement('#edit-preview-json');
const cardTemplate = requireElement('#device-card-template');
form.noValidate = true;
const params = new URLSearchParams(window.location.search);
const deviceId = params.get('id');
const currentDevice = deviceId ? DEVICES.find((item) => item.id === deviceId) : undefined;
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
function buildContext() {
    return {
        items: DEVICES,
        currentId: currentDevice?.id ?? null,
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
    if (currentDevice === undefined) {
        return;
    }
    const isValid = validateForm(form, ADMIN_RULES, buildContext(), summaryBox);
    if (!isValid) {
        return;
    }
    const updatedItem = formDataToItem(new FormData(form), currentDevice);
    const cardNode = createCard(updatedItem, cardTemplate);
    previewList.replaceChildren(cardNode);
    previewJson.textContent = JSON.stringify(updatedItem, null, 2);
    previewSection.hidden = false;
    previewSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
form.addEventListener('reset', (event) => {
    event.preventDefault();
    summaryBox.hidden = true;
    summaryBox.replaceChildren();
    previewSection.hidden = true;
    for (const field of Array.from(form.elements)) {
        if (field.name) {
            field.setCustomValidity('');
            clearFieldError(field, form);
        }
    }
    if (currentDevice !== undefined) {
        fillForm(form, currentDevice);
    }
});
//# sourceMappingURL=admin-edit-page.js.map