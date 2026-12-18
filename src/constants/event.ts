import aboutPhoto from 'assets/images/about.webp';

const FIRST_NAME = 'Luanderson';
const SECOND_NAME = 'Paty';

export const COUPLE = {
  first: FIRST_NAME,
  second: SECOND_NAME,
  names: `${FIRST_NAME} & ${SECOND_NAME}`,
  initials: `${FIRST_NAME[0]} & ${SECOND_NAME[0]}`
};

export const EVENT = {
  startsAt: '2027-01-16T19:00:00-03:00',
  endsAt: '2027-01-16T22:00:00-03:00',
  address: 'Ministério Apostólico Vida no Espírito',
  mapUrl: 'https://maps.app.goo.gl/HGzLhHLtUKLbsRSq5'
} as const;

export const ABOUT_PHOTO: string | undefined = aboutPhoto;
