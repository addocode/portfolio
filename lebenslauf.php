<?php
require __DIR__ . '/app/bootstrap.php';
$c = content(); $lv = $c['lebenslauf']; 
// Zeitplan: Jahre auf 0 bis 1 abbilden
$J0 = 2017; $J1 = 2028; $heute = (float) date('Y') + ((int) date('n') - 1 + (int) date('j') / 31) / 12;
$x = static fn(float $j): float => round(($j - $J0) / ($J1 - $J0), 5);
$komp = $c['kompetenzen']; $peaks = $komp['relief']['peaks'];
$tools = [];
foreach ($peaks as $p) { foreach ($p['skills'] as $s) { $tools[$s] = true; } }
partial('head', ['title' => 'Lebenslauf · Adam Dolinsky', 'bodyClass' => 'page-sub']);
partial('header', ['home' => false]);
?>
<main id="main" class="sub cv">
<?php partial('alpen', ['titel' => $lv['title'], 'pfad' => $lv['title'], 'ton' => 'tag']); ?>
  <div class="wrap">
    <div class="cv__auftakt">
      <p class="sub__lead"><?= e($lv['lead']) ?></p>
      <ol class="cv__weg" aria-label="Entwicklung">
<?php foreach ($lv['weg'] as $w): ?>
        <li><b><?= e($w['t']) ?></b><span><?= e($w['y']) ?></span></li>
<?php endforeach; ?>
      </ol>
    </div>

    <section class="plan" aria-labelledby="cv-plan">
      <div class="plan__kopf">
        <h2 class="index__title" id="cv-plan">Was parallel lief</h2>
        <ul class="plan__legende"><?php foreach ($lv['arten'] as $k => $t): ?><li class="art art--<?= e($k) ?>"><?= e($t) ?></li><?php endforeach; ?></ul>
      </div>
      <div class="plan__feld reveal">
        <div class="plan__achse" aria-hidden="true"><?php for ($j = $J0; $j < $J1; $j++): ?><span style="--x:<?= $x($j) ?>"><?= $j ?></span><?php endfor; ?><i class="plan__heute" style="--x:<?= $x($heute) ?>"><em>heute</em></i></div>
        <ol class="plan__zeilen">
<?php foreach ($lv['plan'] as $zi => $z): ?>
          <li class="plan__zeile art--<?= e($z['art']) ?>" style="--i:<?= $zi ?>">
            <span class="plan__name"><b><?= e($z['n']) ?></b><small><span class="visually-hidden"><?= e($lv['arten'][$z['art']]) ?>, </span><?= e($z['when']) ?></small></span>
            <span class="plan__spur" aria-hidden="true">
<?php foreach ($z['b'] as $b): $bis = $b[1] ?? $heute; ?>
              <i class="plan__b<?= $b[1] === null ? ' is-offen' : '' ?>" style="--x:<?= $x($b[0]) ?>;--w:<?= round($x($bis) - $x($b[0]), 5) ?>"></i>
<?php if (isset($b[2])): ?>
              <i class="plan__b plan__b--soll" style="--x:<?= $x($heute) ?>;--w:<?= round($x($b[2]) - $x($heute), 5) ?>"></i>
<?php endif; endforeach; ?>
            </span>
          </li>
<?php endforeach; ?>
        </ol>
      </div>
    </section>

    <section class="cv__line" aria-labelledby="cv-stationen">
      <h2 class="index__title" id="cv-stationen">Stationen</h2>
      <ol class="cv__list">
<?php foreach ($lv['stationen'] as $s): ?>
        <li class="cv__item art--<?= e($s['art']) ?><?= empty($s['now']) ? '' : ' is-now' ?> reveal">
          <div class="cv__when"><p><?= e($s['when']) ?></p><span class="art art--<?= e($s['art']) ?>"><?= e($lv['arten'][$s['art']]) ?></span></div>
          <div class="cv__body">
            <h3><?= e($s['n']) ?></h3>
            <p class="cv__org"><?= e($s['org']) ?></p>
            <p><?= e($s['text']) ?></p>
<?php foreach ($s['sub'] ?? [] as $u): ?>
            <div class="cv__sub"><p><b><?= e($u['n']) ?></b> <span><?= e($u['when']) ?></span></p><p><?= e($u['text']) ?></p></div>
<?php endforeach; ?>
          </div>
<?php if (!empty($s['img'])): ?>
          <a class="cv__img" href="<?= e($s['href']) ?>"><?= picture($s['img'], 'Arbeitsprobe ' . $s['org'], '240px') ?><span>Fallstudie ansehen <span aria-hidden="true">→</span></span></a>
<?php endif; ?>
        </li>
<?php endforeach; ?>
      </ol>
    </section>

    <section class="cv__skills" aria-labelledby="cv-komp">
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
<?php partial('footer', ['alpen' => true]);
