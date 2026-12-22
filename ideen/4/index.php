<?php
/**
 * Idee 4 · «Bento Showcase»
 * Umsetzung der Stilvorschau C (Higgsfield, 9.12.2026, Job b8c738f3) als lauffähige Seite.
 * Abweichungen zur Vorschau, weil dort Unbelegtes stand: «6+ Jahre» ist Platzhalter,
 * «Offerte in 24h» und «CV als PDF» sind durch belegbare Wege ersetzt (kein CV auf der Seite).
 * Bilder: KI-Mockups aus echten Arbeiten (Moodboard 9.12.), geteilt mit Idee 1.
 */
declare(strict_types=1);
require __DIR__ . '/../../app/bootstrap.php';

$c = content();
$mail = $c['kontakt']['email'] ?? 'adam@dolinsky.ch';
$img = static fn(string $f): string => '/ideen/1/img/' . $f . '?v=' . (string)@filemtime(__DIR__ . '/../1/img/' . $f);
$ver = static fn(string $f): string => $f . '?v=' . (string)@filemtime(__DIR__ . '/' . $f);

$icons = [
    'arrow-ne' => '<path d="M7 17 17 7M8 7h9v9"/>',
    'arrow'    => '<path d="M5 12h14M13 6l6 6-6 6"/>',
    'cap'      => '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',
    'gear'     => '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
    'send'     => '<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',
    'cv'       => '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><circle cx="12" cy="12" r="2"/><path d="M8.5 18c.6-1.7 2-2.5 3.5-2.5s2.9.8 3.5 2.5"/>',
    'screen'   => '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',
    'play'     => '<path d="M7 4v16l13-8z"/>',
    'layers'   => '<path d="M12 3 2 8l10 5 10-5z"/><path d="m2 12 10 5 10-5"/>',
    'spark'    => '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
    'flow'     => '<circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M7 6h10M6 8l5 8M18 8l-5 8"/>',
];
$icon = static fn(string $n, string $cls = 'ic'): string => '<svg class="' . $cls . '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' . $icons[$n] . '</svg>';

$chips = [
    ['screen', 'Web & Webshops'],
    ['layers', 'Design & Print'],
    ['play',   'Live & Video'],
    ['spark',  'KI-Orchestrierung'],
    ['flow',   'Prozesse'],
];
?>
<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Idee 4 · Bento Showcase · dolinsky.ch</title>
  <meta name="robots" content="noindex, nofollow, noarchive">
  <meta name="theme-color" content="#16191D">
  <link rel="icon" href="/assets/img/brand/ad_logo.svg" type="image/svg+xml">
  <link rel="preload" href="/assets/fonts/InterTight-var.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="<?= e($ver('style.css')) ?>">
</head>
<body>
<a class="skip" href="#main">Zum Inhalt springen</a>

<svg class="glow" viewBox="0 0 600 400" preserveAspectRatio="none" aria-hidden="true">
  <defs>
    <linearGradient id="gl" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0" stop-color="#7FC8E8" stop-opacity="0"/>
      <stop offset=".55" stop-color="#7FC8E8" stop-opacity=".9"/>
      <stop offset="1" stop-color="#7FC8E8" stop-opacity=".15"/>
    </linearGradient>
    <filter id="bl"><feGaussianBlur stdDeviation="6"/></filter>
  </defs>
  <path d="M120 380 C 300 360, 360 240, 420 160 S 540 40, 600 20" stroke="url(#gl)" stroke-width="10" fill="none" filter="url(#bl)"/>
  <path d="M120 380 C 300 360, 360 240, 420 160 S 540 40, 600 20" stroke="url(#gl)" stroke-width="2" fill="none"/>
</svg>

<header class="nav">
  <a class="nav__logo" href="/ideen/4/" aria-label="Idee 4, Start"><img src="/assets/img/brand/ad_logo.svg" alt="" width="44" height="35"></a>
  <nav aria-label="Hauptnavigation">
    <ul>
      <li><a href="#arbeiten">Projekte</a></li>
      <li><a href="/#kompetenzen">Leistungen</a></li>
      <li><a href="/#ueber">Über mich</a></li>
    </ul>
  </nav>
  <a class="nav__cta" href="/#kontakt">Kontakt</a>
</header>

<main id="main">
  <section class="intro" aria-labelledby="t">
    <h1 id="t" class="reveal">Ich gestalte Marken,<br><span>die man sieht.</span></h1>
    <span class="rule reveal" aria-hidden="true"></span>
    <p class="reveal">Mediamatiker EFZ aus Bern, für wirkungsvolle Kommunikation in Web, Print und Bewegtbild.</p>
  </section>

  <section class="bento" id="arbeiten" aria-label="Ausgewählte Arbeiten und Profil">
    <a class="cell cell--wide cell--img reveal" href="/#projekte">
      <picture>
        <source type="image/webp" srcset="<?= e($img('kampagne-fors.webp')) ?>">
        <img src="<?= e($img('kampagne-fors.jpg')) ?>" alt="FORS-Plakat «Prävention von Milchfieber» auf einer Werbefläche bei Nacht" width="1000" height="560" loading="eager">
      </picture>
      <span class="pill">Kampagne</span>
      <span class="cap">FORS · Plakat (Inhouse) · KI-Mockup aus echter Arbeit</span>
      <span class="go"><?= $icon('arrow-ne') ?></span>
    </a>

    <a class="cell cell--print cell--img reveal" href="/#projekte">
      <picture>
        <source type="image/webp" srcset="<?= e($img('print-eiermeier.webp')) ?>">
        <img src="<?= e($img('print-eiermeier.jpg')) ?>" alt="eierMeier Flyer, Visitenkarten und Farbfächer" width="1000" height="560" loading="lazy">
      </picture>
      <span class="pill">Print</span>
      <span class="cap">eierMeier · Flyer, Visitenkarten · KI-Mockup aus echter Arbeit</span>
      <span class="go"><?= $icon('arrow-ne') ?></span>
    </a>

    <div class="cell cell--stat reveal">
      <svg class="spark" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4v8M30 8l-5 6M34 18h-8" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>
      <strong class="big">X+</strong>
      <span>Jahre Erfahrung</span>
      <em class="ph">Platzhalter, Zahl folgt</em>
    </div>

    <div class="cell cell--edu reveal">
      <?= $icon('cap', 'ic ic--xl') ?>
      <span>Mediamatiker EFZ<br>mit Berufsmatur</span>
    </div>

    <div class="cell cell--focus reveal">
      <h2><?= $icon('gear', 'ic ic--md') ?> Meine Schwerpunkte</h2>
      <ul>
        <?php foreach ($chips as [$i, $l]): ?>
        <li><?= $icon($i) ?> <?= e($l) ?></li>
        <?php endforeach; ?>
      </ul>
    </div>

    <a class="cell cell--cta reveal" href="/#kontakt">
      <?= $icon('send', 'ic ic--xl') ?>
      <span>Für Kunden:<br><strong>Projekt anfragen <?= $icon('arrow') ?></strong></span>
    </a>

    <a class="cell cell--hr reveal" href="/#ueber">
      <?= $icon('cv', 'ic ic--xl') ?>
      <span>Für Recruiter:<br><strong>Werdegang &amp; Skills <?= $icon('arrow') ?></strong></span>
    </a>
  </section>
</main>

<footer class="foot">
  <p><strong>Idee 4 · Bento Showcase</strong><br>Umsetzung der Stilvorschau C vom 9.12.2026. Unbelegte Angaben der Vorschau sind ersetzt oder als Platzhalter markiert.</p>
  <p class="foot__links">
    <a href="/">Zur Hauptvariante</a>
    <a href="/ideen/">Alle Ideen</a>
    <a href="mailto:<?= e($mail) ?>"><?= e($mail) ?></a>
  </p>
</footer>

<div class="envbadge" aria-hidden="true">TEST · Idee 4 · nicht öffentlich</div>

<script>
  (function () {
    var els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach(function (el) { el.classList.add('is-in'); }); return;
    }
    document.documentElement.classList.add('js');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (el, i) { el.style.transitionDelay = (i % 5) * 70 + 'ms'; io.observe(el); });
  })();
</script>
</body>
</html>
