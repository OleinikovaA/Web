export function isFormField(element) {
    return (element instanceof HTMLInputElement ||
        element instanceof HTMLSelectElement ||
        element instanceof HTMLTextAreaElement);
}
export function getFields(form) {
    return Array.from(form.elements).filter(isFormField);
}
export function getNamedField(form, name) {
    const item = form.elements.namedItem(name);
    return item instanceof Element && isFormField(item) ? item : null;
}
//# sourceMappingURL=form-fields.js.map