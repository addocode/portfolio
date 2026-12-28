<?php
/**
 * Ideen-Übersicht: Designvarianten fortlaufend unter /ideen/<Nr>/.
 * Die Hauptvariante bleibt die Startseite (/). Neue Variante = neuer Ordner + Eintrag unten.
 */
declare(strict_types=1);
require __DIR__ . '/../app/bootstrap.php';

$ideen = [
    [
        'nr'    => 1,
        'name'  => 'Cinematic Dark',
        'datum' => '20.12.2026',
        'quelle'=> 'Stilvorschau A vom 9.12.2026 (dunkler Erstvorschlag)',
        'text'  => 'Tiefes Anthrazit, Gletscherblau als Licht, schwebender Laptop, Glaskarten für Kunden und Recruiter, drei Arbeitskacheln.',
    ],
    [
        'nr'    => 2,
        'name'  => 'Schweiz-Flug und epische Ideen',
        'datum' => '20.12.2026',
        'quelle'=> 'Scroll-Prototyp vom 15.12.2026',
        'text'  => 'Schematisch gezeichneter Schweiz-Flug als Hero, dazu Orchestrierung, Kompetenz-Relief, CoT-Fallstudie, Projektindex, Ask Dolinsky und Werdegang als Bahnlinie.',
    ],
    [
        'nr'    => 3,
        'name'  => 'Hauptvariante, Stand 20.12.',
        'datum' => '22.12.2026',
        'quelle'=> 'Startseite PS-PROT-001 V0.1, gesichert vor der ultimativen Version',
        'text'  => 'Swiss Editorial Light mit Schweiz-Flug-Hero, Orchestrierung, Kompetenzliste, CoT-Morph, Power Site, Projektindex und Kontakt.',
    ],
    [
        'nr'    => 4,
        'name'  => 'Bento Showcase',
        'datum' => '20.12.2026',
        'quelle'=> 'Stilvorschau C vom 9.12.2026',
        'text'  => 'Dunkles Graphit mit gerundeten Kacheln: Kampagne und Print gross, Ausbildung, Schwerpunkte und zwei Einstiege für Kunden und Recruiter.',
    ],
    [
        'nr'    => 5,
        'name'  => 'Ultimative Version V0.2',
        'datum' => '22.12.2026',
        'quelle'=> 'Hauptvariante V0.2, gesichert vor Einrasten, neuem Relief und Unterseiten',
        'text'  => 'Kino-Hero, Kompetenz-Relief als Karte, CoT-Scrollytelling mit Explosionsansicht, Werdegang als Bahnlinie, Weiche und Kurz gefragt.',
    ],
    [
        'nr'    => 6,
        'name'  => 'Folien V0.3',
        'datum' => '22.12.2026',
        'quelle'=> 'Hauptvariante V0.3, gesichert vor 3D-Relief, neuer Orchestrierung und Handy-Explosionsansicht',
        'text'  => 'Folienmodus mit Haltepunkten, Relief als flache Karte mit Kameraflug, Excel-Morph in Ebenen, Explosionsansicht als Kartenstapel.',
    ],
    [
        'nr'    => 7,
        'name'  => 'Hauptvariante V0.5',
        'datum' => '27.12.2026',
        'quelle'=> 'Hauptvariante V0.5, gesichert vor Kontrastfolien, Abfahrtstafel, CoT-Demo und Billett',
        'text'  => '3D-Relief, Orchestrierung mit Ablauf, CoT-Morph, Handy-Explosionsansicht, Über mich mit Wort-Reveal, Bahnlinie mit roter Lok.',
    ],
    [
        'nr'    => 8,
        'name'  => 'Folienwechsel mit Widerstand',
        'datum' => '27.12.2026',
        'quelle'=> 'Testvariante auf Basis V0.6, Hauptvariante unverändert',
        'text'  => 'Innerhalb einer Folie frei scrollen, am Folienende längeres Scrollen mit Anzeige löst den Wechsel aus. Vier Übergänge im Wechsel (Vorhang, Raster, Zoom, Blende), Kontakt dunkel mit rotem Akzent.',
    ],
    [
        'nr'    => 9,
        'name'  => 'Folienwechsel mit sichtbarem Inhalt',
        'datum' => '27.12.2026',
        'quelle'=> 'Weiterentwicklung von Idee 8, Hauptvariante unverändert',
        'text'  => 'Beide Folien bleiben im Wechsel sichtbar und folgen schon beim Ziehen der Bewegung. Überdecken, Kamera und Freilegen im Wechsel, zur Bahnlinie eine seitliche Fahrt.',
    ],
    [
        'nr'    => 10,
        'name'  => 'Hauptvariante V0.6',
        'datum' => '27.12.2026',
        'quelle'=> 'Hauptvariante V0.6, gesichert vor Film-Start, Folienwechsel und randloser Bahnlinie',
        'text'  => 'Kontrastfolien, Abfahrtstafel, CoT Mini-Demo, Kontakt als Billett, Film öffnet sich aus der Box.',
    ],
    [
        'nr'    => 11,
        'name'  => 'Hauptvariante V0.7',
        'datum' => '27.12.2026',
        'quelle'=> 'Hauptvariante V0.7, gesichert vor A-Logo im Startfilm und 3D-Landschaft',
        'text'  => 'Startfilm randlos mit grossem Namen, Folienwechsel mit sichtbarem Inhalt, Bahnlinie hell und flach gezeichnet, nur CD-Farben.',
    ],
    [
        'nr'    => 12,
        'name'  => 'Hauptvariante V0.8',
        'datum' => '27.12.2026',
        'quelle'=> 'Hauptvariante V0.8.1, gesichert vor dem neuronalen Netz',
        'text'  => 'A-Logo im Startfilm, 3D-Landschaft mit Zug, Orchestrierung als Kreisdiagramm.',
    ],
    [
        'nr'    => 13,
        'name'  => 'Hauptvariante V0.9',
        'datum' => '27.12.2026',
        'quelle'=> 'Hauptvariante V0.9, gesichert vor den neuen Logofarben',
        'text'  => 'Neuronales Netz, ruhiger Zug, Farben noch Anthrazit und Gletscherblau.',
    ],
    [
        'nr'    => 14,
        'name'  => 'Hauptvariante V0.10',
        'datum' => '28.12.2026',
        'quelle'=> 'Hauptvariante V0.10, gesichert vor Zugtakt, Abendlicht, Projektpunkten und Zeitregler',
        'text'  => 'Logofarben Ocean und Lime, Zug folgt dem Scrollweg mit Tempolimit.',
    ],
    [
        'nr'    => 15,
        'name'  => 'Hauptvariante V0.11',
        'datum' => '28.12.2026',
        'quelle'=> 'Hauptvariante V0.11, gesichert vor dem Wechsel des Startfilms',
        'text'  => 'Startfilm Schweiz-Flug, Abendfahrt, Projektpunkte, Zeitregler und Lebenslauf nach Zeitplan.',
    ],
    [
        'nr'    => 16,
        'name'  => 'Hauptvariante V0.12.1',
        'datum' => '28.12.2026',
        'quelle'=> 'Hauptvariante V0.12.1, gesichert vor dem Startfilm «Eine Linie»',
        'text'  => 'Erster Filmentwurf mit neun Szenen, das gezeichnete A wird zum weissen A. Aura aus «+» um den Mauszeiger.',
    ],
];
?>
<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ideen · Designvarianten · dolinsky.ch</title>
  <meta name="robots" content="noindex, nofollow, noarchive">
  <link rel="icon" href="/assets/img/brand/ad_logo.svg" type="image/svg+xml">
  <link rel="stylesheet" href="<?= e(asset('assets/css/tokens.css')) ?>">
  <style>
    body { margin: 0; background: var(--c-ice, #F4F8FC); color: var(--c-ink, #142D54); font: 400 18px/1.5 "Inter Tight", system-ui, sans-serif; }
    main { max-width: 1100px; margin: 0 auto; padding: clamp(40px, 8vw, 120px) clamp(20px, 4vw, 48px); }
    .eyebrow { text-transform: uppercase; letter-spacing: .28em; font-size: 12px; font-weight: 600; color: #0960D6; margin: 0 0 12px; }
    h1 { font-size: clamp(44px, 7vw, 104px); letter-spacing: -.04em; line-height: .95; margin: 0 0 20px; }
    .lead { max-width: 52ch; margin: 0 0 48px; color: #3A4C6B; }
    ol { list-style: none; margin: 0; padding: 0; border-top: 1px solid #142D54; }
    li a { display: grid; grid-template-columns: 90px 1fr auto; gap: 24px; align-items: baseline; padding: 28px 0; border-bottom: 1px solid #C2D3E1; text-decoration: none; color: inherit; }
    li a:hover h2 { color: #0960D6; }
    .nr { font-size: 44px; font-weight: 700; letter-spacing: -.03em; }
    h2 { margin: 0 0 4px; font-size: clamp(24px, 2.6vw, 36px); letter-spacing: -.02em; transition: color .2s; }
    p.meta { margin: 0 0 8px; font-size: 14px; color: #566886; }
    p.txt { margin: 0; color: #3A4C6B; }
    .go { font-size: 14px; color: #0960D6; white-space: nowrap; }
    .main { display: inline-block; margin-top: 40px; color: #0960D6; }
    @media (max-width: 640px) { li a { grid-template-columns: 56px 1fr; } .go { display: none; } .nr { font-size: 32px; } }
  </style>
</head>
<body>
<main>
  <p class="eyebrow">TEST · nicht öffentlich</p>
  <h1>Ideen.</h1>
  <p class="lead">Designvarianten zum Vergleichen. Die Startseite bleibt die Hauptvariante, in die wir die besten Elemente der Varianten zusammenführen.</p>
  <ol>
    <?php foreach ($ideen as $i): ?>
    <li><a href="/ideen/<?= (int)$i['nr'] ?>/">
      <span class="nr"><?= str_pad((string)$i['nr'], 2, '0', STR_PAD_LEFT) ?></span>
      <div>
        <h2><?= e($i['name']) ?></h2>
        <p class="meta"><?= e($i['datum']) ?> · <?= e($i['quelle']) ?></p>
        <p class="txt"><?= e($i['text']) ?></p>
      </div>
      <span class="go">Ansehen →</span>
    </a></li>
    <?php endforeach; ?>
  </ol>
  <a class="main" href="/">← Zur Hauptvariante</a>
</main>
</body>
</html>
