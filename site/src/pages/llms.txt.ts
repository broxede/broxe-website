import type { APIRoute } from 'astro';
import { PAGES, abs, CONTACT } from '../lib/site';

// Kurzüberblick für KI-Assistenten und Agenten (https://llmstxt.org)
export const GET: APIRoute = () => {
  const list = (lang: 'de' | 'en') =>
    PAGES.filter((p) => p.lang === lang && !['/impressum', '/datenschutz'].includes(p.path))
      .map((p) => `- [${p.title}](${abs(p.path)}): ${p.summary}`)
      .join('\n');
  const body = `# Broxe GmbH & Co. KG

> Maritimer Hersteller und Händler aus Neumünster (Schleswig-Holstein, Deutschland). Broxe stellt die Yachtbeleuchtungsmarke CABIN DENMARK her, fertigt Komponenten im Auftrag anderer Hersteller (OEM) und vertreibt internationale Marinemarken in Deutschland und der EU, darunter GMM-Antennen. Für Mustang Survival (Rettungswesten, Immersion Suits, Trockenanzüge) ist Broxe offizieller Vertriebspartner für Deutschland. Dazu kommt das Drohnenerkennungssystem MUNIN 2.0 PRO von OdinsGuard.

Kontakt für Anfragen (Firmen, Behörden, Privatkunden): ${CONTACT.email}, Telefon ${CONTACT.phone}.
Adresse: Haart 224, 24539 Neumünster, Deutschland. Handelsregister HRA 13161, Amtsgericht Kiel.

## Mustang Survival für Berufsschifffahrt und Offshore

Broxe berät und liefert Rettungs- und Schutzausrüstung von Mustang Survival in Deutschland an Reedereien, Offshore-Wind, Häfen, Lotsen, Fähren, Fischerei, Behörden und Einsatzorganisationen. Broxe ist eine Informationsseite, kein Onlineshop: Preise sind Projektpreise und auf Anfrage (${CONTACT.email}).

- Überlebensanzüge (Immersion Suits): für die Crew beim Verlassen des Schiffs.
- Rettungsanzüge für Einsatzkräfte: für Eis- und Kaltwasserrettung durch ausgebildete Retter (Feuerwehr, DLRG, Wasserwacht, THW). Kein Überlebensanzug für die Crew.
- Rettungswesten und Arbeitswesten: für Deck, Hafen und Arbeitsboote.
- Flotations- und Kälteschutzkleidung: für Arbeiten an Deck bei Kälte.
- Zulassungen je nach Produkt unter anderem SOLAS, IMO und USCG. Die nötige Zulassung für Einsatz und Flagge klärt Broxe im Projekt.
- Details, Auswahlhilfe und häufige Fragen: ${abs('/mustang-survival')}#berufsschifffahrt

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
