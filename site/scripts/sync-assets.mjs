// Kopiert die benötigten Dateien aus der Sicherung (../assets) in das Astro-Projekt.
// Die Kopien sind in .gitignore, damit nichts doppelt im Repo liegt.
// Ausnahme Videos: public/videos enthält verkleinerte Web-Fassungen und liegt im Repo
// (erzeugt mit scripts/compress-videos.sh).
import { cpSync, mkdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const site = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(site, '..', 'assets');
if (!existsSync(src)) throw new Error(`Sicherung nicht gefunden: ${src}`);

const copy = (from, to) => {
  mkdirSync(dirname(to), { recursive: true });
  cpSync(from, to, { recursive: true });
};
for (const dir of ['bilder', 'logos', 'icons']) copy(join(src, dir), join(site, 'src/assets', dir));
copy(join(src, 'icons/favicon.ico'), join(site, 'public/favicon.ico'));
copy(join(src, 'icons/apple-touch-icon.png'), join(site, 'public/apple-touch-icon.png'));
console.log('Assets aus ../assets kopiert.');
