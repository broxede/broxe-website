import type { ImageMetadata } from 'astro';

/** Base-sicherer interner Link: url('/produktion') -> '/broxe-website/produktion' */
export function url(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (/^(https?:|mailto:|tel:)/.test(path)) return path;
  const [p, hash] = path.split('#');
  const clean = p === '' || p === '/' ? '/' : '/' + p.replace(/^\//, '');
  return base + clean + (hash ? '#' + hash : '');
}

export const asset = (path: string) => url(path);

const images = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/**/*.{jpg,jpeg,png,webp,avif,svg}',
  { eager: true },
);

/** img('bilder/wasser.jpg') -> ImageMetadata */
export function img(path: string): ImageMetadata {
  const m = images[`../assets/${path}`];
  if (!m) throw new Error(`Bild nicht gefunden: ${path}`);
  return m.default;
}

export const CONTACT = {
  email: 'info@broxe.de',
  phone: '+49 (0) 40 558225661',
  tel: 'tel:+4940558225661',
};
