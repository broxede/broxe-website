import { defineConfig } from 'astro/config';

// ZENTRALE ADRESSE. Vorschau: https://broxede.github.io/broxe-website/
// Livegang auf broxe.de: SITE = 'https://broxe.de' und BASE = '' setzen (siehe LIVEGANG.md).
const SITE = 'https://broxede.github.io';
const BASE = '/broxe-website';

const to = (path) => `${BASE}${path}`;

export default defineConfig({
  site: SITE,
  base: BASE || '/',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  // Alte EN-Adressen, die auf broxe.de nur die deutsche Startseite zeigten (siehe redirects/weiterleitungen.md).
  // Auf GitHub Pages entstehen daraus kleine HTML-Seiten mit Sofort-Weiterleitung und canonical auf das Ziel.
  redirects: {
    '/en/produktion': to('/en/'),
    '/en/handel-distribution': to('/en/'),
    '/en/uber-uns': to('/en/'),
    '/en/soop': to('/en/'),
    '/en/impressum': to('/impressum/'),
    '/en/datenschutz': to('/datenschutz/'),
  },
});
