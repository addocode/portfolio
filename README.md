# Power Site dolinsky.ch

Repository der persönlichen Website von Adam Dolinsky.

| Branch | Umgebung | Adresse | Deployment |
| --- | --- | --- | --- |
| `main` | PROD | https://dolinsky.ch | Hostinger-Git, automatisch bei Push. **Bisherige Website. Nicht ändern ohne Freigabe.** |
| `staging` | TEST | https://staging.dolinsky.ch (Passwort) | Hostinger-Git, automatisch bei Push |
| `feature/*` | DEV | lokal | keins |

Der Branch `staging` enthält den neuen Prototyp **PS-PROT-001 Design Proof of Concept V0.1**
im Stil «Swiss Editorial Light». `main` enthält weiterhin die bisherige Website.

## Aufbau (staging)

```text
index.php, impressum.php, datenschutz.php   Seiten (setzen nur Bausteine zusammen)
app/bootstrap.php                           Umgebung (dev/test/prod), Helfer, Header
app/partials/                               Kopf, Header, Footer
app/sections/                               Sektionen der Startseite
content/de.php                              ALLE Texte und Projekte (getrennt von Gestaltung)
assets/css/tokens.css                       Design-Tokens (Farben, Schrift, Raster)
assets/css/site.css                         Gestaltung
assets/js/site.js                           Interaktionen ohne Bibliothek
assets/fonts/                               Inter Tight (OFL), lokal gehostet
assets/media/hero/                          Schweiz-Flug-Film (Higgsfield), Poster
assets/img/                                 Logo, Projektbilder (WebP + JPG)
docs/                                       Architektur, Deployment, Rollback, Design, Befunde
tests/                                      Router für lokalen Server, Smoke-Test (Playwright)
.htaccess                                   HTTPS, Sperren, noindex, Passwortschutz TEST
```

`app/`, `content/`, `docs/`, `tests/`, versteckte Dateien und `*.md` werden per `.htaccess` gesperrt.

## Lokal starten

```bash
php -S localhost:8000 tests/router.php
# Smoke-Test inkl. Screenshots 1920/1440/1024/768/390 px:
node tests/smoke.cjs            # braucht Playwright
```

## Arbeitsregeln

- Auf `feature/*` arbeiten, per Pull Request nach `staging`. Nie direkt auf `main`.
- Texte nur in `content/de.php` ändern. Unbekanntes als Platzhalter markieren, nichts erfinden.
- Keine Passwörter, Tokens, `.htpasswd`, Bewerbungsunterlagen oder Inhalte aus
  `projects/hidden`, `projects/qantas`, `downloads/` ins Repository.
- Details: `docs/DEPLOYMENT-TEST.md`, `docs/ARCHITEKTUR.md`, `docs/STATUS.md`.
