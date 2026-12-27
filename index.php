<?php
require __DIR__ . '/app/bootstrap.php';

partial('head');
partial('header', ['home' => true]);
?>
<main id="main">
<?php
section('hero');
section('profil');
section('kompetenzen');
section('projekte');
section('ueber');
section('kontakt');
?>
</main>
<?php partial('footer', ['home' => true]);
