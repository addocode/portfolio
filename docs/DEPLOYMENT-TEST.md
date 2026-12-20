# Deployment TEST (staging.dolinsky.ch)

## Ablauf

1. Arbeiten auf `feature/<thema>` (von `staging` abgezweigt).
2. Pull Request nach `staging`. CI prüft PHP-Syntax, gesperrte Pfade und das Rendern.
3. Merge nach `staging` → Hostinger deployt automatisch (Hostinger-Git, «Automatische Bereitstellung»).
4. Kontrolle: hPanel → Websites → staging.dolinsky.ch → Erweitert → GIT → «Alle Bereitstellungen»
   (Protokoll mit Zeit, Commit, Status). Danach Browser-Prüfung (siehe unten).

`main` wird dabei nie berührt. Ein Push auf `main` würde sofort PROD neu deployen.

## Schutzmassnahmen

| Massnahme | Umsetzung |
| --- | --- |
| Passwortschutz | Basic Auth, Benutzer/Passwort von Adam im hPanel gesetzt. Die Regel steht in `.htaccess` (Abschnitt 5), weil jeder Deploy die `.htaccess` aus dem Repo übernimmt. `.htpasswd` liegt nur auf dem Server und ist in `.gitignore`. |
| Keine Indexierung | `robots.txt` (Disallow), Header `X-Robots-Tag: noindex`, `<meta name="robots">` |
| HTTPS | Hostinger-Zertifikat (Let's Encrypt) + Weiterleitung in `.htaccess` |
| Interne Dateien | `app/`, `content/`, `docs/`, `tests/`, `.git`, `*.md` per `.htaccess` gesperrt |
| Formular | Sendet auf TEST nie (Server und Browser) |
| Analytics | keine |

**Wichtig:** Ändert jemand den Passwortschutz im hPanel, muss der Block in `.htaccess` mit
nachgezogen werden, sonst ist der Schutz nach dem nächsten Deploy weg. Nach jedem Deploy prüfen,
dass `https://staging.dolinsky.ch/` ohne Anmeldung **401** liefert.

## Prüfliste nach jedem Deploy

- [ ] hPanel GIT: letzte Bereitstellung «Abgeschlossen», richtiger Branch `staging`, richtiger Commit
- [ ] Ohne Login: 401. Mit Login: Seite lädt, Badge «TEST V0.1» sichtbar
- [ ] https://dolinsky.ch unverändert (PROD-Deploy-Zeit im hPanel unverändert)
- [ ] Smoke-Test: `BASE=https://staging.dolinsky.ch AUTH_USER=… AUTH_PASS=… node tests/smoke.cjs`
      (Zugangsdaten nur lokal als Umgebungsvariablen, nie speichern)

## Rollback

| Fall | Vorgehen |
| --- | --- |
| Fehlerhafter Stand auf TEST | `git revert <commit>` auf `staging` (per PR) → Auto-Deploy stellt den Vorstand her |
| Schnell zurück auf einen alten Stand | hPanel → GIT → «Alle Bereitstellungen» → früheren Stand erneut bereitstellen |
| Auto-Deploy macht Probleme | hPanel → GIT → «Automatische Bereitstellung» → deaktivieren; danach manuell «Erneut bereitstellen» |
| Passwortschutz fehlt | hPanel → Erweitert → Passwortgeschützte Verzeichnisse neu setzen, `.htaccess`-Block im Repo vergleichen |
| Server-Dateien beschädigt | hPanel → Dateien → Backups (wöchentlich) |
| Altes TEST-Design zurück | Branch `staging` auf Commit `6b1ea71` zurücksetzen (nur per PR/Revert) |

PROD bleibt in jedem Fall unberührt; PROD-Rollback: `main` = `6b1ea71`, Hostinger-Backups.
