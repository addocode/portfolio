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
assets/media/hero/                          Startfilm «Eine Linie» (720p und 1080p), frühere Filme (nur noch in /ideen), Poster
assets/img/                                 Logo, Projektbilder (WebP + JPG)
assets/img/alpen/                           Oeschinensee in vier Ebenen (eigenes Foto von Adam, ohne Metadaten)
ideen/<Nr>/                                 Designvarianten (Idee 1, 2, …), Übersicht unter /ideen/
docs/                                       Architektur, Deployment, Rollback, Design, Befunde
tests/                                      Router für lokalen Server, Smoke-Test (Playwright)
.htaccess                                   HTTPS, Sperren, noindex, Passwortschutz TEST
```

`app/`, `content/`, `docs/`, `tests/`, versteckte Dateien und `*.md` werden per `.htaccess` gesperrt.

## Ideen (Designvarianten)

Die Startseite `/` ist die **Hauptvariante**. Varianten liegen fortlaufend nummeriert unter
`/ideen/<Nr>/` (eigener Ordner mit `index.php`, `style.css`, `img/`), damit wir sie vergleichen
und die besten Elemente in die Hauptvariante übernehmen können.

- Neue Variante: Ordner `ideen/<nächste Nr>/` anlegen und in `ideen/index.php` eintragen.
- Varianten nutzen `app/bootstrap.php` (noindex, Umgebung) und dieselben Regeln: nichts erfinden,
  KI-Bilder kennzeichnen, keine privaten Inhalte.
- Idee 1 · Cinematic Dark = dunkler Erstvorschlag (Stilvorschau A, 9.12.2026).
- Idee 2 · Schweiz-Flug und epische Ideen = Scroll-Prototyp vom 15.12.2026 (statisches HTML, Schrift lokal).
- Idee 3 · Hauptvariante Stand 20.12.2026 (statischer Schnappschuss mit eigenem CSS/JS, gesichert vor V0.2).
- Idee 4 · Bento Showcase = Stilvorschau C (9.12.2026), unbelegte Angaben ersetzt bzw. Platzhalter.
- Idee 5 · Hauptvariante V0.2 «Ultimative Version» (statischer Schnappschuss, gesichert vor V0.3).

Hauptvariante V0.2 «Ultimative Version» (22.12.2026): Swiss-Editorial-Look der Startseite plus Orchestrierung live,
Kompetenz-Relief, CoT-Scrollytelling und Explosionsansicht, Werdegang als Bahnlinie-Diorama, Weiche, Zusammenarbeit und «Kurz gefragt».

V0.3 (22.12.2026): Edge-Leistung (Hero per Transform statt clip-path, H.264 zuerst, keine Unschärfe-Effekte),
Einrasten pro Hauptpunkt (CSS scroll-snap, ab 1024 px), Relief mit Kameraflug und Belegfenster, neuer Zug,
Unterseiten /projekte/, /projekte/<slug>/ (cot-app, eiermeier, fors) und /lebenslauf.
Folienmodus (ab 1024 × 600 px): Hauptbereiche der Startseite sind bildschirmfüllende Folien (`data-slide`, scroll-snap mandatory),
Inhalt wird per `--fit` eingepasst, frei scrollen, sanftes Einrasten nahe an Anhaltspunkten, Abläufe (data-pin) folgen dem Scrollweg. Kleinere Bildschirme scrollen frei.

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
