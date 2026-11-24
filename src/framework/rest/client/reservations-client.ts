import { isValidDatabaseKey } from 'utils/isValidDatabaseKey';
import { API_ENDPOINTS } from './api-endpoints';
import { ApiError, HttpClient } from './http-client';

import { Gift, Reservation, ReserveGiftValues } from 'types/gifts';

const SERVER_TIMESTAMP = { '.sv': 'timestamp' } as const;

export class GiftUnavailableError extends Error {
  readonly reason: 'taken' | 'gone';

  constructor(reason: 'taken' | 'gone') {
    super(reason === 'taken' ? 'Presente já reservado' : 'Presente não existe mais');
    this.name = 'GiftUnavailableError';
    this.reason = reason;
  }
}

const reservationPath = (giftId: string) => {
  if (!isValidDatabaseKey(giftId)) throw new ApiError('not-found', 'Identificador inválido');
  return `${API_ENDPOINTS.RESERVATIONS}/${giftId}`;
};

const giftPath = (giftId: string) => `${API_ENDPOINTS.GIFTS}/${giftId}`;

export const whatsappDigits = (value: string) => {
  const digits = value.replace(/\D/g, '');
  return digits.length > 11 && digits.startsWith('55') ? digits.slice(2) : digits;
};

const toStored = (values: ReserveGiftValues) => {
  const email = values.email.trim();
  const message = values.message.trim();
  return {
    name: values.name.trim(),
    whatsapp: whatsappDigits(values.whatsapp),
    ...(email && { email }),
    ...(message && { message }),
    anonymous: values.anonymous,
    createdAt: SERVER_TIMESTAMP
  };
};

const flagReserved = (giftId: string) => HttpClient.put(`${giftPath(giftId)}/reserved`, true);

async function explainDenied(giftId: string, original: ApiError): Promise<Error> {
  const healed = await flagReserved(giftId).then(
    () => true,
    () => false
  );
  if (healed) return new GiftUnavailableError('taken');

  const gift = await HttpClient.get<Gift | null>(giftPath(giftId)).catch(() => undefined);
  if (gift === null) return new GiftUnavailableError('gone');
  if (gift?.reserved) return new GiftUnavailableError('taken');
  return original;
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const fromRecord = (stored: Record<string, Omit<Reservation, 'giftId'>> | null | undefined): Record<string, Reservation> =>
  Object.fromEntries(Object.entries(stored ?? {}).map(([giftId, value]) => [giftId, { ...value, giftId }]));

export const reservationsClient = {
  fromRecord,

  async all(): Promise<Record<string, Reservation>> {
    return fromRecord(await HttpClient.get<Record<string, Omit<Reservation, 'giftId'>> | null>(API_ENDPOINTS.RESERVATIONS));
  },

  async reserve(giftId: string, values: ReserveGiftValues): Promise<void> {
    try {
      await HttpClient.put(reservationPath(giftId), toStored(values));
    } catch (error) {
      if (error instanceof ApiError && error.code === 'permission-denied') throw await explainDenied(giftId, error);
      throw error;
    }

    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        await flagReserved(giftId);
        return;
      } catch {
        await wait(400 * (attempt + 1));
      }
    }
  },

  async release(giftId: string): Promise<void> {
    await HttpClient.delete(reservationPath(giftId));
    await HttpClient.delete(`${giftPath(giftId)}/reserved`);
  },

  async remove(giftId: string): Promise<void> {
    await HttpClient.delete(reservationPath(giftId));
  }
};
