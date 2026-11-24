export interface GiftFormValues {
  name: string;
  price: string;
  url: string;
  image: string;
  order: string;
}

export type GiftFormField = keyof GiftFormValues;

export type GiftFormErrors = Partial<Record<GiftFormField, string>>;
