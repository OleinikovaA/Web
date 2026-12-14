export const DEVICE_TYPES = [
  'Телефон',
  'Ноутбук',
  'Навушники',
  'Смарт-годинник',
  'Планшет',
  'Акустика',
  'Камери',
] as const;

export type DeviceType = (typeof DEVICE_TYPES)[number];

export interface Variant {
  modification: string;
  feature: string;
  price: number;
}

export interface Gadget {
  readonly id: string;
  title: string;
  category: DeviceType;
  modelCode: string;
  price: number;
  inStock: boolean;
  warrantyMonths: number | null;
  addedAt: string;
  image: string;
  imageAlt: string;
  specs: string;
  summary: string;
  manufacturer: string;
  specsList: readonly (readonly [string, string])[];
  variants: readonly Variant[];
}

export type NewGadget = Omit<Gadget, 'id'>;

export type GadgetPreview = Pick<Gadget, 'id' | 'title' | 'price'>;