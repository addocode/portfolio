<?php
require_once __DIR__ . '/app/bootstrap.php';
http_response_code(404);
partial('head', ['title' => 'Endstation · Adam Dolinsky', 'bodyClass' => 'page-404']);
partial('header', ['home' => false]);
?>
<main id="main" class="nz">
  <canvas class="nz__bild" data-nachtzug width="320" height="150" aria-hidden="true"></canvas>
  <div class="wrap nz__text">
    <p class="nz__no">404</p>
    <h1>Endstation. Hier hält kein Zug.</h1>
    <p>Diese Seite gibt es nicht oder nicht mehr. Der nächste Anschluss fährt gleich.</p>
    <p class="nz__links"><a class="btn" href="/">Zur Startseite <span class="arrow" aria-hidden="true">→</span></a> <a class="btn btn--ghost" href="/projekte/">Projekte</a> <a class="btn btn--ghost" href="/lebenslauf">Lebenslauf</a></p>
  </div>
</main>
<script src="<?= e(asset('assets/js/nachtzug.js')) ?>" defer></script>
<?php partial('footer');
