export type FormField =
  | HTMLInputElement
  | HTMLSelectElement
  | HTMLTextAreaElement;

export function isFormField(element: Element): element is FormField {
  return (
    element instanceof HTMLInputElement ||
    element instanceof HTMLSelectElement ||
    element instanceof HTMLTextAreaElement
  );
}

export function getFields(form: HTMLFormElement): FormField[] {
  return Array.from(form.elements).filter(isFormField);
}

export function getNamedField(
  form: HTMLFormElement,
  name: string,
): FormField | null {
  const item = form.elements.namedItem(name);
  return item instanceof Element && isFormField(item) ? item : null;
}