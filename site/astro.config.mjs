import { defineConfig } from 'astro/config';

// Vorschau auf GitHub Pages: https://broxede.github.io/broxe-website/
export default defineConfig({
  site: 'https://broxede.github.io',
  base: '/broxe-website',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
