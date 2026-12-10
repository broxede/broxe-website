# Livegang auf https://broxe.de

Stand 10.12.2026. Vorbereitet, **nichts davon ist umgestellt.** Die Vorschau bleibt gesperrt, bis Lorenz den Livegang freigibt.

## DNS-Befund (geprüft mit dig/whois am 10.12.2026)

- Domain broxe.de: bei DENIC aktiv. Nameserver: ns1027.ui-dns.de, ns1030.ui-dns.org, ns1117.ui-dns.com, ns1119.ui-dns.biz
  → **DNS liegt bei IONOS.** Dort werden die Einträge geändert (Login IONOS: wer hat Zugang? [OFFEN]).
- Webseite heute: `broxe.de` A → 91.99.180.38, `www.broxe.de` A → 91.99.180.38 (leitet auf https://broxe.de/ weiter).
  Kein AAAA-Eintrag.
- **E-Mail (Microsoft 365), darf nicht verändert werden:**
  - MX: `0 broxe-de.mail.protection.outlook.com.`
  - TXT (SPF): `v=spf1 include:_spf-eu.ionos.com include:spf.protection.outlook.com include:146042614.spf05.hubspotemail.net ~all`
  - TXT: `MS=ms74137887` (Microsoft-Domainnachweis)
  - TXT: `google-site-verification=y7LqKorG6jRipKwf0WWpVdYXSWlEE2TmPTAIEzxjr0w` (Google Search Console ist für die Domain schon bestätigt)
  - CNAME `autodiscover` → `autodiscover.outlook.com.`
  - `_dmarc` TXT: `v=DMARC1; p=none;`
  - Vor der Umstellung in IONOS einen Screenshot bzw. Export aller Einträge machen.

## Schritte

1. **Rechtstexte fertig:** ENTWURF-impressum.md und ENTWURF-datenschutz.md prüfen lassen, [OFFEN]-Punkte füllen,
   dann in `content/impressum.md` und `content/datenschutz.md` übernehmen.
2. **Zentrale Adresse umstellen** in `site/astro.config.mjs`:
   `const SITE = 'https://broxe.de';` und `const BASE = '';`
   Damit stimmen canonical, Sitemap, hreflang, Open Graph, llms.txt und Weiterleitungen automatisch.
3. **CNAME-Datei anlegen:** `site/public/CNAME` mit dem Inhalt `broxe.de`.
4. **Sperre:** hebt sich mit Schritt 2 von selbst auf. Sobald SITE auf `https://broxe.de` steht, entfällt noindex
   und robots.txt schaltet auf „Allow“ mit Sitemap-Hinweis (Logik: `INDEXABLE` in `site/src/lib/site.ts`).
   Nach dem Build kurz prüfen: In `site/dist/index.html` steht kein `noindex` mehr.
5. **Build, Commit, Push** → GitHub Actions veröffentlicht.
6. **GitHub:** Repo broxede/broxe-website → Settings → Pages → Custom domain `broxe.de` eintragen.
   Für mehr Sicherheit vorher unter Organisation broxede → Settings → Pages die Domain verifizieren (TXT-Eintrag `_github-pages-challenge-broxede`).
7. **DNS bei IONOS** (nur die Web-Einträge ändern, Mail-Einträge oben NICHT anfassen):
   - `broxe.de` A: 91.99.180.38 **ersetzen durch** die vier GitHub-Adressen
     185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - `broxe.de` AAAA (optional, neu): 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153
   - `www` : A-Eintrag löschen, stattdessen CNAME `www` → `broxede.github.io.`
8. **HTTPS:** Nach der DNS-Umstellung (bis zu einige Stunden) in GitHub Pages „Enforce HTTPS“ aktivieren.
   GitHub stellt das Zertifikat automatisch aus.
9. **Prüfen:** https://broxe.de, https://www.broxe.de, alte URLs aus `redirects/weiterleitungen.md`,
   E-Mail senden und empfangen.
10. **Google Search Console:** Property broxe.de (schon bestätigt) → Sitemap `https://broxe.de/sitemap.xml` einreichen.
11. **Alter Server 91.99.180.38:** erst abschalten, wenn alles läuft. Vorher klären, ob dort noch etwas anderes liegt [OFFEN].

## Rückweg

Falls etwas schiefgeht: In IONOS den A-Eintrag wieder auf 91.99.180.38 und `www` wieder auf A 91.99.180.38 setzen.
Die alte Seite ist dann nach Ablauf der DNS-Zwischenspeicherung wieder erreichbar.
