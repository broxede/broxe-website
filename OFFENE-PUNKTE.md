# Offene Punkte für den Neubau broxe.de

Stand: 09.12.2026, erste Astro-Version (Vorschau unter https://broxede.github.io/broxe-website/, noindex).

## Bereits in der Vorschau korrigiert

- Footer-Adresse: „Broxe GmbH & Co. KG, Haart 224, 24539 Neumünster“ statt „Domstraße 11, 20095 Hamburg“.
- Nur noch eine Kontaktadresse: Alle Links und Texte mit broxe@broxe.de zeigen jetzt auf info@broxe.de
  (Startseite DE/EN „Geschäfts- und Privatkundenanfragen“, Mustang Survival, MUNIN 2.0 PRO DE/EN, Soop).
- Telefon-Link sauber: `tel:+4940558225661` (angezeigt weiter als „+49 (0) 40 558225661“).
- `url(undefined)` auf /handel-distribution und /mustang-survival sowie der leere Medienblock auf /soop sind entfallen.

## Weggelassene Links ohne Ziel (bitte entscheiden)

- Menüpunkt **„Services“** (hatte keinen Link, nur Untermenü Produktion / Handel & Distribution).
  In der Vorschau stehen Produktion und Handel & Distribution direkt in der Navigation.
- Untermenü **„Produkte“** war leer. In der Vorschau springt „Produkte“ zum Abschnitt „Unsere Markenwelten“ (/#products).
- **LinkedIn** im Footer: kein Link vorhanden. Richtige URL?
- **Instagram** im Footer: kein Link vorhanden. Richtige URL?

## Englische Seite

- Echte EN-Inhalte gibt es nur für `/en` und `/en/munin-2-0-pro`.
  `/en/datenschutz`, `/en/handel-distribution`, `/en/impressum`, `/en/produktion`, `/en/uber-uns`,
  `/en/mustang-survival`, `/en/soop` lieferten auf der alten Seite nur die deutsche Startseite.
  Entscheiden: übersetzen oder per Weiterleitung auf die DE-Seite bzw. `/en` schicken.
- Navigation auf den EN-Seiten ist in der Vorschau englisch beschriftet (Products, Production, Trade & Distribution,
  About us, Partners, Contact) und verlinkt auf die deutschen Unterseiten. Auf der alten Seite war sie deutsch.
- EN-Startseite: Bei „Production“ und „Trade & Distribution“ fehlen (wie im Original) die „More info“-Links,
  Mustang Survival und Soop haben keinen Link, „Why Broxe?“ hat kein „Learn more“.
- Tippfehler im Original: „More Infomations“ (OdinsGuard-Karte auf /en).

## Texte (1:1 übernommen, Aufräumen mit Lorenz)

- Startseite DE, Mustang Survival: „Das Unternehmen hat Produkt für …“ (Produkte?) und fehlendes Leerzeichen
  „Militär,entwickelt“.
- Mustang Survival: Startseite sagt „seit über 55 Jahren“, Mustang-Seite „seit fast 60 Jahren“ bzw. „seit sechs Jahrzehnten“.
  Fertigung: „Nordamerika“ vs. „Kanada, den USA und UK“.
- Über uns: „Broxe GmbH & Co.“ (ohne KG) im letzten Satz; Überschrift „Über Uns“ mit großem U.
- Soop: TWL-KIT-Block auf der deutschen Seite ist englisch („Request now“ …).
- MUNIN: Hero-Überschrift und Einleitung beginnen beide mit „Führend in passiver Drohnenerkennung …“.
- Kataloge „2025/26“ (Mustang, MUNIN) – noch aktuell?

## Datenschutz / Rechtliches

- Datenschutzerklärung ist 1:1 übernommen und beschreibt noch die alte Technik (Amazon CloudFront, Google Tag Manager,
  Google Analytics, Facebook Pixel, Mailchimp, YouTube, Vimeo, Google Fonts, Maps, reCAPTCHA, Instagram).
  Die neue Seite nutzt nichts davon. Muss vor dem Livegang an das tatsächliche Hosting angepasst werden.
- Impressum: „Angaben gemäß § 5 TMG“ – seit 2024 gilt § 5 DDG. Die EU-OS-Plattform (ec.europa.eu/consumers/odr) wurde
  2025 eingestellt; Hinweis prüfen.

## Technik / vor dem Livegang

- Vorschau ist gesperrt für Suchmaschinen (`noindex, nofollow` in jeder Seite, `robots.txt` mit `Disallow: /`).
  Die Sperre hängt an der Adresse: Sie hebt sich von selbst auf, sobald SITE/BASE in `site/astro.config.mjs`
  auf https://broxe.de umgestellt sind (siehe `LIVEGANG.md`).
- Weiterleitungen (301) aus `redirects/alte-urls.txt` einrichten, sobald Domain und Hosting feststehen.
- Videos: Die Seite liefert verkleinerte Web-Fassungen aus `site/public/videos` aus (zusammen rund 26 MB statt 54 MB,
  Hintergrundvideos ohne Tonspur), erzeugt mit `site/scripts/compress-videos.sh`. Die Originale in `assets/videos`
  bleiben unverändert. Hintergrundvideos haben einen Pause-Knopf. Posterbilder sind vorhanden.
- MUNIN-Video: Das Original ist ein Hochformat mit 470 px Breite. Im breiten Hero wirkt es unscharf.
  Besseres Material bei OdinsGuard anfragen oder im Hero ein Standbild zeigen.
- Schriften: Die Vorschau nutzt Systemschriften. Hausschrift von Broxe klären.
- Kein Kontaktformular, alle Anfragen laufen über mailto:info@broxe.de.
- Bilder haben noch keine Alt-Texte (im Original ebenfalls leer, siehe `assets/inventar.csv`).

- Seiten ohne eigene Beschreibung (Produktion, Handel, Über uns, Mustang, Soop, Impressum, Datenschutz) haben kein meta description, weil das Original keine hatte. Texte dafür mit Lorenz festlegen.
- Posterbilder für die Videos liegen in site/public/posters (Standbild per macOS QuickLook erzeugt).

## Entfernte Marken (Entscheidung Lorenz, 09.12.2026)

- Ecoworks Marine, Tikal Marine Systems und MSM PowerSailWinch sind von der Vorschau entfernt: Karten auf der Startseite DE/EN,
  Logos in der Partnerleiste und bei „Marken, die uns vertrauen“ (Handel), die Produktgruppe „Nachhaltige Reinigungsmittel“ (Handel)
  und das Ecoworks-Produktfoto auf /produktion.
- Alte URLs: Keine der drei Marken hatte eine eigene Seite auf broxe.de, es gab nur externe Links (tikal-online.de, powersailwinch.com,
  b-trident.com). In `redirects/alte-urls.txt` ist deshalb nichts weiterzuleiten.
- Die Dateien bleiben in der Sicherung (`assets/`, `content/`) unverändert erhalten.
- GMM: „Jetzt anfragen“ / „Request now“ führt auf DE und EN an info@broxe.de (der Link zu gmm-yacht.de ist entfernt).
- Zu prüfen: `assets/bilder/produktion-entwicklung-design.webp` (Original-Dateiname „eco_ph_max_ranchi“) wird auf /produktion und /uber-uns gezeigt.
  Falls das ein Ecoworks-Foto ist, bitte Bescheid geben, dann tausche ich es aus.

## Livegang (vorbereitet am 10.12.2026)

- Schritte, DNS-Befund und Rückweg: `LIVEGANG.md`.
- Rechtstexte als Entwurf: `ENTWURF-impressum.md`, `ENTWURF-datenschutz.md` (nicht eingebaut, [OFFEN]-Punkte klären).
- Weiterleitungen alt → neu: `redirects/weiterleitungen.md`; Sonderfälle in `site/astro.config.mjs` eingerichtet.
