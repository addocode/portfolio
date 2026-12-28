<?php /** Alpenfoto in Ebenen (Oeschinensee, eigenes Foto): $titel, $pfad, $ton = tag|blau
 *  Der Titel steht zwischen Himmel und Bergkette. Beim Scrollen wandern die Ebenen verschieden schnell (alpen.js). */
$ebene = static function (string $n, int $h): string {
    $b = '/assets/img/alpen/' . $n;
    return '<img class="alp__e alp__e--' . $n . '" data-alp-e="' . $n . '" src="' . $b . '-1877.webp" srcset="' . $b . '-960.webp 960w, ' . $b . '-1877.webp 1877w"'
        . ' sizes="(min-width: 700px) 100vw, 960px" width="1877" height="' . $h . '" alt="" decoding="async"' . ($n === 'himmel' ? ' fetchpriority="high"' : '') . '>';
};
?>
<header class="alp alp--<?= e($ton ?? 'tag') ?>" data-alp data-aura-ebenen style="--n:<?= mb_strlen($titel) ?>">
  <?= $ebene('himmel', 560) ?>

  <span class="alp__ton" aria-hidden="true"></span>
  <h1 class="alp__titel" data-alp-e="titel"><?= e($titel) ?></h1>
  <?= $ebene('kette', 520) ?>

  <?= $ebene('flanke', 730) ?>

  <?= $ebene('ufer', 900) ?>

  <span class="alp__dunst" aria-hidden="true"></span>
  <div class="wrap alp__pfad"><p class="crumbs"><a href="/">Start</a> <span aria-hidden="true">/</span> <?= e($pfad) ?></p></div>
  <p class="wrap alp__ort">Oeschinensee, eigenes Foto</p>
</header>
