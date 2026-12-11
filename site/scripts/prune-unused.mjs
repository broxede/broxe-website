// Entfernt nach dem Build alle Bilder aus dist/_astro, auf die keine Seite verweist.
//
// Hintergrund: src/lib/site.ts lädt pauschal alle Bilder aus der Sicherung (import.meta.glob).
// Astro legt deshalb auch unbenutzte Originale in den Build, zum Beispiel die Logos der
// entfernten Marken. Verlinkt waren sie nicht, über ihre Adresse aber abrufbar.
// Läuft automatisch als letzter Schritt von "npm run build".
import { readdirSync, readFileSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, extname, join } from 'node:path';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const TEXT = new Set(['.html', '.css', '.js', '.mjs', '.txt', '.xml', '.json', '.webmanifest']);
const IMAGE = new Set(['.png', '.jpg', '.jpeg', '.webp', '.avif', '.svg', '.gif', '.ico']);

const files = readdirSync(dist, { recursive: true, withFileTypes: true })
  .filter((e) => e.isFile())
  .map((e) => join(e.parentPath, e.name));

// Alles, was ein Browser lesen kann: Seiten, Styles, Skripte, Sitemap, llms.txt
const referenced = files
  .filter((f) => TEXT.has(extname(f).toLowerCase()))
  .map((f) => readFileSync(f, 'utf8'))
  .join('\n');

const removed = [];
for (const entry of readdirSync(join(dist, '_astro'))) {
  if (!IMAGE.has(extname(entry).toLowerCase())) continue;
  if (referenced.includes(entry) || referenced.includes(encodeURI(entry))) continue;
  rmSync(join(dist, '_astro', entry));
  removed.push(entry);
}

console.log(
  removed.length
    ? `Unbenutzte Bilder aus dem Build entfernt (${removed.length}):\n  ${removed.join('\n  ')}`
    : 'Keine unbenutzten Bilder im Build.',
);
