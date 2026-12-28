<?php /** @var array $c */ $pr = $c['projekte']; [$cot, $ps] = $pr['featured']; $env = site_env(); ?>
<section class="section projekte" id="projekte" data-section="04" aria-labelledby="proj-title">
  <div class="wrap">
<?php $pk = $pr['punkte']; ?>
   <div class="snap-panel punkte" data-slide data-tone="dark" data-pin="90" data-stops="2" data-ride="1500" data-pin-name="punkte" data-punkte data-stufe="0">
    <header class="section__head">
      <span class="section__no">04</span>
      <h2 class="section__title" id="proj-title"><?= e($pr['title']) ?></h2>
    </header>
    <div class="snap-body punkte__feld" data-punkte-feld>
      <canvas aria-hidden="true"></canvas>
      <ul class="punkte__liste">
<?php foreach ($pk['items'] as $it): ?>
        <li data-punkte-p="<?= e($it['m']) ?>"><a href="<?= e($it['href']) ?>"><?= e($it['n']) ?></a></li>
<?php endforeach; ?>
      </ul>
      <div class="punkte__satz">
        <p class="punkte__titel"><?= nl2br(e(str_replace('. ', ".
", $pk['title']))) ?></p>
        <p><?= e($pk['text']) ?></p>
      </div>
    </div>
   </div>

   <div class="snap-panel" data-slide data-tone="blue">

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
<?php
  $demoRows = [
    ['BRN – ZRH', 'Bahn', 58.00, true], ['ZRH – LIS', 'Flug', 214.50, true], ['Lissabon', 'Hotel', 386.00, false],
    ['LIS – OPO', 'Bahn', 32.40, false], ['OPO – ZRH', 'Flug', 178.90, false],
  ];
  $demoAdd = [['Taxi', 'Andere', 28.00], ['Museum', 'Andere', 15.00], ['Hotelnacht', 'Hotel', 129.00]];
?>
        <div class="cotdemo" data-cotdemo>
          <p class="cotdemo__hint"><b>Probier es aus</b> Demo mit Beispieldaten</p>
          <div class="cotdemo__phone">
            <div class="cd-bar"><b>CoT</b><span>Wallet</span><span class="cd-alpha">Alpha</span></div>
            <div class="cd-trip">
              <div class="cd-row"><span><small>Reise</small><b>Lissabon · Januar</b></span><span class="cd-right"><small>Budget</small><output data-cd-budget-out>CHF 1'000.00</output></span></div>
              <input type="range" min="600" max="1600" step="50" value="1000" data-cd-budget aria-label="Budget der Reise in Franken">
              <div class="cd-meter"><i data-cd-meter></i></div>
              <small class="cd-meter-txt" data-cd-meter-txt></small>
            </div>
            <ul class="cd-list" data-cd-list>
<?php foreach ($demoRows as $dr): ?>
              <li data-amt="<?= $dr[2] ?>" data-cat="<?= e($dr[1]) ?>"><label><input type="checkbox" data-cd-paid<?= $dr[3] ? ' checked' : '' ?>><span class="cd-n"><?= e($dr[0]) ?></span><em><?= e($dr[1]) ?></em></label><b><?= number_format($dr[2], 2, '.', "'") ?></b></li>
<?php endforeach; ?>
            </ul>
            <div class="cd-add" role="group" aria-label="Buchung hinzufügen">
<?php foreach ($demoAdd as $da): ?>
              <button type="button" data-cd-add data-n="<?= e($da[0]) ?>" data-c="<?= e($da[1]) ?>" data-a="<?= $da[2] ?>" aria-label="<?= e($da[0]) ?> hinzufügen"><span>+ <?= e($da[0]) ?></span><i aria-hidden="true"></i></button>
<?php endforeach; ?>
            </div>
            <div class="cd-wallet"><label><span>Punkte einlösen</span><output data-cd-pts-out>0</output></label><input type="range" min="0" max="20000" step="1000" value="0" data-cd-pts aria-label="Eingelöste Punkte"></div>
            <div class="cd-cats" data-cd-cats aria-hidden="true"></div>
            <dl class="cd-sum">
              <div><dt>Total</dt><dd data-cd-total></dd></div>
              <div><dt>Offen</dt><dd data-cd-open></dd></div>
              <div class="cd-cash"><dt>Bar nach Punkten</dt><dd data-cd-cash></dd></div>
            </dl>
          </div>
          <p class="cotdemo__note">Demo-Annahme: 1 Punkt = 1 Rappen. Keine echten Daten, nichts wird gespeichert.</p>
        </div>
      </div>
    </article>
    </div>
   </div>
    <div class="case case--cot">
      <div class="scrolly" data-scrolly>
        <div class="scrolly__stage">
          <div class="morph" data-morph data-state="0">
            <div class="morph__stage mx" aria-hidden="true">
<?php
  // Dieselben fünf Demo-Buchungen wandern durch alle vier Stufen: Tabelle, Wireframe, App, Alpha.
  $rows = [
    ['03.01.', 'BRN – ZRH', 'Bahn',  58.00,  'bezahlt'],
    ['12.01.', 'ZRH – LIS', 'Flug',  214.50, 'bezahlt'],
    ['12.01.', 'Lissabon',  'Hotel', 386.00, 'offen'],
    ['18.01.', 'LIS – OPO', 'Bahn',  32.40,  'offen'],
    ['20.01.', 'OPO – ZRH', 'Flug',  178.90, 'geplant'],
  ];
  $total = array_sum(array_column($rows, 3));
  $byCat = [];
  foreach ($rows as $rw) { $byCat[$rw[2]] = ($byCat[$rw[2]] ?? 0) + $rw[3]; }
  arsort($byCat); $maxCat = max($byCat);
  $chf = static fn(float $v): string => number_format($v, 2, '.', "'");
?>
              <div class="mx-xl"><span class="mx-xl__file">Reisen.xlsx</span><span class="mx-xl__fx">fx =SUMME(D2:D6)</span></div>
              <div class="mx-nav"><b>CoT</b><i></i><i></i><i></i></div>
              <div class="mx-row mx-row--head" style="--r:-1"><span>Datum</span><span>Route</span><span>Kategorie</span><span>CHF</span><span>Status</span></div>
<?php foreach ($rows as $ri => $rw): ?>
              <div class="mx-row" style="--r:<?= $ri ?>;--v:<?= round($rw[3] / max(array_column($rows, 3)), 3) ?>" data-cat="<?= e(strtolower($rw[2])) ?>" data-st="<?= e($rw[4]) ?>">
                <span class="mx-d"><?= e($rw[0]) ?></span><span class="mx-rt"><?= e($rw[1]) ?></span><span class="mx-cat"><?= e($rw[2]) ?></span><span class="mx-chf"><?= e($chf($rw[3])) ?></span><span class="mx-st"><?= e($rw[4]) ?></span><i class="mx-bar"></i>
              </div>
<?php endforeach; ?>
              <div class="mx-total"><small>Total Januar</small><b>CHF <?= e($chf($total)) ?></b></div>
              <div class="mx-chart">
<?php foreach ($byCat as $cat => $sum): ?>
                <span style="--h:<?= round($sum / $maxCat, 3) ?>" data-cat="<?= e(strtolower($cat)) ?>"><i></i><small><?= e($cat) ?></small></span>
<?php endforeach; ?>
              </div>
              <span class="mx-note mx-note--a">Zeile wird Karte</span>
              <span class="mx-note mx-note--b">Status als Chip</span>
              <span class="mx-note mx-note--c">Summe wird Kennzahl</span>
              <span class="mx-phone"></span>
              <span class="ui-badge">Alpha</span>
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
      <div class="explode reveal snap-panel snap-panel--solo" data-slide data-tone="dark" data-pin="90" data-pin-name="explode" data-explode>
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
          <div class="phone3d">
            <div class="pl pl--idee" data-layer="idee" style="--k:0">
              <span class="pl__sheet"><?php for ($r = 0; $r < 9; $r++): ?><i></i><?php endfor; ?></span>
            </div>
            <div class="pl pl--konzept" data-layer="konzept" style="--k:1">
              <span class="pl__wire"><i></i><i></i><i></i><i></i><i></i></span>
            </div>
            <div class="pl pl--module" data-layer="module" style="--k:2">
              <svg class="pl__links" viewBox="0 0 100 200" preserveAspectRatio="none"><path d="M30 46 L70 92 L30 138 L70 168"/></svg>
<?php foreach ($x['modules'] as $mi => $m): ?>
              <span class="pl__mod" data-mod-chip="<?= e($m['id']) ?>" style="--m:<?= $mi ?>"><?= e($m['n']) ?></span>
<?php endforeach; ?>
            </div>
            <div class="pl pl--ui" data-layer="ui" style="--k:3">
              <span class="pl__bar"><b>CoT</b><i></i></span>
              <span class="pl__card"><small>Reise</small><b>Lissabon · Januar</b><em><i style="--w:.84"></i></em><small>Budget 84 % verplant</small></span>
              <span class="pl__chart"><i style="--h:.45"></i><i style="--h:.38"></i><i style="--h:.17"></i></span>
              <span class="pl__rows"><i>ZRH – LIS · Flug</i><i>Lissabon · Hotel</i><i>LIS – OPO · Bahn</i></span>
            </div>
            <div class="pl pl--geraet" data-layer="geraet" style="--k:4"><span class="pl__notch"></span><span class="pl__badge">Alpha</span></div>
          </div>
          <ol class="explode__tags">
<?php foreach (array_reverse($x['layers']) as $li => $L): ?>
            <li style="--t:<?= $li ?>" data-tag="<?= e($L['id']) ?>"><b><?= e($L['tag']) ?></b><span><?= e($L['t']) ?></span></li>
<?php endforeach; ?>
          </ol>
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

    <div class="index" data-index data-slide data-tone="dark">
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
