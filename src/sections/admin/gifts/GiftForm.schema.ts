import { GIFT_LIMITS } from 'constants/gifts';

import { CreateGift, Gift, UpdateGift } from 'types/gifts';
import { GiftFormErrors, GiftFormValues } from './GiftForm.types';

const PRICE_FORMAT = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function parsePrice(text: string): number | null {
  const cleaned = text.replace(/R\$|\s/g, '');
  if (!/^\d[\d.,]*$/.test(cleaned)) return null;

  let normalized = cleaned;
  const commaAt = cleaned.indexOf(',');
  if (commaAt >= 0) {
    if (cleaned.indexOf(',', commaAt + 1) >= 0 || cleaned.lastIndexOf('.') > commaAt) return null;
    normalized = cleaned.replace(/\./g, '').replace(',', '.');
  } else if (cleaned.includes('.')) {
    const [first, ...rest] = cleaned.split('.');
    if (first !== '0' && rest.every((group) => group.length === 3)) normalized = [first, ...rest].join('');
    else if (rest.length > 1) return null;
  }

  const decimals = normalized.split('.')[1] ?? '';
  if (decimals.length > 2) return null;

  const value = Number(normalized);
  return Number.isFinite(value) ? value : null;
}

export const formatPriceInput = (value: number) => PRICE_FORMAT.format(value);

const parseOrder = (text: string) => {
  const trimmed = text.trim();
  return trimmed ? Number(trimmed.replace(',', '.')) : undefined;
};

export function isHttpUrl(value: string) {
  if (value.length > GIFT_LIMITS.urlMax || !/^https?:\/\/.+/.test(value)) return false;
  try {
    return Boolean(new URL(value));
  } catch {
    return false;
  }
}

export function validateGiftForm(values: GiftFormValues): GiftFormErrors {
  const errors: GiftFormErrors = {};

  const name = values.name.trim();
  if (!name || name.length > GIFT_LIMITS.nameMax) errors.name = 'admin.gifts.form.error.name';

  const price = parsePrice(values.price);
  if (price === null || price <= 0 || price > GIFT_LIMITS.priceMax) errors.price = 'admin.gifts.form.error.price';

  if (!isHttpUrl(values.url.trim())) errors.url = 'admin.gifts.form.error.url';

  const image = values.image.trim();
  if (image && !isHttpUrl(image)) errors.image = 'admin.gifts.form.error.image';

  const order = parseOrder(values.order);
  if (order !== undefined && !Number.isFinite(order)) errors.order = 'admin.gifts.form.error.order';

  return errors;
}

export function toCreateGift(values: GiftFormValues, fallbackOrder: number): CreateGift {
  const image = values.image.trim();

  return {
    name: values.name.trim(),
    price: parsePrice(values.price) ?? 0,
    url: values.url.trim(),
    ...(image ? { image } : {}),
    order: parseOrder(values.order) ?? fallbackOrder
  };
}

export function toUpdateGift(values: GiftFormValues, fallbackOrder: number): UpdateGift {
  return { ...toCreateGift(values, fallbackOrder), image: values.image.trim() || null };
}

export function giftToFormValues(gift: Gift): GiftFormValues {
  return {
    name: gift.name,
    price: formatPriceInput(gift.price),
    url: gift.url,
    image: gift.image ?? '',
    order: String(gift.order)
  };
}
