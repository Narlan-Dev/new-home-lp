import { Gift } from 'types/gifts';

export const compareGifts = (a: Gift, b: Gift) => a.order - b.order || a.createdAt - b.createdAt || a.name.localeCompare(b.name, 'pt-BR');

export const nextGiftOrder = (gifts: Gift[]) => gifts.reduce((last, gift) => Math.max(last, gift.order), 0) + 1;

const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLocaleLowerCase('pt-BR');

export function filterGifts(gifts: Gift[], search = '') {
  const term = normalize(search.trim());
  return term ? gifts.filter((gift) => normalize(gift.name).includes(term)) : gifts;
}

export const pageCountOf = (total: number, pageSize: number) => Math.max(1, Math.ceil(total / pageSize));

export function paginate<Type>(items: Type[], page: number, pageSize: number) {
  const current = Math.min(Math.max(1, page), pageCountOf(items.length, pageSize));
  return { page: current, items: items.slice((current - 1) * pageSize, current * pageSize) };
}
