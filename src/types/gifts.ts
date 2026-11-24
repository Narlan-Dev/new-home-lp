export interface Gift {
  id: string;
  name: string;
  price: number;
  url: string;
  image?: string;
  order: number;
  reserved?: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface CreateGift {
  name: string;
  price: number;
  url: string;
  image?: string;
  order: number;
}

export type UpdateGift = Partial<Omit<CreateGift, 'image'>> & { image?: string | null };

export interface GiftQueryOptions {
  search?: string;
}

export interface ReserveGiftValues {
  name: string;
  whatsapp: string;
  email: string;
  message: string;
  anonymous: boolean;
}

export interface Reservation {
  giftId: string;
  name: string;
  whatsapp: string;
  email?: string;
  message?: string;
  anonymous?: boolean;
  createdAt: number;
}
