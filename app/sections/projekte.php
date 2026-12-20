<?php /** @var array $c */ $pr = $c['projekte']; [$cot, $ps] = $pr['featured']; $env = site_env(); ?>
<section class="section projekte" id="projekte" data-section="04" aria-labelledby="proj-title">
  <div class="wrap">
    <header class="section__head">
      <span class="section__no">04</span>
      <h2 class="section__title" id="proj-title"><?= e($pr['title']) ?></h2>
    </header>

    <article class="grid case case--cot reveal" aria-labelledby="case-cot">
      <div class="case__text">
        <p class="kicker"><?= e($cot['kicker']) ?></p>
        <h3 class="case__title" id="case-cot"><?= e($cot['title']) ?></h3>
        <p class="case__claim"><?= e($cot['claim']) ?></p>
        <p><?= e($cot['text']) ?></p>
      </div>
      <div class="case__visual morph" data-morph data-state="0">
        <div class="morph__stage" aria-hidden="true">
          <div class="morph__layer morph__sheet">
<?php $sheet = [
  ['Datum', 'Route', 'Kategorie', 'CHF', 'Status'],
  ['03.01.', 'BRN – ZRH', 'Bahn', '58.00', 'bezahlt'],
  ['12.01.', 'ZRH – LIS', 'Flug', '214.50', 'bezahlt'],
  ['12.01.', 'Lissabon', 'Hotel', '386.00', 'offen'],
  ['18.01.', 'LIS – OPO', 'Bahn', '32.40', 'offen'],
  ['20.01.', 'OPO – ZRH', 'Flug', '178.90', 'geplant'],
  ['', '', 'Total', "870.80", ''],
]; ?>
<?php for ($r = 0; $r < 7; $r++): ?>
            <div class="sheet-row<?= $r === 0 ? ' sheet-row--head' : '' ?>">
<?php for ($col = 0; $col < 5; $col++): ?>
              <span><?= e($sheet[$r][$col]) ?></span>
<?php endfor; ?>
            </div>
<?php endfor; ?>
          </div>
          <div class="morph__layer morph__wire">
            <span class="w w--nav"></span><span class="w w--title"></span>
            <span class="w w--card"></span><span class="w w--card"></span><span class="w w--card"></span>
            <span class="w w--chart"></span><span class="w w--list"></span>
          </div>
          <div class="morph__layer morph__ui">
            <div class="ui-nav"><b>CoT</b><i></i><i></i><i></i></div>
            <div class="ui-kpis"><span><small>Reisen</small><b>12</b></span><span><small>Budget</small><b>84 %</b></span><span><small>Offen</small><b>3</b></span></div>
            <div class="ui-chart"><?php foreach ([38, 52, 44, 70, 61, 82, 58, 90] as $hgt): ?><i style="--h:<?= $hgt ?>%"></i><?php endforeach; ?></div>
            <div class="ui-list"><i></i><i></i><i></i></div>
            <span class="ui-badge">Alpha</span>
          </div>
        </div>
        <div class="morph__steps" role="tablist" aria-label="Entwicklungsschritte CoT App">
<?php foreach ($cot['steps'] as $i => $s): ?>
          <button type="button" role="tab" aria-selected="<?= $i === 0 ? 'true' : 'false' ?>" data-morph-step="<?= $i ?>"><span><?= sprintf('%02d', $i + 1) ?></span> <?= e($s) ?></button>
<?php endforeach; ?>
        </div>
        <p class="note">Darstellung mit Demo-Daten</p>
      </div>
    </article>

    <article class="grid case case--ps reveal" aria-labelledby="case-ps">
      <div class="case__text">
        <p class="kicker"><?= e($ps['kicker']) ?></p>
        <h3 class="case__title" id="case-ps"><?= e($ps['title']) ?></h3>
        <p class="case__claim"><?= e($ps['claim']) ?></p>
        <p><?= e($ps['text']) ?></p>
        <ul class="chips">
<?php foreach ($ps['facts'] as $f): ?>
          <li><?= e($f) ?></li>
<?php endforeach; ?>
        </ul>
      </div>
      <div class="case__visual pipeline" aria-label="Umgebungen der Power Site">
<?php foreach (['dev' => ['DEV', 'Entwicklung mit KI-Werkzeugen'], 'test' => ['TEST', 'staging.dolinsky.ch, geschützt'], 'prod' => ['PROD', 'dolinsky.ch, öffentlich']] as $key => [$label, $desc]): ?>
        <div class="pipeline__stage<?= $key === $env ? ' is-here' : '' ?>">
          <b><?= $label ?></b><span><?= e($desc) ?></span>
<?php if ($key === $env): ?><em>Du bist hier</em><?php endif; ?>
        </div>
<?php endforeach; ?>
      </div>
    </article>

    <div class="index" data-index>
      <h3 class="index__title">Weitere Projekte</h3>
      <ol class="index__list">
<?php foreach ($pr['index'] as $i => $p): ?>
        <li class="index__row reveal"<?= $p['image'] ? ' data-preview="' . e($p['image']) . '"' : '' ?>>
          <span class="index__no"><?= sprintf('%02d', $i + 1) ?></span>
          <span class="index__name"><?= e($p['title']) ?></span>
          <span class="index__cat"><?= e($p['cat']) ?></span>
          <span class="index__meta"><?= e($p['meta']) ?><?php if ($p['note']): ?> <span class="tag tag--muted"><?= e($p['note']) ?></span><?php endif; ?></span>
<?php if ($p['image']): ?>
          <span class="index__thumb" aria-hidden="true"><?= picture($p['image'], '', '360px') ?></span>
<?php endif; ?>
        </li>
<?php endforeach; ?>
      </ol>
    </div>
  </div>
</section>
