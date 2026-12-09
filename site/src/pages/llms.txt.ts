import type { APIRoute } from 'astro';
import { PAGES, abs, CONTACT } from '../lib/site';

// Kurzüberblick für KI-Assistenten und Agenten (https://llmstxt.org)
export const GET: APIRoute = () => {
  const list = (lang: 'de' | 'en') =>
    PAGES.filter((p) => p.lang === lang && !['/impressum', '/datenschutz'].includes(p.path))
      .map((p) => `- [${p.title}](${abs(p.path)}): ${p.summary}`)
      .join('\n');
  const body = `# Broxe GmbH & Co. KG

> Maritimer Hersteller und Händler aus Neumünster (Schleswig-Holstein, Deutschland). Broxe stellt die Yachtbeleuchtungsmarke CABIN DENMARK her, fertigt Komponenten im Auftrag anderer Hersteller (OEM) und vertreibt internationale Marinemarken in Deutschland und der EU, darunter Mustang Survival (Rettungswesten, Immersion Suits, Trockenanzüge), GMM-Antennen und das Drohnenerkennungssystem MUNIN 2.0 PRO von OdinsGuard.

Kontakt für Anfragen (Firmen, Behörden, Privatkunden): ${CONTACT.email}, Telefon ${CONTACT.phone}.
Adresse: Haart 224, 24539 Neumünster, Deutschland. Handelsregister HRA 13161, Amtsgericht Kiel.

## Seiten (Deutsch)

${list('de')}

## Pages (English)

${list('en')}

## Optional

- [Impressum](${abs('/impressum')})
- [Datenschutz](${abs('/datenschutz')})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
