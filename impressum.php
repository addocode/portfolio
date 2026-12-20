<?php
require __DIR__ . '/app/bootstrap.php';
partial('head', ['title' => 'Impressum · Adam Dolinsky', 'bodyClass' => 'page-legal']);
partial('header', ['home' => false]);
?>
<main id="main" class="legal">
  <div class="wrap">
    <h1>Impressum</h1>
    <div class="legal__body">
      <h2>Anbieter und verantwortliche Stelle</h2>
      <p>Adam Dolinsky<br>Bern, Schweiz<br>E-Mail: <a href="mailto:adam@dolinsky.ch">adam@dolinsky.ch</a></p>
      <h2>Haftungsausschluss</h2>
      <p>Die Inhalte dieser Website werden mit grösstmöglicher Sorgfalt erstellt. Dennoch wird keine Gewähr für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte übernommen.</p>
      <h2>Haftung für Links</h2>
      <p>Diese Website kann Links zu externen Websites Dritter enthalten. Auf deren Inhalte besteht kein Einfluss, weshalb für diese fremden Inhalte keine Gewähr übernommen wird.</p>
      <h2>Urheberrechte</h2>
      <p>Die auf dieser Website veröffentlichten Inhalte und Werke (insbesondere Texte, Bilder, Grafiken und Design) unterliegen dem Urheberrecht. Eine Verwendung ausserhalb der gesetzlichen Grenzen bedarf der vorherigen schriftlichen Zustimmung.</p>
      <p><a href="/">Zur Startseite</a></p>
    </div>
  </div>
</main>
<?php partial('footer');
