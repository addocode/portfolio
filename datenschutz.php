<?php
require __DIR__ . '/app/bootstrap.php';
partial('head', ['title' => 'Datenschutz · Adam Dolinsky', 'bodyClass' => 'page-legal']);
partial('header', ['home' => false]);
?>
<main id="main" class="legal">
  <div class="wrap">
    <h1>Datenschutz</h1>
    <div class="legal__body">
      <p class="legal__draft">Entwurf für den Prototyp. Vor der Veröffentlichung auf dolinsky.ch rechtlich prüfen und an die finale Technik anpassen.</p>
      <h2>1. Verantwortliche Stelle</h2>
      <p>Adam Dolinsky, Bern, Schweiz, <a href="mailto:adam@dolinsky.ch">adam@dolinsky.ch</a></p>
      <h2>2. Kontaktaufnahme</h2>
      <p>Wenn Sie mich per E-Mail kontaktieren, bearbeite ich Ihre Angaben (Name, E-Mail-Adresse, Inhalt der Nachricht) nur zur Beantwortung Ihrer Anfrage.</p>
      <h2>3. Hosting und Server-Protokolle</h2>
      <p>Der Hosting-Anbieter speichert technische Zugriffsdaten (zum Beispiel IP-Adresse, Zeitpunkt, Browsertyp). Diese dienen ausschliesslich der Bereitstellung und Sicherheit der Website.</p>
      <h2>4. Keine Cookies, keine Webanalyse, keine Drittanbieter</h2>
      <p>Diese Version setzt keine Cookies, verwendet keine Webanalyse und lädt keine Inhalte von Drittanbietern. Schriften und Medien werden vom eigenen Server geladen.</p>
      <h2>5. Ihre Rechte</h2>
      <p>Sie haben das Recht auf Auskunft, Berichtigung und Löschung Ihrer personenbezogenen Daten. Wenden Sie sich dafür an die oben genannte E-Mail-Adresse.</p>
      <p><a href="/">Zur Startseite</a></p>
    </div>
  </div>
</main>
<?php partial('footer');
