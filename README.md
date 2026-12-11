# Sicherung broxe.de (alte Webseite)

Gesichert am **08.12.2026** als Grundlage für den Neubau.
Quelle: https://broxe.de (Nuxt-Seite, Inhalte aus dem Prismic-Repository `broxe-marine`).

Die interne Planung (offene Punkte, Textvorschläge, Livegang, Entwürfe der Rechtstexte) liegt im privaten Repo `broxede/broxe-website-intern`.

## Inhalt

- `content/` – Inhalt (`<main>`) jeder Seite als Markdown mit YAML-Frontmatter (url, title, description).
  11 Seiten: `index`, `impressum`, `datenschutz`, `produktion`, `handel-distribution`, `uber-uns`,
  `mustang-survival`, `munin-2-0-pro`, `soop`, `en-index`, `en-munin-2-0-pro`.
  Dazu `_layout.md` / `_layout-en.md`: Kopfbereich, Navigation, mobiles Menü und Footer der Startseite (DE/EN).
  Bilder und Videos verweisen auf die lokalen Dateien in `assets/`, die Original-URL steht im Bildtitel ("Quelle: …").
  Das endlose Logo-Laufband ist auf je ein Logo pro Marke reduziert.
- `assets/` – alle Bilder, Logos, SVGs, Videos und Favicons in Originalauflösung (Prismic-URLs ohne `?auto=…`/`?width=…`),
  Unterordner `bilder/`, `logos/`, `videos/`, `icons/`. Dateinamen sprechend, ohne Prismic-ID.
- `assets/inventar.csv` – Liste aller Dateien (Semikolon-getrennt, UTF-8): Datei, Quell-URL, verwendet auf, Alt-Text, Größe, Status, Hinweis.
- `redirects/alte-urls.txt` – alle alten URLs als Grundlage für Weiterleitungen.

## Hinweise zur alten Seite

- **EN-Fallback-Seiten:** `/en/datenschutz`, `/en/handel-distribution`, `/en/impressum`, `/en/produktion`, `/en/uber-uns`
  stehen in der EN-Sitemap, `/en/mustang-survival` und `/en/soop` sind aufrufbar. Alle liefern aber nur die deutsche
  Startseite (identischer Quelltext). Sie sind deshalb nicht als eigene Seiten gesichert, nur in `redirects/alte-urls.txt` vermerkt.
  Echte EN-Inhalte gibt es nur für `/en` und `/en/munin-2-0-pro`. `/en` selbst fehlt in der EN-Sitemap.
- **EN-Layout:** Navigation und Footer auf `/en` sind deutsch und verlinken auf die deutschen Seiten.
- **Fehlende Links:** Menüpunkt „Services“ sowie LinkedIn und Instagram im Footer haben keinen Link (in den Markdown-Dateien als „(ohne Link)“ markiert).
  Das Untermenü „Produkte“ ist leer.
- **Alte Adresse im Footer:** Footer zeigt noch „Domstraße 11, 20095 Hamburg“, das Impressum „Haart 224, 24539 Neumünster“.
- **Telefon-Link im Footer** enthält Leerzeichen und Klammern (`tel:+49 (0) 40 558225661`).
- **Kleinere Fehler:** Auf `/handel-distribution` und `/mustang-survival` steht im Quelltext `url(undefined)` (fehlendes Hintergrundbild).
  Auf `/soop` gibt es einen leeren Medienblock (Bild ohne Quelle).
- **Videos:** Die beiden Munin-Videos auf `/munin-2-0-pro` sind unter zwei URLs dieselbe Datei; gespeichert ist sie einmal als `videos/munin-2-0-pro.mp4`.
  Das Startseiten-Video (`cabin-short-video.mp4`), das im Browser nicht lud, ließ sich per Download laden.
- Schriften (Google Fonts) und Programmcode der alten Seite sind nicht gesichert.
