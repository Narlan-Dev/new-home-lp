import { whatsappDigits } from 'framework/rest/client/reservations-client';

import { ReserveGiftValues } from 'types/gifts';

export type ReserveGiftField = 'name' | 'whatsapp' | 'email' | 'message';

export const RESERVE_LIMITS = { nameMax: 120, emailMax: 254, messageMax: 500 } as const;

export type ReserveGiftErrors = Partial<Record<ReserveGiftField, string>>;

export const emptyReserveGiftValues: ReserveGiftValues = { name: '', whatsapp: '', email: '', message: '', anonymous: false };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function formatWhatsapp(value: string) {
  const digits = whatsappDigits(value).slice(0, 11);
  if (!digits) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function validateReserveGift(values: ReserveGiftValues): ReserveGiftErrors {
  const errors: ReserveGiftErrors = {};

  const name = values.name.trim();
  if (name.length < 2 || name.length > RESERVE_LIMITS.nameMax) errors.name = 'reserve.error.name';

  const digits = whatsappDigits(values.whatsapp);
  if (digits.length < 10 || digits.length > 11) errors.whatsapp = 'reserve.error.whatsapp';

  const email = values.email.trim();
  if (email && (email.length > RESERVE_LIMITS.emailMax || !EMAIL_PATTERN.test(email))) errors.email = 'reserve.error.email';

  if (values.message.trim().length > RESERVE_LIMITS.messageMax) errors.message = 'reserve.error.message';

  return errors;
}

export const firstName = (fullName: string) => {
  const first = fullName.trim().split(/\s+/)[0] ?? '';
  return first.charAt(0).toLocaleUpperCase('pt-BR') + first.slice(1);
};
