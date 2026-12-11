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

/**
 * Sichtbarkeit für Suchmaschinen und KI-Crawler. EIN Schalter, und zwar die Adresse:
 * Freigegeben ist die Seite nur, wenn SITE in astro.config.mjs auf die Live-Adresse zeigt.
 * Jede andere Adresse (Vorschau auf github.io, lokal) bleibt gesperrt (noindex + robots.txt Disallow).
 * Beim Livegang reicht es deshalb, in astro.config.mjs SITE und BASE umzustellen. So kann die
 * Live-Seite nicht versehentlich mit noindex online gehen und die Vorschau nicht versehentlich offen sein.
 */
const LIVE_HOSTS = ['broxe.de', 'www.broxe.de'];
export const INDEXABLE = LIVE_HOSTS.includes(new URL(import.meta.env.SITE ?? 'http://localhost').hostname);

/** Absolute URL zur Seite, z. B. abs('/produktion') -> https://broxe.de/produktion */
export function abs(path = '/'): string {
  // Seiten mit Schrägstrich am Ende, so wie der Server sie ausliefert (ohne Umleitung)
  const u = url(path);
  const withSlash = /\.[a-z0-9]+$/i.test(u) || u.endsWith('/') ? u : u + '/';
  return new URL(withSlash, import.meta.env.SITE).href;
}

/** Alle öffentlichen Seiten mit Sprachpaaren (für Sitemap, hreflang und llms.txt) */
export const PAGES: { path: string; lang: 'de' | 'en'; alt?: string; title: string; summary: string }[] = [
  { path: '/', lang: 'de', alt: '/en', title: 'Startseite', summary: 'Überblick: Produktion, Handel & Distribution, Marken (CABIN DENMARK, Mustang Survival, GMM, MUNIN 2.0 PRO).' },
  { path: '/en', lang: 'en', alt: '/', title: 'Home (English)', summary: 'Overview: production, trade & distribution, brands.' },
  { path: '/produktion', lang: 'de', title: 'Produktion', summary: 'Eigenmarken (CABIN DENMARK) und OEM-Auftragsfertigung für maritime Komponenten in Norddeutschland.' },
  { path: '/handel-distribution', lang: 'de', title: 'Handel & Distribution', summary: 'Import, Beratung und Vertrieb internationaler Marinemarken in Deutschland und der EU (BMMS).' },
  { path: '/mustang-survival', lang: 'de', alt: '/en/mustang-survival', title: 'Mustang Survival', summary: 'Broxe ist Vertriebspartner von Mustang Survival: Rettungswesten, Immersion Suits, Trockenanzüge für Marine, Behörden, SAR, Offshore und Berufsschifffahrt.' },
  { path: '/en/mustang-survival', lang: 'en', alt: '/mustang-survival', title: 'Mustang Survival (English)', summary: 'Broxe distributes Mustang Survival in Germany as official distribution partner: immersion suits, rescue suits for responders, life jackets and work vests for commercial marine, offshore and authorities. Project prices on request.' },
  { path: '/munin-2-0-pro', lang: 'de', alt: '/en/munin-2-0-pro', title: 'MUNIN 2.0 PRO (OdinsGuard)', summary: 'Passive Drohnenerkennung und Pilotenortung für Behörden, Sicherheitskräfte und kritische Infrastruktur.' },
  { path: '/en/munin-2-0-pro', lang: 'en', alt: '/munin-2-0-pro', title: 'MUNIN 2.0 PRO (English)', summary: 'Passive drone detection and pilot location.' },
  { path: '/uber-uns', lang: 'de', title: 'Über uns', summary: 'Broxe GmbH & Co. KG, Neumünster: Geschichte, Werte und Team.' },
  { path: '/soop', lang: 'de', title: 'Soop', summary: 'Partnerschaft mit SOOP, einer Helmholtz-Plattform zur Meeresbeobachtung.' },
  { path: '/impressum', lang: 'de', title: 'Impressum', summary: 'Anbieterkennzeichnung.' },
  { path: '/datenschutz', lang: 'de', title: 'Datenschutz', summary: 'Datenschutzerklärung.' },
];

/** Firmendaten als schema.org/JSON-LD (Quelle: content/impressum.md) */
export function organizationLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': abs('/') + '#organization',
    name: 'Broxe GmbH & Co. KG',
    alternateName: ['Broxe', 'Broxe Marine Products'],
    url: abs('/'),
    logo: abs('/og/logo-broxe.png'),
    email: CONTACT.email,
    telephone: '+49 40 558225661',
    vatID: 'DE299011539',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Haart 224',
      postalCode: '24539',
      addressLocality: 'Neumünster',
      addressRegion: 'Schleswig-Holstein',
      addressCountry: 'DE',
    },
    identifier: { '@type': 'PropertyValue', propertyID: 'Handelsregister Amtsgericht Kiel', value: 'HRA 13161' },
    areaServed: ['DE', 'EU'],
    knowsAbout: ['Yachtbeleuchtung', 'OEM-Fertigung maritimer Komponenten', 'Rettungswesten', 'Immersion Suits', 'Marine-Antennen', 'Drohnenerkennung'],
    brand: [
      { '@type': 'Brand', name: 'CABIN DENMARK', url: 'https://cabindenmark.com' },
    ],
    makesOffer: [
      { '@type': 'Offer', itemOffered: { '@type': 'Brand', name: 'CABIN DENMARK' }, description: 'Hersteller von Yachtbeleuchtung' },
      { '@type': 'Offer', itemOffered: { '@type': 'Brand', name: 'Mustang Survival' }, description: 'Vertriebspartner in Deutschland', url: abs('/mustang-survival') },
      { '@type': 'Offer', itemOffered: { '@type': 'Brand', name: 'GMM' }, description: 'Marine-Antennen (RR-Antennen), Vertrieb über Broxe' },
      { '@type': 'Offer', itemOffered: { '@type': 'Brand', name: 'MUNIN 2.0 PRO (OdinsGuard)' }, description: 'Passive Drohnenerkennung', url: abs('/munin-2-0-pro') },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'OEM-Auftragsfertigung maritimer Komponenten' }, url: abs('/produktion') },
    ],
  };
}
