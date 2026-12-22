<?php /** @var array $c */ $pr = $c['projekte']; [$cot, $ps] = $pr['featured']; $env = site_env(); ?>
<section class="section projekte" id="projekte" data-section="04" aria-labelledby="proj-title">
  <div class="wrap">
   <div class="snap-panel" data-slide>
    <header class="section__head">
      <span class="section__no">04</span>
      <h2 class="section__title" id="proj-title"><?= e($pr['title']) ?></h2>
    </header>

    <div class="snap-body">
    <article class="case case--cot" aria-labelledby="case-cot">
      <div class="grid case__intro reveal">
        <div class="case__text">
          <p class="kicker"><?= e($cot['kicker']) ?></p>
          <h3 class="case__title" id="case-cot"><?= e($cot['title']) ?></h3>
          <p class="case__claim"><?= e($cot['claim']) ?></p>
          <p><?= e($cot['text']) ?></p>
          <a class="more-link" href="/projekte/cot-app/">Fallstudie lesen <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </article>
    </div>
   </div>
    <div class="case case--cot">
      <div class="scrolly" data-scrolly>
        <div class="scrolly__stage">
          <div class="morph" data-morph data-state="0">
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
            <ol class="scrolly__dots" aria-hidden="true"><?php foreach ($cot['steps'] as $i => $s): ?><li data-dot="<?= $i ?>"><?= e($s) ?></li><?php endforeach; ?></ol>
            <p class="note">Darstellung mit Demo-Daten</p>
          </div>
        </div>
        <ol class="scrolly__steps">
<?php foreach ($cot['story'] as $i => $st): ?>
          <li class="scrolly__step" data-step="<?= $i ?>">
            <span class="kicker"><?= sprintf('%02d', $i + 1) ?> · <?= e($st['tag']) ?></span>
            <h4 class="h3"><?= e($st['title']) ?></h4>
            <p><?= e($st['text']) ?></p>
          </li>
<?php endforeach; ?>
        </ol>
      </div>

<?php $x = $cot['explode']; ?>
      <div class="explode reveal snap-panel snap-panel--solo" data-slide data-pin="90" data-pin-name="explode" data-explode>
        <div class="explode__text">
          <h4 class="h3"><?= e($x['title']) ?></h4>
          <p><?= e($x['lead']) ?></p>
          <label class="explode__range">
            <span>Zusammen</span>
            <input type="range" min="0" max="100" value="0" data-explode-range aria-label="App in Module zerlegen">
            <span>Zerlegt</span>
          </label>
          <div class="explode__mods" role="group" aria-label="Module">
<?php foreach ($x['modules'] as $mi => $m): ?>
            <button type="button" data-mod-btn="<?= e($m['id']) ?>" aria-pressed="false"><?= e($m['n']) ?></button>
<?php endforeach; ?>
          </div>
          <div class="explode__detail" aria-live="polite" data-mod-detail>
<?php foreach ($x['modules'] as $m): ?>
            <div data-mod-info="<?= e($m['id']) ?>" hidden>
              <b><?= e($m['n']) ?></b>
              <p><?= e($m['d']) ?></p>
              <ul><?php foreach ($m['demo'] as $dl): ?><li><?= e($dl) ?></li><?php endforeach; ?></ul>
            </div>
<?php endforeach; ?>
          </div>
          <p class="note"><?= e($x['note']) ?></p>
        </div>
        <div class="explode__stage" aria-hidden="true">
          <div class="explode__stack">
<?php foreach (array_reverse($x['modules'], true) as $mi => $m): ?>
            <div class="layer" data-layer="<?= e($m['id']) ?>" style="--i:<?= $mi ?>">
              <span class="layer__name"><?= e($m['n']) ?></span>
              <span class="layer__ui layer__ui--<?= e($m['id']) ?>"><?php foreach ($m['demo'] as $di => $dl): if ($di > 2) break; ?><i><?= e($dl) ?></i><?php endforeach; ?></span>
            </div>
<?php endforeach; ?>
          </div>
        </div>
      </div>
    </div>

    <article class="grid case case--ps reveal snap-panel snap-panel--solo snap-panel--grid" data-slide aria-labelledby="case-ps">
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

    <div class="index" data-index data-slide>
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
      <a class="more-link" href="/projekte/">Alle Projekte und Fallstudien <span aria-hidden="true">→</span></a>
    </div>
  </div>
</section>
