export const PLACEHOLDER_URL = 'https://example.com/link-do-presente';

export const SEED_GIFTS = [
  ['panelas', 'Jogo de panelas', 389.9],
  ['jantar', 'Aparelho de jantar', 459],
  ['cafeteira', 'Cafeteira elétrica', 219.9],
  ['toalhas', 'Jogo de toalhas', 149.9],
  ['airfryer', 'Air fryer', 399],
  ['tacas', 'Kit de taças', 129.9],
  ['liquidificador', 'Liquidificador', 189.9],
  ['facas', 'Conjunto de facas', 169.9]
];

export const giftRecord = ([, name, price], index, timestamp) => ({
  name,
  price,
  url: PLACEHOLDER_URL,
  order: index + 1,
  createdAt: timestamp,
  updatedAt: timestamp
});
