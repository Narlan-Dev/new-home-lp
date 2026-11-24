export interface HeroSlide {
  image?: string;
  focus?: number;
}

const photos = import.meta.glob<string>('/src/assets/images/hero/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default'
});

const images = Object.entries(photos)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, url]) => url);

const FOCUS = [57, 60, 50, 57, 47, 50, 50, 50];

export const HERO_SLIDES: HeroSlide[] = images.length ? images.map((image, i) => ({ image, focus: FOCUS[i] })) : [{}, {}, {}];

export const HERO_PANELS = 3;
export const HERO_PANEL_STEP = Math.floor(HERO_SLIDES.length / HERO_PANELS) || 1;

export const HERO_AUTOPLAY_MS = 8000;
