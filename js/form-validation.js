import { getNativeMessage } from './messages.js';
export function getFieldErrorElement(field, form) {
    const errorId = `${field.id}-error`;
    return form.querySelector(`#${CSS.escape(errorId)}`);
}
export function showFieldError(field, message, form) {
    field.setAttribute('aria-invalid', 'true');
    const errorEl = getFieldErrorElement(field, form);
    if (errorEl !== null) {
        errorEl.textContent = message;
    }
}
export function clearFieldError(field, form) {
    field.removeAttribute('aria-invalid');
    const errorEl = getFieldErrorElement(field, form);
    if (errorEl !== null) {
        errorEl.textContent = '';
    }
}
export function validateRadioGroup(groupName, form, messageText) {
    const radios = Array.from(form.querySelectorAll(`input[type="radio"][name="${CSS.escape(groupName)}"]`));
    if (radios.length === 0) {
        return '';
    }
    const fieldset = radios[0].closest('fieldset');
    const errorEl = form.querySelector(`#${CSS.escape(groupName)}-error`);
    const isChecked = radios.some((radio) => radio.checked);
    if (!isChecked) {
        radios.forEach((radio) => radio.setCustomValidity(messageText));
        if (fieldset !== null) {
            fieldset.setAttribute('aria-invalid', 'true');
        }
        if (errorEl !== null) {
            errorEl.textContent = messageText;
        }
        return messageText;
    }
    radios.forEach((radio) => radio.setCustomValidity(''));
    if (fieldset !== null) {
        fieldset.removeAttribute('aria-invalid');
    }
    if (errorEl !== null) {
        errorEl.textContent = '';
    }
    return '';
}
export function validateField(field, rules, context, form) {
    if (field.type === 'radio') {
        return validateRadioGroup(field.name, form, field.dataset.groupMessage ?? 'Оберіть один із варіантів.');
    }
    field.setCustomValidity('');
    if (field.type === 'checkbox' && field.required && !field.checked) {
        const msg = field.dataset.requiredMessage ?? 'Позначте цей прапорець для продовження.';
        field.setCustomValidity(msg);
        showFieldError(field, msg, form);
        return msg;
    }
    const nativeMessage = getNativeMessage(field);
    if (nativeMessage !== '') {
        showFieldError(field, nativeMessage, form);
        return nativeMessage;
    }
    const fieldRules = rules[field.name] ?? [];
    for (const rule of fieldRules) {
        const customMessage = rule(field.value, context);
        if (customMessage !== '') {
            field.setCustomValidity(customMessage);
            showFieldError(field, customMessage, form);
            return customMessage;
        }
    }
    clearFieldError(field, form);
    return '';
}
export function renderErrorSummary(errors, summaryBox) {
    if (errors.length === 0) {
        summaryBox.hidden = true;
        summaryBox.replaceChildren();
        return;
    }
    const title = document.createElement('p');
    title.className = 'error-summary__title';
    title.textContent = `У формі виявлено помилки (${errors.length}). Перевірте позначені поля:`;
    const list = document.createElement('ul');
    list.className = 'error-summary__list';
    const items = errors.map(({ fieldId, label, message }) => {
        const li = document.createElement('li');
        const link = document.createElement('a');
        link.href = `#${fieldId}`;
        link.textContent = `${label}: ${message}`;
        li.append(link);
        return li;
    });
    list.append(...items);
    summaryBox.replaceChildren(title, list);
    summaryBox.hidden = false;
    summaryBox.focus();
}
export function validateForm(form, rules, context, summaryBox) {
    const errors = [];
    const checkedGroups = new Set();
    for (const field of Array.from(form.elements)) {
        if (!field.name || field.disabled || field.type === 'hidden') {
            continue;
        }
        if (field.type === 'radio') {
            if (checkedGroups.has(field.name)) {
                continue;
            }
            checkedGroups.add(field.name);
            const msg = validateRadioGroup(field.name, form, field.dataset.groupMessage ?? 'Оберіть один із варіантів.');
            if (msg !== '') {
                const legend = field.closest('fieldset')?.querySelector('legend');
                errors.push({
                    fieldId: field.id,
                    label: legend ? legend.textContent.trim() : field.name,
                    message: msg
                });
            }
            continue;
        }
        const msg = validateField(field, rules, context, form);
        if (msg !== '') {
            const labelEl = form.querySelector(`label[for="${CSS.escape(field.id)}"]`);
            const labelText = labelEl ? labelEl.textContent.replace(':', '').trim() : field.name;
            errors.push({
                fieldId: field.id,
                label: labelText,
                message: msg
            });
        }
    }
    renderErrorSummary(errors, summaryBox);
    return errors.length === 0;
}
//# sourceMappingURL=form-validation.js.map