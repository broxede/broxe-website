import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { marked } from 'marked';
import { url } from './site';

/** Liest eine Datei aus ../content (Sicherung) und gibt HTML zurück. */
export function legalHtml(name: string): string {
  const file = join(process.cwd(), '..', 'content', `${name}.md`);
  let md = readFileSync(file, 'utf8').replace(/^---[\s\S]*?---\s*/, '');
  // Erste Überschrift wird zur Seitenüberschrift
  md = md.replace(/^## /, '# ');
  // Datenschutz: Die Sicherung hat Überschriften als einfache Zeilen. Gliederung wiederherstellen.
  if (name === 'datenschutz') md = structure(md);
  // broxe@broxe.de -> info@broxe.de
  md = md.replaceAll('broxe@broxe.de', 'info@broxe.de');
  let html = marked.parse(md, { async: false }) as string;
  // interne Links base-sicher machen
  html = html.replace(/href="(\/[^"]*)"/g, (_, p) => `href="${url(p)}"`);
  return html;
}

function isShort(l: string) {
  return l.length > 0 && l.length < 90 && !/[.:,;!?]$/.test(l) && !/^[#\[\-*]/.test(l);
}

function structure(md: string): string {
  const blocks = md.split(/\n{2,}/).map((b) => b.trim());
  const out: string[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    if (/^\d+\. \S/.test(b) && b.length < 90) { out.push('## ' + b.replace(/^(\d+)\. /, '$1\\. ')); continue; }
    if (isShort(b)) {
      let j = i;
      while (j < blocks.length && isShort(blocks[j])) j++;
      if (j - i >= 3) { out.push(blocks.slice(i, j).map((x) => '- ' + x).join('\n')); i = j - 1; continue; }
      out.push('### ' + b); continue;
    }
    if (/\?$/.test(b) && b.length < 90) { out.push('#### ' + b); continue; }
    out.push(b);
  }
  return out.join('\n\n');
}
