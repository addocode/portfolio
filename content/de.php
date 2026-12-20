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
        ['id' => 'ueber-mich',  'label' => 'Über mich'],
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
            'text'  => 'Diese Website entsteht selbst so: Ich führe als Product Owner, mehrere KI-Systeme arbeiten mit klaren Rollen zu. Entscheide bleiben bei mir.',
            'center'=> 'Adam',
            'nodes' => [
                ['label' => 'Claude',        'role' => 'Umsetzung, Code'],
                ['label' => 'ChatGPT / Codex','role' => 'Systems Engineering, Prüfung'],
                ['label' => 'Gemini',        'role' => 'Zweitmeinung'],
                ['label' => 'Higgsfield',    'role' => 'Bild und Film'],
                ['label' => 'GitHub',        'role' => 'Versionen, Deployment'],
                ['label' => 'Power Automate','role' => 'Prozesse'],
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
            ['title' => 'Livestreaming und Aufnahmen',  'cat' => 'Audiovisuelle Produktion',      'meta' => 'Anlässe',                'image' => 'rollups',           'note' => 'Bilder folgen'],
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
        'line' => [
            ['when' => 'Jahr folgt',  'what' => 'Mediamatiker EFZ mit Berufsmaturität', 'placeholder' => true],
            ['when' => 'Jahr folgt',  'what' => 'Mediamatik und Marketing, FORS',       'placeholder' => true],
            ['when' => 'seit 2026',   'what' => 'Records Management'],
            ['when' => 'laufend',     'what' => 'Weiterbildung AI Business Specialist'],
        ],
    ],

    'kontakt' => [
        'title'  => 'Lass uns reden.',
        'modes'  => ['projekt' => 'Ich habe ein Projekt', 'stelle' => 'Ich biete eine Stelle an'],
        'email'  => 'adam@dolinsky.ch',
        'place'  => 'Bern, Schweiz',
        'linkedin' => 'https://ch.linkedin.com/in/adam-dolinsky',
        'status' => 'Offen für Projekte und Gespräche.',
    ],
];
