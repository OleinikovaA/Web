import type { ValidationContext, ValidationRules, Validator } from './types/validation.js';
import { getFields, type FormField } from './form-fields.js';
import { getNativeMessage } from './messages.js';
import { ADMIN_RULES } from './validators.js';

export interface FieldError {
  fieldId: string;
  label: string;
  message: string;
}

export function toRuleMap(
  rules: ValidationRules,
): ReadonlyMap<string, readonly Validator[]> {
  return new Map(
    Object.entries(rules).filter(
      (entry): entry is [string, readonly Validator[]] => entry[1] !== undefined,
    ),
  );
}

export function getRules(
  ruleMap: ReadonlyMap<string, readonly Validator[]>,
  name: string,
): readonly Validator[] {
  return ruleMap.get(name) ?? [];
}

export function getFieldErrorElement(
  field: FormField,
  form: HTMLFormElement,
): HTMLElement | null {
  if (field.id === '') {
    return null;
  }
  const errorId = `${field.id}-error`;
  const el = form.querySelector(`#${CSS.escape(errorId)}`);
  return el instanceof HTMLElement ? el : null;
}

export function showFieldError(
  field: FormField,
  message: string,
  form: HTMLFormElement,
): void {
  field.setAttribute('aria-invalid', 'true');
  const errorEl = getFieldErrorElement(field, form);
  if (errorEl !== null) {
    errorEl.textContent = message;
  }
}

export function clearFieldError(field: FormField, form: HTMLFormElement): void {
  field.removeAttribute('aria-invalid');
  const errorEl = getFieldErrorElement(field, form);
  if (errorEl !== null) {
    errorEl.textContent = '';
  }
}

export function validateRadioGroup(
  groupName: string,
  form: HTMLFormElement,
  messageText: string,
): string {
  const radios = Array.from(
    form.querySelectorAll(`input[type="radio"][name="${CSS.escape(groupName)}"]`),
  ).filter((el): el is HTMLInputElement => el instanceof HTMLInputElement);

  const firstRadio = radios[0];
  if (firstRadio === undefined) {
    return '';
  }

  const fieldset = firstRadio.closest('fieldset');
  const errorEl = form.querySelector(`#${CSS.escape(groupName)}-error`);
  const isChecked = radios.some((radio) => radio.checked);

  if (!isChecked) {
    for (const radio of radios) {
      radio.setCustomValidity(messageText);
    }
    if (fieldset !== null) {
      fieldset.setAttribute('aria-invalid', 'true');
    }
    if (errorEl instanceof HTMLElement) {
      errorEl.textContent = messageText;
    }
    return messageText;
  }

  for (const radio of radios) {
    radio.setCustomValidity('');
  }
  if (fieldset !== null) {
    fieldset.removeAttribute('aria-invalid');
  }
  if (errorEl instanceof HTMLElement) {
    errorEl.textContent = '';
  }
  return '';
}

export function validateField(
  field: FormField,
  ruleMap: ReadonlyMap<string, readonly Validator[]>,
  context: ValidationContext,
  form: HTMLFormElement,
): string {
  if (field instanceof HTMLInputElement && field.type === 'radio') {
    return validateRadioGroup(
      field.name,
      form,
      field.dataset.groupMessage ?? 'Оберіть один із варіантів.',
    );
  }

  field.setCustomValidity('');

  if (
    field instanceof HTMLInputElement &&
    field.type === 'checkbox' &&
    field.required &&
    !field.checked
  ) {
    const msg =
      field.dataset.requiredMessage ?? 'Позначте цей прапорець для продовження.';
    field.setCustomValidity(msg);
    showFieldError(field, msg, form);
    return msg;
  }

  const nativeMessage = getNativeMessage(field);
  if (nativeMessage !== '') {
    showFieldError(field, nativeMessage, form);
    return nativeMessage;
  }

  const fieldRules = getRules(ruleMap, field.name);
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

export function renderErrorSummary(
  errors: readonly FieldError[],
  summaryBox: HTMLElement,
): void {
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

export function validateForm(
  form: HTMLFormElement,
  ruleMap: ReadonlyMap<string, readonly Validator[]>,
  context: ValidationContext,
  summaryBox: HTMLElement,
): boolean {
  const errors: FieldError[] = [];
  const checkedGroups = new Set<string>();

  for (const field of getFields(form)) {
    if (
      field.name === '' ||
      field.disabled ||
      (field instanceof HTMLInputElement && field.type === 'hidden')
    ) {
      continue;
    }

    if (field instanceof HTMLInputElement && field.type === 'radio') {
      if (checkedGroups.has(field.name)) {
        continue;
      }
      checkedGroups.add(field.name);
      const msg = validateRadioGroup(
        field.name,
        form,
        field.dataset.groupMessage ?? 'Оберіть один із варіантів.',
      );
      if (msg !== '') {
        const legend = field.closest('fieldset')?.querySelector('legend');
        const legendText = legend?.textContent?.trim();
        errors.push({
          fieldId: field.id,
          label:
            legendText !== undefined && legendText !== ''
              ? legendText
              : field.name,
          message: msg,
        });
      }
      continue;
    }

    const msg = validateField(field, ruleMap, context, form);
    if (msg !== '') {
      const labelEl = form.querySelector(`label[for="${CSS.escape(field.id)}"]`);
      const rawLabel = labelEl?.textContent?.replace(':', '').trim();
      errors.push({
        fieldId: field.id,
        label:
          rawLabel !== undefined && rawLabel !== '' ? rawLabel : field.name,
        message: msg,
      });
    }
  }

  renderErrorSummary(errors, summaryBox);
  return errors.length === 0;
}