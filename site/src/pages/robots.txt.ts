import type { APIRoute } from 'astro';
import { INDEXABLE, abs } from '../lib/site';

// Gesteuert über INDEXABLE in src/lib/site.ts (folgt der Adresse SITE in astro.config.mjs)
export const GET: APIRoute = () =>
  new Response(
    INDEXABLE
      ? `User-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`
      : `# Vorschau: gesperrt, solange SITE in astro.config.mjs nicht auf broxe.de zeigt\nUser-agent: *\nDisallow: /\n`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
