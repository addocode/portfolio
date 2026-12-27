<?php
/**
 * Inhalte der Startseite (Deutsch).
 *
 * Regeln (Wissensbasis «Projekt – dolinsky.ch Relaunch»):
 * - Nichts erfinden. Unbekanntes ist mit 'placeholder' => true markiert und
 *   wird auf der Seite sichtbar als Platzhalter gekennzeichnet.
 * - Keine internen BSM-Inhalte, keine Kundendaten ohne Freigabe.
 * - KI-Anteil transparent machen.
 */

return [
    'meta' => [
        'title'       => 'Adam Dolinsky · Gestaltung, Technologie und Business',
        'description' => 'Adam Dolinsky, Bern: Mediamatiker EFZ, AI Business Specialist in Weiterbildung. Digital Business, Prozessoptimierung, Web und Gestaltung.',
    ],

    'nav' => [
        ['id' => 'profil',      'label' => 'Profil'],
        ['id' => 'kompetenzen', 'label' => 'Kompetenzen'],
        ['id' => 'projekte',    'label' => 'Projekte'],
        ['id' => 'ueber-mich',  'label' => 'Werdegang'],
        ['id' => 'kontakt',     'label' => 'Kontakt'],
    ],

    'hero' => [
        'first'    => 'Adam',
        'last'     => 'Dolinsky',
        'role'     => 'AI Digital Business Changer',
        'role_note'=> 'Arbeitstitel',
        'lead'     => 'Gestaltung, Technologie und Business, orchestriert mit KI. Aus Bern.',
        'film'     => [
            'label'   => 'Schweiz-Flug',
            'caption' => 'KI-generierter Film (Higgsfield), Entwurf',
        ],
        'paths' => [
            ['kicker' => 'Für Kunden',    'label' => 'Projekt anfragen',     'href' => '#kontakt',    'mode' => 'projekt'],
            ['kicker' => 'Für Recruiter', 'label' => 'Profil und Werdegang', 'href' => '#ueber-mich', 'mode' => 'stelle'],
        ],
    ],

    'profil' => [
        'statement' => 'Ich verbinde Gestaltung, Technologie und Business. Und ich setze KI dort ein, wo sie Prozesse wirklich besser macht.',
        'facts' => [
            ['k' => 'Ausbildung',     'v' => 'Mediamatiker EFZ mit Berufsmaturität'],
            ['k' => 'Weiterbildung',  'v' => 'AI Business Specialist', 'status' => 'laufend'],
            ['k' => 'Schwerpunkt',    'v' => 'Digital Business und Prozessoptimierung'],
        ],
        'orchestra' => [
            'title' => 'Orchestrierung statt Einzelwerkzeug',
            'text'  => 'Sprachmodelle bringen breites Basiswissen mit. Die Richtung geben meine Fähigkeiten: Ich führe, mehrere KI-Systeme arbeiten mit klaren Rollen zu. Entscheide bleiben bei mir.',
            'center'=> 'Adam',
            'nodes' => [
                ['label' => 'Claude',        'role' => 'Umsetzung, Code'],
                ['label' => 'ChatGPT / Codex','role' => 'Systems Engineering, Prüfung'],
                ['label' => 'Gemini',        'role' => 'Zweitmeinung'],
                ['label' => 'Higgsfield',    'role' => 'Bild und Film'],
                ['label' => 'GitHub',        'role' => 'Versionen, Deployment'],
                ['label' => 'Power Automate','role' => 'Prozesse'],
            ],
            // Fähigkeiten wie im Bereich Kompetenzen. Die ersten drei nodes sind KI-Modelle, der Rest Werkzeuge.
            'skills' => ['Digital Business', 'KI-Orchestrierung', 'Web & Produkte', 'Design & Print', 'Live & Video', 'Records Management'],
            // Beispielablauf für diese Website, schematisch. 'n' = Index in nodes, -1 = Zentrum, 's' = Index in skills.
            'run_note' => 'Beispielablauf einer Änderung an dieser Website, schematisch',
            'run' => [
                ['s' => [0], 'n' => -1, 'who' => 'Adam',            'do' => 'Auftrag mit Ziel, Rahmen und Grenzen'],
                ['s' => [0, 1], 'n' => 1,  'who' => 'ChatGPT / Codex', 'do' => 'Anforderungen schärfen und prüfen'],
                ['s' => [2], 'n' => 0,  'who' => 'Claude',          'do' => 'Code und Texte umsetzen'],
                ['s' => [3, 4], 'n' => 3,  'who' => 'Higgsfield',      'do' => 'Bild und Film erzeugen'],
                ['s' => [1], 'n' => 2,  'who' => 'Gemini',          'do' => 'Zweitmeinung einholen'],
                ['s' => [2, 5], 'n' => 4,  'who' => 'GitHub',          'do' => 'Version sichern, auf TEST ausliefern'],
                ['s' => [0, 1, 2, 3, 4, 5], 'n' => -1, 'who' => 'Adam',            'do' => 'Prüfen und freigeben'],
            ],
        ],
    ],

    'kompetenzen' => [
        'title' => 'Was ich mitbringe',
        'items' => [
            ['no' => '01', 'title' => 'Digital Business und Prozesse', 'text' => 'Abläufe verstehen, vereinfachen und digital abbilden. Vom Ist-Zustand bis zur gelebten Lösung.', 'image' => null],
            ['no' => '02', 'title' => 'KI-Orchestrierung',             'text' => 'Mehrere KI-Werkzeuge sinnvoll kombinieren, mit klaren Rollen, Qualitätsprüfung und nachvollziehbaren Entscheiden.', 'image' => null],
            ['no' => '03', 'title' => 'Web und digitale Produkte',     'text' => 'Websites, Webshops und Web-Apps konzipieren und umsetzen, von der Idee bis zum Deployment.', 'image' => 'eiermeier-webshop'],
            ['no' => '04', 'title' => 'Design und Print',              'text' => 'Plakate, Flyer, Roll-ups und digitale Werbeflächen mit klarer Botschaft.', 'image' => 'fors-board'],
            ['no' => '05', 'title' => 'Live und Video',                'text' => 'Livestreams und Aufzeichnungen von Anlässen, technisch sauber umgesetzt.', 'image' => null],
            ['no' => '06', 'title' => 'Records Management',            'text' => 'Informationen strukturieren, ablegen und auffindbar machen. Ordnung als Grundlage für jede Digitalisierung.', 'image' => null],
        ],
        'process' => ['Verstehen', 'Konzept', 'Umsetzung', 'Betrieb'],
        // Kompetenz-Relief (Idee 2): Höhe = Belegstand, nicht Selbsteinschätzung. Werte sind eine
        // vorläufige Schätzung und werden durch den Kompetenzatlas (SA-03) ersetzt.
        'relief' => [
            'title' => 'Kompetenz-Relief',
            'lead'  => 'Jede Kompetenz ist ein Gipfel. Je mehr belegte Arbeit dahintersteht, desto höher der Berg. Wähle einen Gipfel.',
            'note'  => 'Höhen sind eine vorläufige Schätzung des Belegstands, keine Selbsteinschätzung.',
            'peaks' => [
                ['n' => 'Digital Business',     'x' => 190,  'y' => 330, 'h' => 6, 'komp' => 0, 'skills' => ['Prozessanalyse', 'Digitalisierung', 'Power Automate'], 'ev' => [['t' => 'Prozessautomatisierung', 'img' => null, 'href' => '/projekte/#automatisierung', 'note' => 'Demo folgt']]],
                ['n' => 'KI-Orchestrierung',    'x' => 760,  'y' => 160, 'h' => 9, 'komp' => 1, 'skills' => ['Claude', 'ChatGPT', 'Higgsfield', 'Prompting', 'Qualitätsprüfung'], 'ev' => [['t' => 'CoT App', 'img' => null, 'href' => '/projekte/cot-app/', 'note' => 'Alpha'], ['t' => 'Power Site', 'img' => null, 'href' => '/projekte/#power-site', 'note' => 'diese Seite'], ['t' => 'Us But Cats', 'img' => null, 'href' => '/projekte/#us-but-cats', 'note' => 'Kennzahlen folgen']]],
                ['n' => 'Web & Produkte',       'x' => 500,  'y' => 300, 'h' => 8, 'komp' => 2, 'skills' => ['Webdesign', 'HTML/CSS/JS', 'E-Commerce', 'GitHub-Deploy'], 'ev' => [['t' => 'eierMeier Webshop', 'img' => 'eiermeier-webshop', 'href' => '/projekte/eiermeier/', 'note' => null], ['t' => 'FORS Website', 'img' => 'fors-website', 'href' => '/projekte/fors/', 'note' => null], ['t' => 'CoT App', 'img' => null, 'href' => '/projekte/cot-app/', 'note' => 'Alpha']]],
                ['n' => 'Design & Print',       'x' => 260,  'y' => 150, 'h' => 8, 'komp' => 3, 'skills' => ['Layout', 'Typografie', 'Plakat', 'Flyer', 'Visitenkarten'], 'ev' => [['t' => 'eierMeier Flyer', 'img' => 'eiermeier-flyer', 'href' => '/projekte/eiermeier/', 'note' => null], ['t' => 'FORS Plakat', 'img' => 'fors-board', 'href' => '/projekte/fors/', 'note' => null], ['t' => 'Rollups', 'img' => 'rollups', 'href' => '/projekte/', 'note' => null]]],
                ['n' => 'Live & Video',         'x' => 640,  'y' => 420, 'h' => 5, 'komp' => 4, 'skills' => ['Livestream', 'Aufzeichnung', 'Schnitt'], 'ev' => [['t' => 'Livestreams und Aufnahmen', 'img' => null, 'href' => '/projekte/#livestreaming', 'note' => 'Bilder folgen']]],
                ['n' => 'Records Management',   'x' => 1000, 'y' => 340, 'h' => 6, 'komp' => 5, 'skills' => ['GEVER', 'Ablagestrukturen', 'Inventur'], 'ev' => [['t' => 'Records Management', 'img' => null, 'href' => '/projekte/#records-management', 'note' => 'anonymisiert']]],
            ],
        ],
    ],

    'projekte' => [
        'title' => 'Ausgewählte Projekte',
        'featured' => [
            [
                'id'     => 'cot',
                'kicker' => 'Eigenes Produkt · Alpha',
                'title'  => 'CoT App',
                'claim'  => 'Von der Excel-Vision zur Webapplikation.',
                'text'   => 'Was als persönliche Excel-Tabelle für Reisen und Finanzen begann, ist heute eine eigene Webapplikation. Ich verantworte Konzept, Gestaltung, Umsetzung und Qualitätssicherung. Status: Alpha, Beta geplant.',
                'steps'  => ['Excel-Vision', 'Konzept', 'Web-App', 'Alpha'],
                'story'  => [
                    ['tag' => 'Ausgangslage', 'title' => 'Eine Vision in Excel', 'text' => 'Alles beginnt als Tabelle: Spalten, Formeln, eigene Logik. Für eine Person funktioniert das, als Produkt nicht.'],
                    ['tag' => 'Konzeption',   'title' => 'Struktur statt Zellen', 'text' => 'Aus Zeilen werden Bereiche: Navigation, Übersicht, Detailkarten. Wireframes klären, was wirklich gebraucht wird.'],
                    ['tag' => 'Umsetzung',    'title' => 'Eine App, die man gern öffnet', 'text' => 'Das Interface bekommt Typografie, Farbe und klare Zustände. Gebaut mit KI-Unterstützung, Rolle und Anteil offen ausgewiesen.'],
                    ['tag' => 'Status',       'title' => 'Alpha, Beta folgt', 'text' => 'Ehrlicher Stand: Alpha im Test, Beta geplant. Kein fertiges Release behauptet.'],
                ],
                // Explosionsansicht (Ideen-Backlog 02): Module vorläufig benannt, Demo-Daten.
                'explode' => [
                    'title' => 'Die App in Einzelteilen',
                    'lead'  => 'Zieh den Regler: Die App löst sich in ihre Module auf. Wähle ein Modul für ein Beispiel.',
                    'modules' => [
                        ['id' => 'reisen',  'n' => 'Reiseübersicht', 'd' => 'Alle Reisen mit Status und Budget auf einen Blick.', 'demo' => ['Lissabon · Januar', 'Budget 84 % verplant', '3 Buchungen offen']],
                        ['id' => 'buchung', 'n' => 'Buchungen',      'd' => 'Flüge, Bahn und Hotels als einzelne Einträge mit Belegen.', 'demo' => ['ZRH – LIS · Flug', 'Lissabon · Hotel', 'LIS – OPO · Bahn']],
                        ['id' => 'wallet',  'n' => 'Wallet',         'd' => 'Geld und Punkte zusammen: So sieht man, was eine Reise wirklich kostet.', 'demo' => ['Flug ZRH – LIS', 'CHF 214.50 bar', '+ 12 000 Punkte eingelöst', 'erscheint in der Reiseübersicht unter «Lissabon»']],
                        ['id' => 'stats',   'n' => 'Statistik',      'd' => 'Auswertungen über Reisen, Kategorien und Ausgaben.', 'demo' => ['Flug 45 %', 'Hotel 38 %', 'Bahn 17 %']],
                    ],
                    'note' => 'Demo-Daten, Modulnamen vorläufig',
                    // Ebenen der Explosionsansicht: vom Ursprung (unten) bis zum Gerät (oben). Nur Belegtes.
                    'layers' => [
                        ['id' => 'idee',    'tag' => '01 Ursprung',  't' => 'Persönliche Excel-Tabelle für Reisen und Finanzen'],
                        ['id' => 'konzept', 'tag' => '02 Konzept',   't' => 'Bereiche statt Zellen, geklärt mit Wireframes'],
                        ['id' => 'module',  'tag' => '03 Module',    't' => 'Reiseübersicht, Buchungen, Wallet, Statistik'],
                        ['id' => 'ui',      'tag' => '04 Interface', 't' => 'Typografie, Farbe und klare Zustände'],
                        ['id' => 'geraet',  'tag' => '05 Web-App',   't' => 'Alpha im Test, Beta geplant'],
                    ],
                ],
            ],
            [
                'id'     => 'powersite',
                'kicker' => 'Transformationsprojekt · laufend',
                'title'  => 'Power Site dolinsky.ch',
                'claim'  => 'Die eigene Website als Systems-Engineering-Projekt.',
                'text'   => '25 gewichtete Ziele, fünf Lösungsvarianten, eine Nutzwertanalyse und ein gestufter Release-Plan. Umgesetzt mit mehreren KI-Systemen, versioniert auf GitHub, mit getrennten Umgebungen für Entwicklung, Test und Produktion.',
                'facts'  => ['25 Ziele', 'V-05 Modular Power Platform', 'DEV · TEST · PROD'],
            ],
        ],
        'index' => [
            ['title' => 'Us But Cats',                  'cat' => 'KI- und Reichweitenexperiment', 'meta' => 'Instagram · laufend',     'image' => null,                'note' => 'Kennzahlen folgen'],
            ['title' => 'eierMeier',                    'cat' => 'Webshop, Flyer, Visitenkarten', 'meta' => 'Kundenprojekt',          'image' => 'eiermeier-flyer',   'note' => null],
            ['title' => 'FORS',                         'cat' => 'Mediamatik und Marketing',      'meta' => 'Inhouse',                'image' => 'fors-website',      'note' => null],
            ['title' => 'Records Management',           'cat' => 'Digitale Geschäftsverwaltung',  'meta' => 'Seit 2026',              'image' => null,                'note' => 'Anonymisiert'],
            ['title' => 'Prozessautomatisierung',       'cat' => 'Power Automate',                'meta' => 'Praxis',                 'image' => null,                'note' => 'Demo folgt'],
            ['title' => 'Livestreaming und Aufnahmen',  'cat' => 'Audiovisuelle Produktion',      'meta' => 'Anlässe',                'image' => null,           'note' => 'Bilder folgen'],
        ],
    ],

    'ueber' => [
        'title'   => 'Über mich',
        'lead'    => 'Mediamatiker EFZ mit Berufsmaturität aus Bern. Ich bringe Gestaltung, Technik und Organisation zusammen und denke Projekte vom Nutzen her.',
        'values'  => [
            ['title' => 'Strukturiert',     'text' => 'Ich plane, priorisiere und mache Entscheide nachvollziehbar.'],
            ['title' => 'Zuverlässig',      'text' => 'Ich halte Absprachen ein und übernehme Verantwortung bis zum Resultat.'],
            ['title' => 'Qualitätsorientiert','text' => 'Ich lege Wert auf durchdachte Lösungen und saubere Umsetzung.'],
        ],
        'diorama' => [
            'title' => 'Werdegang als Bahnlinie',
            'lead'  => 'Stationen statt CV-Tabelle. Der Zug fährt, während du scrollst, und hält an jeder Station.',
            'stations' => [
                ['id' => 'ausbildung', 'obj' => 'schule',  'n' => 'Mediamatiker EFZ mit BM', 'short' => 'Mediamatiker EFZ',  'when' => 'Jahr folgt', 'ph' => true,  'task' => 'Ausbildung in Gestaltung, Technik, Marketing und Organisation.', 'own' => 'Details zu Schule und Abschluss folgen nach Prüfung.', 'proof' => 'Mein erstes Portfolio «AboutMe» (folgt)'],
                ['id' => 'fors',       'obj' => 'plakat',  'n' => 'FORS / Kunz Kunath AG', 'short' => 'FORS', 'when' => 'Jahr folgt', 'ph' => true,  'task' => 'Mediamatik und Marketing inhouse.', 'own' => 'Plakate, Website und Werbemittel gestaltet.', 'proof' => 'FORS Plakat und Website', 'img' => 'fors-board'],
                ['id' => 'kunden',     'obj' => 'stand',   'n' => 'Kundenprojekte',           'when' => 'Jahr folgt', 'ph' => true,  'task' => 'Gestaltung und Web für Kunden, allen voran Eier Meier.', 'own' => 'Webshop, Flyer und Visitenkarten aus einer Hand.', 'proof' => 'eierMeier Webshop', 'img' => 'eiermeier-webshop'],
                ['id' => 'bsm',        'obj' => 'pult',    'n' => 'BSM Kanton Bern',          'when' => 'seit 10/2026', 'ph' => false, 'task' => 'Records Manager: Informationen strukturieren und auffindbar machen. Dazu Livestream-Regie und Aufnahmen.', 'own' => 'Beispiele nur anonymisiert, Freigabe folgt.', 'proof' => 'Anonymisierte Demo folgt'],
                ['id' => 'ki',         'obj' => 'hut',     'n' => 'AI Business Specialist', 'when' => 'laufend', 'ph' => false, 'task' => 'Weiterbildung zu KI in Geschäftsprozessen.', 'own' => 'Gelerntes fliesst direkt in die Power Site ein.', 'proof' => 'Power Site (DEV · TEST · PROD)'],
                ['id' => 'site',       'obj' => 'site',    'n' => 'Power Site dolinsky.ch', 'short' => 'dolinsky.ch', 'when' => 'jetzt', 'ph' => false, 'task' => 'Die eigene Website als Systems-Engineering-Projekt.', 'own' => 'Product Owner, mehrere KI-Systeme mit klaren Rollen.', 'proof' => 'Du bist gerade hier'],
            ],
        ],
        'line' => [
            ['when' => 'Jahr folgt',  'what' => 'Mediamatiker EFZ mit Berufsmaturität', 'placeholder' => true],
            ['when' => 'Jahr folgt',  'what' => 'Mediamatik und Marketing, FORS',       'placeholder' => true],
            ['when' => 'seit 2026',   'what' => 'Records Management'],
            ['when' => 'laufend',     'what' => 'Weiterbildung AI Business Specialist'],
        ],
    ],

    // Erste Unterseiten (22.12.2026). Nur belegte Angaben; Offenes ist als «folgt» markiert.
    'cases' => [
        'cot-app' => [
            'kicker' => 'Eigenes Produkt · Alpha', 'title' => 'CoT App', 'claim' => 'Von der Excel-Vision zur Webapplikation.',
            'meta' => [['k' => 'Rolle', 'v' => 'Konzept, Gestaltung, Umsetzung, Qualitätssicherung'], ['k' => 'Art', 'v' => 'Eigenes Produkt'], ['k' => 'Status', 'v' => 'Alpha, Beta geplant'], ['k' => 'Zeitraum', 'v' => 'folgt', 'ph' => true]],
            'images' => [],
            'visual' => 'cot',
            'chapters' => [
                ['tag' => 'Ausgangslage', 'title' => 'Eine Vision in Excel', 'text' => 'Alles beginnt als persönliche Tabelle für Reisen und Finanzen: Spalten, Formeln, eigene Logik. Für eine Person funktioniert das, als Produkt nicht.'],
                ['tag' => 'Vorgehen', 'title' => 'Struktur statt Zellen', 'text' => 'Aus Zeilen werden Bereiche: Reiseübersicht, Buchungen, Wallet und Statistik. Wireframes klären, was wirklich gebraucht wird. Gebaut wird mit KI-Unterstützung, Rolle und Anteil sind offen ausgewiesen.'],
                ['tag' => 'Resultat', 'title' => 'Alpha im Test', 'text' => 'Die Webapplikation läuft als Alpha. Eine Beta ist geplant. Screenshots und Kennzahlen folgen, sobald sie freigegeben sind.'],
            ],
            'tools' => ['Claude', 'ChatGPT', 'GitHub', 'HTML/CSS/JS'],
        ],
        'eiermeier' => [
            'kicker' => 'Kundenprojekt', 'title' => 'eierMeier', 'claim' => 'Webshop, Flyer und Visitenkarten aus einer Hand.',
            'meta' => [['k' => 'Rolle', 'v' => 'Gestaltung und Web'], ['k' => 'Art', 'v' => 'Kundenprojekt'], ['k' => 'Umfang', 'v' => 'Webshop, Flyer, Visitenkarten'], ['k' => 'Zeitraum', 'v' => 'folgt', 'ph' => true]],
            'images' => [['img' => 'eiermeier-webshop', 'alt' => 'eierMeier Webshop auf Laptop und Smartphone'], ['img' => 'eiermeier-flyer', 'alt' => 'eierMeier Flyer «Schon gewusst?»']],
            'visual' => null,
            'chapters' => [
                ['tag' => 'Ausgangslage', 'title' => 'Online und gedruckt', 'text' => 'Ein Webshop und gedruckte Werbemittel für denselben Betrieb. Ausgangslage und Ziele ergänze ich nach Rücksprache mit dem Kunden.'],
                ['tag' => 'Vorgehen', 'title' => 'Ein Stil für Shop und Print', 'text' => 'Webshop, Flyer und Visitenkarten wurden aus einer Hand gestaltet, damit Farben, Bildsprache und Ton zusammenpassen.'],
                ['tag' => 'Resultat', 'title' => 'Ein wiedererkennbarer Auftritt', 'text' => 'Shop, Flyer und Visitenkarten treten als ein Auftritt auf. Kennzahlen folgen.'],
            ],
            'tools' => ['Webdesign', 'E-Commerce', 'Layout', 'Typografie'],
        ],
        'fors' => [
            'kicker' => 'Inhouse · FORS / Kunz Kunath AG', 'title' => 'FORS', 'claim' => 'Mediamatik und Marketing im Unternehmen.',
            'meta' => [['k' => 'Rolle', 'v' => 'Mediamatik und Marketing, inhouse'], ['k' => 'Art', 'v' => 'Anstellung'], ['k' => 'Umfang', 'v' => 'Plakate, Website, Werbemittel'], ['k' => 'Zeitraum', 'v' => 'folgt', 'ph' => true]],
            'images' => [['img' => 'fors-website', 'alt' => 'FORS Website auf einem Bildschirm'], ['img' => 'fors-board', 'alt' => 'FORS Plakat auf digitaler Werbefläche'], ['img' => 'fors-aktion', 'alt' => 'FORS Tischaufsteller mit Aktion']],
            'visual' => null,
            'chapters' => [
                ['tag' => 'Aufgabe', 'title' => 'Marketing aus dem Haus', 'text' => 'Als Mediamatiker im Unternehmen habe ich Plakate, die Website und Werbemittel gestaltet und betreut.'],
                ['tag' => 'Arbeitsweise', 'title' => 'Klare Botschaft pro Fläche', 'text' => 'Vom Tischaufsteller bis zur digitalen Werbefläche: jede Fläche bekommt eine Botschaft und einen klaren nächsten Schritt.'],
                ['tag' => 'Resultat', 'title' => 'Ein Auftritt über alle Kanäle', 'text' => 'Website, Plakate und Aktionen sprechen dieselbe Sprache. Weitere Details folgen nach Prüfung.'],
            ],
            'tools' => ['Layout', 'Plakat', 'Website', 'Werbemittel'],
        ],
    ],
    'lebenslauf' => [
        'title' => 'Lebenslauf',
        'lead'  => 'Gestaltung, Technik und Informationsmanagement. Hier die Stationen im Überblick. Jahreszahlen, die noch geprüft werden, sind markiert.',
        'pdf'   => 'Lebenslauf als PDF folgt',
    ],

    'kontakt' => [
        'title'  => 'Lass uns reden.',
        'modes'  => ['projekt' => 'Ich habe ein Projekt', 'stelle' => 'Ich biete eine Stelle an'],
        'email'  => 'adam@dolinsky.ch',
        'place'  => 'Bern, Schweiz',
        'linkedin' => 'https://ch.linkedin.com/in/adam-dolinsky',
        'status' => 'Offen für Projekte und Gespräche.',
        'paths'  => [
            ['mode' => 'projekt', 'title' => 'Sie haben ein Projekt', 'text' => 'Gestaltung, Web, Content und KI-gestützte Abläufe, von der Idee bis zum Betrieb.', 'cta' => 'Projekt anfragen'],
            ['mode' => 'stelle',  'title' => 'Sie suchen ein Profil fürs Team', 'text' => 'Mediamatik, Records Management und KI-Weiterbildung in einer Person.', 'cta' => 'Gespräch vereinbaren'],
        ],
        'process' => [
            ['n' => 'Verstehen', 't' => 'Ein Gespräch über Ziel, Rahmen und Budget. Danach eine ehrliche Einschätzung.'],
            ['n' => 'Konzept',   't' => 'Ein klarer Vorschlag mit Varianten, Aufwand und Entscheiden, die Sie treffen.'],
            ['n' => 'Umsetzung', 't' => 'Sichtbare Zwischenstände auf einer geschützten Testumgebung, wie diese hier.'],
            ['n' => 'Betrieb',   't' => 'Übergabe mit Dokumentation. Auf Wunsch Pflege und Weiterentwicklung.'],
        ],
        'faq' => [
            'title' => 'Kurz gefragt',
            'note'  => 'Vorformulierte Antworten aus dieser Website. Ein echter Assistent ist für später geplant.',
            'k' => [
                ['q' => 'Was können Sie für mein Unternehmen tun?', 'a' => 'Gestaltung, Web und Content aus einer Hand, ergänzt durch KI-gestützte Abläufe. Zum Beispiel Print und Webshop für Eier Meier.', 's' => 'Projekte'],
                ['q' => 'Arbeiten Sie mit KI?', 'a' => 'Ja, offen und nachvollziehbar. Bei jedem Projekt steht, welche Werkzeuge mitgearbeitet haben und was meine Rolle war.', 's' => 'Profil'],
                ['q' => 'Wie schnell kann ein Projekt starten?', 'a' => 'Das hängt vom Umfang ab. Schreiben Sie kurz, dann gibt es eine ehrliche Einschätzung statt eines Versprechens.', 's' => 'Kontakt'],
            ],
            'h' => [
                ['q' => 'Was machen Sie aktuell?', 'a' => 'Seit Oktober 2026 Records Manager beim BSM des Kantons Bern. Dazu die Weiterbildung zum AI Business Specialist.', 's' => 'Werdegang'],
                ['q' => 'Welche Ausbildung haben Sie?', 'a' => 'Mediamatiker EFZ mit Berufsmaturität. Schule und Jahr ergänze ich nach Prüfung.', 's' => 'Werdegang'],
                ['q' => 'Was unterscheidet Sie?', 'a' => 'Die Kombination aus Gestaltung, Technik und Informationsmanagement. Records Management ist in Design-Profilen selten.', 's' => 'Kompetenz-Relief'],
            ],
        ],
    ],
];
