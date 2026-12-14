import { requireElement } from './dom.js';
import { FEEDBACK_RULES } from './validators.js';
import { clearFieldError, validateField, validateForm } from './form-validation.js';
const form = requireElement('#feedback-form');
const summaryBox = requireElement('#feedback-error-summary');
const successStatus = requireElement('#feedback-success-status');
form.noValidate = true;
form.addEventListener('focusout', (event) => {
    const field = event.target;
    if (field.name && field.type !== 'radio' && field.type !== 'checkbox') {
        validateField(field, FEEDBACK_RULES, {}, form);
    }
});
form.addEventListener('input', (event) => {
    const field = event.target;
    if (field.name && field.getAttribute('aria-invalid') === 'true') {
        validateField(field, FEEDBACK_RULES, {}, form);
    }
});
form.addEventListener('change', (event) => {
    const field = event.target;
    if (field.name) {
        validateField(field, FEEDBACK_RULES, {}, form);
    }
});
form.addEventListener('submit', (event) => {
    event.preventDefault();
    successStatus.textContent = '';
    const isValid = validateForm(form, FEEDBACK_RULES, {}, summaryBox);
    if (!isValid) {
        return;
    }
    const authorEmail = String(form.elements.email.value).trim();
    const rating = String(form.elements.rating.value);
    form.reset();
    for (const field of Array.from(form.elements)) {
        if (field.name) {
            field.setCustomValidity('');
            clearFieldError(field, form);
        }
    }
    const fieldset = form.querySelector('fieldset');
    if (fieldset !== null) {
        fieldset.removeAttribute('aria-invalid');
    }
    const ratingError = form.querySelector('#rating-error');
    if (ratingError !== null) {
        ratingError.textContent = '';
    }
    successStatus.textContent = `Дякуємо! Ваш відгук (оцінка ${rating} з 5) від ${authorEmail} успішно збережено.`;
});
//# sourceMappingURL=feedback.js.map