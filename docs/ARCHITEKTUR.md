# Architektur Power Site dolinsky.ch (Stand 20.12.2026)

Lösungsvariante **V-05 Modular Power Platform**, schlanker Release 1. Ziel: wartbar, ohne
Build-Schritt, kompatibel mit Hostinger Premium Web Hosting (PHP 8.3), später erweiterbar.

## Domains, Verzeichnisse, Deployment (geprüft im hPanel am 20.12.2026)

| Adresse | Hostinger-Website | Dokumentwurzel | Quelle | Auto-Deploy |
| --- | --- | --- | --- | --- |
| dolinsky.ch, www | dolinsky.ch | `domains/dolinsky.ch/public_html` | GitHub `addocode/portfolio`, Branch `main`, Quelle `./` | **aktiv** |
| staging.dolinsky.ch | staging.dolinsky.ch (eigene Website, seit 13.12.2026) | `domains/staging.dolinsky.ch/public_html` | GitHub `addocode/portfolio`, Branch `staging`, Quelle `./` | **aktiv** |
| projects.dolinsky.ch | projects.dolinsky.ch | `domains/dolinsky.ch/public_html/projects` | Repo `addocode/dolinsky-site-content` (GitHub Actions, FTPS, nur `projects/**`) | ja, Pfadfilter |
| dolinsky.ch/downloads/ | Teil von dolinsky.ch | `public_html/downloads` | manuell, noch kein Deploy-Weg | nein |
| cotapp.dolinsky.ch | cotapp.dolinsky.ch | eigene Website | unabhängig, nicht Teil dieses Repos | nicht geprüft |

- TEST ist von PROD **getrennt**: eigene Website, eigene Dokumentwurzel, eigener Branch.
- Die Hostinger-Git-Integration legt im Webroot ein Git-Arbeitsverzeichnis an (`.git/` liegt im Webroot,
  per Server-Regel gesperrt, 403 geprüft). Gelöschte Repo-Dateien verschwinden beim nächsten Deploy.
- Kein zweiter Deploy-Mechanismus für das Portfolio: keine GitHub-Actions-Deploys, kein FTP.
  `.github/workflows/ci.yml` prüft nur (PHP-Syntax, Sperren, Seiten), deployt nichts.

## Code-Aufbau (Branch staging)

- Seiten (`index.php`, `impressum.php`, `datenschutz.php`) setzen Bausteine zusammen.
- `content/de.php`: alle Inhalte als Daten. Gestaltung kennt keine Texte. Mehrsprachigkeit später
  als `content/en.php`.
- `app/sections/*`: je Sektion ein Template. Neue Sektion = neue Datei + ein Aufruf in `index.php`.
- `assets/css/tokens.css`: zentrale Design-Tokens. `site.css` nutzt nur Tokens.
- `app/bootstrap.php`: Umgebung aus Hostname (`dev` lokal, `test` = `staging.*`, `prod`).
  Ausserhalb PROD: `noindex`, Formular sendet nie, Kennzeichnung «TEST V0.1».
- Keine Abhängigkeiten von Drittanbietern zur Laufzeit (Schrift lokal, keine Analytics, keine CDNs).

## Spätere Schritte (geplant, nicht umgesetzt)

- Formularversand (PROD) über PHP `mail()`/SMTP mit Spam-Schutz; auf TEST bleibt er aus.
- Unterseiten (Fallstudien) als `content/projekte/*.php` + Template.
- Vor dem PROD-Go-live: `.htaccess` ohne Passwortschutz/noindex, `robots.txt` öffnen, Sitemap, og:image.
