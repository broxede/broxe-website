# Weiterleitungen alt → neu (Stand 10.12.2026)

Die neue Seite behält alle Pfade der alten broxe.de bei. Für diese Adressen ist **keine** Weiterleitung nötig:

| Alte URL | Neue URL |
|---|---|
| https://broxe.de/ | https://broxe.de/ |
| https://broxe.de/produktion | https://broxe.de/produktion/ |
| https://broxe.de/handel-distribution | https://broxe.de/handel-distribution/ |
| https://broxe.de/uber-uns | https://broxe.de/uber-uns/ |
| https://broxe.de/mustang-survival | https://broxe.de/mustang-survival/ |
| https://broxe.de/munin-2-0-pro | https://broxe.de/munin-2-0-pro/ |
| https://broxe.de/soop | https://broxe.de/soop/ |
| https://broxe.de/impressum | https://broxe.de/impressum/ |
| https://broxe.de/datenschutz | https://broxe.de/datenschutz/ |
| https://broxe.de/en | https://broxe.de/en/ |
| https://broxe.de/en/munin-2-0-pro | https://broxe.de/en/munin-2-0-pro/ |
| https://broxe.de/en/mustang-survival | https://broxe.de/en/mustang-survival/ (jetzt echte englische Seite) |

Den Schrägstrich am Ende ergänzt GitHub Pages selbst mit einer 301-Weiterleitung. Anker wie `/#partners` bleiben gleich.

## Sonderfälle (eingerichtet in `site/astro.config.mjs`, Abschnitt `redirects`)

Diese englischen Adressen zeigten auf der alten Seite nur die deutsche Startseite. Es gibt keine englische Fassung:

| Alte URL | Neue URL |
|---|---|
| /en/produktion | /en/ |
| /en/handel-distribution | /en/ |
| /en/uber-uns | /en/ |
| /en/soop | /en/ |
| /en/impressum | /impressum/ |
| /en/datenschutz | /datenschutz/ |

## Technik

GitHub Pages kann keine echten 301-Weiterleitungen am Server. Astro erzeugt für jeden Sonderfall eine kleine HTML-Seite
mit Sofort-Weiterleitung (`meta refresh`, 0 Sekunden), `noindex` und canonical auf das Ziel. Google wertet das
wie eine dauerhafte Weiterleitung. Entfernte Marken (Ecoworks, Tikal, MSM) hatten keine eigenen Seiten,
dafür ist nichts nötig.
