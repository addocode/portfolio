# Status PS-TECH-002 / PS-PROT-001 · 20.12.2026

Kennzeichnung: **B** besprochen · **G** geplant · **I** implementiert · **T** getestet · **F** fachlich freigegeben

| Punkt | B | G | I | T | F | Nachweis |
| --- | --- | --- | --- | --- | --- | --- |
| TEST staging.dolinsky.ch, eigene Dokumentwurzel | ✓ | ✓ | ✓ | ✓ | – | hPanel: eigene Website, `domains/staging.dolinsky.ch/public_html` |
| HTTPS + Weiterleitung HTTP → HTTPS | ✓ | ✓ | ✓ | ✓ | – | `http://staging…/impressum` → `https://…/impressum` |
| Hostinger-Git Branch `staging`, Auto-Deploy | ✓ | ✓ | ✓ | ✓ | – | Deploys 10:03 (`ba9931d2`, PR #12) und 10:08 (`ba39555c`, PR #13), je automatisch |
| Test-Commit sichtbar | ✓ | ✓ | ✓ | ✓ | – | Badge «Deploy-Test 2 · 20.12.2026» nach Deploy im Browser sichtbar |
| Passwortschutz | ✓ | ✓ | ✓ | ✓ | – | ohne Login 401, nach beiden Deploys weiterhin aktiv |
| noindex | ✓ | ✓ | ✓ | ✓ | – | Header `X-Robots-Tag: noindex, nofollow, noarchive`, robots.txt, Meta |
| Interne Dateien gesperrt | ✓ | ✓ | ✓ | ✓ | – | app/content/docs/tests/.git/.htpasswd/.htaccess/.github/*.md → 403 |
| Keine Analytics, keine Formular-Übermittlung, keine Drittanbieter | ✓ | ✓ | ✓ | ✓ | – | 0 externe Requests, Formular zeigt Testhinweis |
| Kein doppelter Deploy-Mechanismus | ✓ | ✓ | ✓ | ✓ | – | nur Hostinger-Git; CI prüft nur |
| PROD unverändert | ✓ | – | – | ✓ | – | hPanel PROD letzte Bereitstellung 13.12. 19:52; dolinsky.ch, /downloads/ (403), projects/, p1-prototype unverändert |
| Prototyp V0.1 Startseite | ✓ | ✓ | ✓ | ✓ | **offen** | 0 JS-Fehler, 0 fehlende Assets/Links; 1920/1440/1024/768/390 px |
| PROD-Korrekturen P-01…P-07 | ✓ | ✓ | – | – | – | privat im Issue addocode/dolinsky-site-content#1 (nicht in diesem öffentlichen Repo), Freigabe Adam nötig |
| Branch-Schutz `main` | ✓ | ✓ | – | – | – | Empfehlung |

## Offene Punkte aus PS-TECH-001 (dolinsky-site-content#1)

| Punkt | Stand |
| --- | --- |
| Lokaler Export files.zip / Inventar | offen, braucht Adams PC (PowerShell-Zeile). Blockiert TEST nicht. |
| FTPS-Konto projects | erledigt 16.12. (`hostinger-projects`, Auto-Deploy `projects/**`) |
| FTPS-Konto + Environment downloads | offen |
| GitHub-Environments | projects vorhanden; Portfolio braucht keine (Hostinger-Git ohne Secrets) |
| Zielmarker, Backup, Vorschau | im Content-Workflow umgesetzt (PR #2/#3) |
| Schutz unabhängiger Verzeichnisse | `projects/`, `downloads/` sind nicht im Portfolio-Repo; Git-Deploy entfernt nur eigene Dateien. Empfehlung in PROD-BEFUNDE P-07 |
