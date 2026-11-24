import { ReserveGiftValues } from 'types/gifts';

export type GuestProfile = Pick<ReserveGiftValues, 'name' | 'whatsapp' | 'email' | 'anonymous'>;

const STORAGE_KEY = 'new_home_lp:guest';

const isText = (value: unknown): value is string => typeof value === 'string';

export function loadGuestProfile(): GuestProfile | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const data: unknown = JSON.parse(raw);
    if (typeof data !== 'object' || data === null) return null;
    const { name, whatsapp, email, anonymous } = data as Record<string, unknown>;
    if (!isText(name) || !isText(whatsapp)) return null;

    return { name, whatsapp, email: isText(email) ? email : '', anonymous: anonymous === true };
  } catch {
    return null;
  }
}

export function saveGuestProfile(profile: GuestProfile) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    return;
  }
}

export function clearGuestProfile() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    return;
  }
}
