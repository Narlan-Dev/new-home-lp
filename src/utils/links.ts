export function buildWhatsappUrl(number: string, message?: string) {
  const query = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${number}${query}`;
}

export function buildInstagramUrl(handle: string) {
  return `https://www.instagram.com/${handle}`;
}
