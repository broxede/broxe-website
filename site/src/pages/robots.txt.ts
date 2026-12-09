import type { APIRoute } from 'astro';
import { INDEXABLE, abs } from '../lib/site';

// Gesteuert über INDEXABLE in src/lib/site.ts
export const GET: APIRoute = () =>
  new Response(
    INDEXABLE
      ? `User-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`
      : `# Vorschau: gesperrt, bis INDEXABLE in src/lib/site.ts auf true steht\nUser-agent: *\nDisallow: /\n`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
