<?php
/**
 * Idee 1 · «Cinematic Dark»
 * Umsetzung der Stilvorschau A (Higgsfield, 9.12.2026, Job 3f3f29e6) als lauffähige Seite.
 * Variante zum Vergleichen und «Zusammenmischen», nicht die Hauptvariante.
 * Projektbilder: Webdesign = echter eierMeier-Webshop; Print und Kampagne = KI-Mockups aus echten Arbeiten (Moodboard 9.12.).
 */
declare(strict_types=1);
require __DIR__ . '/../../app/bootstrap.php';

$c = content();
$mail = $c['kontakt']['email'] ?? 'adam@dolinsky.ch';
$v = static fn(string $f): string => 'img/' . $f . '?v=' . (string)@filemtime(__DIR__ . '/img/' . $f);

$tiles = [
    ['label' => 'Webdesign', 'icon' => 'screen',  'title' => 'eierMeier Webshop',      'meta' => 'Webshop · Eier Meier AG',         'webp' => '/assets/img/projects/eiermeier-webshop-900.webp', 'jpg' => '/assets/img/projects/eiermeier-webshop-1500.jpg', 'note' => 'Screenshot'],
    ['label' => 'Print',     'icon' => 'layers',  'title' => 'eierMeier Drucksachen',  'meta' => 'Flyer, Visitenkarten · Eier Meier AG', 'webp' => $v('print-eiermeier.webp'), 'jpg' => $v('print-eiermeier.jpg'), 'note' => 'KI-Mockup aus echter Arbeit'],
    ['label' => 'Kampagne',  'icon' => 'megaphone','title' => 'FORS Plakat',           'meta' => 'Kampagne · FORS (Inhouse)',       'webp' => $v('kampagne-fors.webp'),   'jpg' => $v('kampagne-fors.jpg'),   'note' => 'KI-Mockup aus echter Arbeit'],
];

$icons = [
    'case'      => '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18"/>',
    'cv'        => '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><circle cx="12" cy="12" r="2"/><path d="M8.5 18c.6-1.7 2-2.5 3.5-2.5s2.9.8 3.5 2.5"/>',
    'screen'    => '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',
    'layers'    => '<path d="M12 3 2 8l10 5 10-5z"/><path d="m2 12 10 5 10-5M2 16l10 5 10-5"/>',
    'megaphone' => '<path d="M3 10v4h4l7 4V6L7 10z"/><path d="M17 9a4 4 0 0 1 0 6M7 14l1 5h3l-1-5"/>',
    'arrow'     => '<path d="M5 12h14M13 6l6 6-6 6"/>',
];
$icon = static fn(string $n, string $cls = 'ic'): string => '<svg class="' . $cls . '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' . $icons[$n] . '</svg>';
?>
<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Idee 1 · Cinematic Dark · dolinsky.ch</title>
  <meta name="robots" content="noindex, nofollow, noarchive">
  <meta name="theme-color" content="#0E1013">
  <link rel="icon" href="/assets/img/brand/ad_logo.svg" type="image/svg+xml">
  <link rel="preload" href="/assets/fonts/InterTight-var.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="<?= e($v('hero-laptop.webp')) ?>" as="image" type="image/webp">
  <link rel="stylesheet" href="style.css?v=<?= e((string)@filemtime(__DIR__ . '/style.css')) ?>">
</head>
<body>
<a class="skip" href="#main">Zum Inhalt springen</a>

<header class="nav">
  <a class="nav__logo" href="/ideen/1/" aria-label="Idee 1, Start">
    <img src="/assets/img/brand/ad_logo.svg" alt="" width="40" height="32">
  </a>
  <nav aria-label="Hauptnavigation">
    <ul>
      <li><a href="#arbeiten">Arbeiten</a></li>
      <li><a href="/#kompetenzen">Leistungen</a></li>
      <li><a href="/#ueber">Über mich</a></li>
      <li><a href="/#kontakt">Kontakt</a></li>
    </ul>
  </nav>
</header>

<main id="main">
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero__beam" aria-hidden="true"></div>
    <div class="hero__copy">
      <h1 id="hero-title" class="reveal">Klar strukturiert.<br>Visuell stark.<br>Technisch präzise.</h1>
      <span class="hero__rule reveal" aria-hidden="true"></span>
      <p class="hero__sub reveal">Adam Dolinsky, Mediamatiker EFZ,<br>Digital Content &amp; Web</p>
      <div class="hero__cards">
        <a class="gcard reveal" href="/#kontakt">
          <?= $icon('case', 'ic ic--lg') ?>
          <strong>Für Kunden</strong>
          <span>Projekt anfragen <?= $icon('arrow') ?></span>
        </a>
        <a class="gcard reveal" href="/#ueber">
          <?= $icon('cv', 'ic ic--lg') ?>
          <strong>Für Recruiter</strong>
          <span>Lebenslauf &amp; Skills <?= $icon('arrow') ?></span>
        </a>
      </div>
    </div>
    <figure class="hero__visual">
      <picture>
        <source type="image/webp" srcset="<?= e($v('hero-laptop.webp')) ?>">
        <img src="<?= e($v('hero-laptop.jpg')) ?>" alt="Laptop mit dem eierMeier-Webshop, schwebend im blauen Licht" width="1040" height="752" fetchpriority="high">
      </picture>
      <figcaption>KI-Mockup (Higgsfield) mit echtem Projekt: eierMeier Webshop</figcaption>
    </figure>
  </section>

  <section class="work" id="arbeiten" aria-labelledby="work-title">
    <p class="eyebrow reveal">Portfolio</p>
    <h2 id="work-title" class="reveal">Ausgewählte Arbeiten.</h2>
    <p class="work__lead reveal">Eine Auswahl an Projekten aus Web, Print und Kampagnen, konzipiert, gestaltet und technisch umgesetzt.</p>
    <div class="tiles">
      <?php foreach ($tiles as $t): ?>
      <a class="tile reveal" href="/#projekte">
        <div class="tile__img">
          <picture>
            <source type="image/webp" srcset="<?= e($t['webp']) ?>">
            <img src="<?= e($t['jpg']) ?>" alt="<?= e($t['title']) ?>" loading="lazy" decoding="async" width="900" height="540">
          </picture>
          <span class="tile__note"><?= e($t['note']) ?></span>
        </div>
        <div class="tile__bar">
          <?= $icon($t['icon'], 'ic ic--md') ?>
          <span class="tile__txt"><strong><?= e($t['label']) ?></strong><small><?= e($t['meta']) ?></small></span>
          <span class="tile__go"><?= $icon('arrow') ?></span>
        </div>
      </a>
      <?php endforeach; ?>
    </div>
  </section>
</main>

<footer class="foot">
  <div class="foot__row">
    <p><strong>Idee 1 · Cinematic Dark</strong><br>Umsetzung der Stilvorschau A vom 9.12.2026. Variante zum Vergleich, nicht die Hauptvariante.</p>
    <p class="foot__links">
      <a href="/">Zur Hauptvariante</a>
      <a href="/ideen/">Alle Ideen</a>
      <a href="mailto:<?= e($mail) ?>"><?= e($mail) ?></a>
    </p>
  </div>
</footer>

<div class="envbadge" aria-hidden="true">TEST · Idee 1 · nicht öffentlich</div>

<script>
  // Sanftes Einblenden beim Scrollen, respektiert «Bewegung reduzieren».
  (function () {
    var els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach(function (el) { el.classList.add('is-in'); }); return;
    }
    document.documentElement.classList.add('js');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el, i) { el.style.transitionDelay = (i % 6) * 70 + 'ms'; io.observe(el); });
  })();
</script>
</body>
</html>
