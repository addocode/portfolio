# PROD-Befunde dolinsky.ch (nur geprüft, NICHT geändert) · 20.12.2026

Geprüft per Browser-Abruf ohne Anmeldung und im hPanel (lesend).

| Nr. | Befund | Risiko | Vorschlag (braucht Freigabe Adam) |
| --- | --- | --- | --- |
| P-01 | `https://dolinsky.ch/public_html/invest/…` liefert **200**: Die P1-Knowledge-Base ist über einen Umweg weiter öffentlich, obwohl `public_html/invest` am 14.12. bewusst gelöscht wurde. Ursache: Ordner `public_html/invest/` liegt im Repo `addocode/portfolio` (main). | hoch (Entscheid unterlaufen) | Ordner in `main` löschen (Commit auf `main` deployt PROD sofort) oder per `.htaccess` sperren |
| P-02 | `https://dolinsky.ch/data/Flugdatenbank.md` und `data/airports.json` liefern **200** (persönliche Reisedaten im Klartext) | mittel (Regel: keine Reisedaten auf der Website) | Daten ausserhalb des Webroots oder per `.htaccess` sperren |
| P-03 | `README.md` öffentlich (200) | gering | `*.md` sperren |
| P-04 | `tests/`, `lib/` im Webroot (werden per Weiterleitung umgeleitet, Inhalt nicht direkt sichtbar) | gering | Ordner sperren |
| P-05 | `.git/` liegt im Webroot (Hostinger-Git-Arbeitsverzeichnis), Abruf **403** | gering, korrekt gesperrt | so lassen, Sperre regelmässig prüfen |
| P-06 | Auto-Deploy `main` → PROD ist **aktiv**. Jeder Push/Merge auf `main` geht sofort live. | hoch bei Fehlbedienung | Branch-Schutz für `main` in GitHub (PR + Freigabe Adam) einrichten |
| P-07 | Repo-Deploy `main` → `public_html` überschreibt die Hostinger-`.htaccess` im Webroot. `projects/`, `downloads/` sind nicht im Repo und bleiben unberührt (Git entfernt nur eigene Dateien). Der Vorfall «downloads entfernt» passierte beim ersten Verbinden. | mittel | Vor jeder Neuverbindung Backup; nie «Verzeichnis leeren» wählen; `projects/` und `downloads/` in `.gitignore` von `main` aufnehmen |

Empfehlung: P-01, P-02, P-03 in **einem** kleinen, geprüften PR auf `main` beheben (nur
`.htaccess`-Sperren + Löschen `public_html/invest/`), nach ausdrücklicher Freigabe durch Adam.
