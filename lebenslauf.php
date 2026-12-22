<?php
require __DIR__ . '/app/bootstrap.php';
$c = content(); $lv = $c['lebenslauf']; $st = $c['ueber']['diorama']['stations'];
$komp = $c['kompetenzen']; $peaks = $komp['relief']['peaks'];
$tools = [];
foreach ($peaks as $p) { foreach ($p['skills'] as $s) { $tools[$s] = true; } }
partial('head', ['title' => 'Lebenslauf · Adam Dolinsky', 'bodyClass' => 'page-sub']);
partial('header', ['home' => false]);
?>
<main id="main" class="sub cv">
  <div class="wrap">
    <header class="sub__hero snap-panel">
      <p class="crumbs"><a href="/">Start</a> <span aria-hidden="true">/</span> Lebenslauf</p>
      <div class="snap-body">
        <h1 class="sub__title"><?= e($lv['title']) ?></h1>
        <p class="sub__lead"><?= e($lv['lead']) ?></p>
        <dl class="facts">
<?php foreach ($c['profil']['facts'] as $f): ?>
          <div class="facts__item"><dt><?= e($f['k']) ?></dt><dd><?= e($f['v']) ?><?php if (!empty($f['status'])): ?> <span class="tag"><?= e($f['status']) ?></span><?php endif; ?></dd></div>
<?php endforeach; ?>
        </dl>
      </div>
    </header>

    <section class="cv__line snap-start" aria-labelledby="cv-stationen">
      <h2 class="index__title" id="cv-stationen">Stationen</h2>
      <ol class="cv__list">
<?php foreach (array_reverse($st) as $s): ?>
        <li class="cv__item reveal">
          <p class="cv__when"><?= e($s['when']) ?><?php if ($s['ph']): ?> <span class="tag tag--muted">Platzhalter</span><?php endif; ?></p>
          <div class="cv__body">
            <h3><?= e($s['n']) ?></h3>
            <p><?= e($s['task']) ?></p>
            <p class="cv__own"><b>Eigener Beitrag:</b> <?= e($s['own']) ?></p>
            <p class="cv__proof">Beleg: <?= e($s['proof']) ?></p>
          </div>
<?php if (!empty($s['img'])): ?>
          <figure class="cv__img"><?= picture($s['img'], $s['proof'], '240px') ?></figure>
<?php endif; ?>
        </li>
<?php endforeach; ?>
      </ol>
    </section>

    <section class="cv__skills snap-panel snap-panel--solo" aria-labelledby="cv-komp">
      <h2 class="index__title" id="cv-komp">Kompetenzen nach Belegstand</h2>
      <ul class="cv__bars">
<?php foreach ($peaks as $p): $it = $komp['items'][$p['komp']]; ?>
        <li class="reveal"><span class="cv__bname"><?= e($it['title']) ?></span><span class="cv__bar" aria-label="Belegstand <?= $p['h'] ?> von 9"><i style="--w:<?= round($p['h'] / 9, 3) ?>"></i></span><span class="cv__bval"><?= $p['h'] ?>/9</span></li>
<?php endforeach; ?>
      </ul>
      <p class="note"><?= e($komp['relief']['note']) ?></p>
      <p class="relief__label">Werkzeuge und Methoden</p>
      <ul class="chips chips--sm"><?php foreach (array_keys($tools) as $t): ?><li><?= e($t) ?></li><?php endforeach; ?></ul>
      <p class="cv__pdf"><span class="tag tag--muted"><?= e($lv['pdf']) ?></span></p>
    </section>
<?php partial('subcta'); ?>
  </div>
</main>
<?php partial('footer');
