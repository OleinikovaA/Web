import type { Gadget } from './gadget.js';


export interface ValidationFormValues {
  inStock?: boolean;
}

export interface ValidationContext {
  items?: readonly Gadget[];
  currentId?: string | null;
  today?: string;
  formValues?: ValidationFormValues;
}

export type Validator = (value: string, context: ValidationContext) => string;
export type ValidationRules = Partial<Record<string, readonly Validator[]>>;