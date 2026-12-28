<?php /** @var array $c */ $k = $c['kompetenzen']; $rel = $k['relief'];
/* Kompetenz-Relief: Höhenlinien je Kompetenz, serverseitig gezeichnet (funktioniert ohne JS). */
$ring = static function (array $p, int $k, float $seed): string {
    $R = ($p['h'] - $k) * 15 + 10; $d = '';
    for ($i = 0; $i <= 48; $i++) {
        $a = $i / 48 * M_PI * 2;
        $j = 1 + .13 * sin($a * 3 + $seed) + .08 * sin($a * 5 + $seed * 2) + .05 * cos($a * 2 + $k);
        $d .= ($i ? 'L' : 'M') . round($p['x'] + $R * 1.35 * $j * cos($a), 1) . ' ' . round($p['y'] + $R * .95 * $j * sin($a), 1);
    }
    return $d . 'Z';
};
$start = 1; // KI-Orchestrierung zuerst
?>
<section class="section kompetenzen" id="kompetenzen" data-section="03" aria-labelledby="komp-title">
  <div class="wrap">
   <div class="snap-panel" data-slide data-pin="70" data-pin-name="relief">
    <header class="section__head">
      <span class="section__no">03</span>
      <h2 class="section__title" id="komp-title"><?= e($k['title']) ?></h2>
    </header>
    <div class="snap-body">
    <div class="grid relief-head">
      <p class="statement statement--sm reveal"><?= e($rel['lead']) ?></p>
    </div>
    <div class="relief reveal" data-relief>
      <div class="relief__stage" data-relief-stage tabindex="0" aria-label="Kompetenz-Relief, mit Pfeiltasten drehen">
       <div class="relief__tilt" data-relief-tilt>
        <div class="relief__world" data-relief-world>
      <svg class="relief__map" viewBox="0 0 1200 520" role="img" aria-labelledby="relief-t">
        <title id="relief-t">Topografische Karte: <?= e(implode(', ', array_map(fn($p) => $p['n'] . ' Höhe ' . $p['h'], $rel['peaks']))) ?></title>
        <g class="relief__grid" aria-hidden="true">
<?php for ($i = 1; $i < 10; $i++): ?>          <line x1="<?= $i * 120 ?>" y1="0" x2="<?= $i * 120 ?>" y2="520"/>
<?php endfor; ?><?php for ($i = 1; $i < 5; $i++): ?>          <line x1="0" y1="<?= $i * 104 ?>" x2="1200" y2="<?= $i * 104 ?>"/>
<?php endfor; ?>
        </g>
<?php foreach ($rel['peaks'] as $pi => $p): ?>
        <g class="peak<?= $pi === $start ? ' is-on' : '' ?>" data-peak="<?= $pi ?>" data-x="<?= $p['x'] ?>" data-y="<?= $p['y'] ?>" style="--pd:<?= $pi * 140 ?>ms" aria-hidden="true">
<?php for ($kk = 0; $kk < $p['h']; $kk++): $t = $kk / max(1, $p['h'] - 1); ?>
          <path d="<?= $ring($p, $kk, $pi * 1.7) ?>" style="--o:<?= round(.04 + $t * .1, 2) ?>;--so:<?= round(.3 + $t * .55, 2) ?>;--k:<?= $kk ?>"<?= $kk === $p['h'] - 1 ? ' class="top"' : '' ?>/>
<?php endfor; ?>
          <path class="peak__mark" d="M<?= $p['x'] - 9 ?> <?= $p['y'] + 6 ?> L<?= $p['x'] ?> <?= $p['y'] - 10 ?> L<?= $p['x'] + 9 ?> <?= $p['y'] + 6 ?>Z"/>
          <text x="<?= $p['x'] ?>" y="<?= $p['y'] - 20 ?>" text-anchor="middle"><?= e($p['n']) ?></text>
        </g>
<?php endforeach; ?>
      </svg>
          <div class="relief__clouds" aria-hidden="true"><i></i><i></i></div>
        </div>
       </div>
        <span class="relief__pin" data-relief-pin aria-hidden="true"></span>
<?php foreach ($rel['peaks'] as $pi => $p): $it = $k['items'][$p['komp']]; ?>
        <div class="relief__win" data-win="<?= $pi ?>" style="--n:<?= max(2, count($p['ev'])) ?>"<?= $pi === $start ? '' : ' hidden' ?>>
          <div class="relief__winbar"><span class="relief__dots" aria-hidden="true"><i></i><i></i><i></i></span><span><?= e($p['n']) ?></span><span class="relief__alt">Belegstand <b><?= $p['h'] ?></b>/9</span></div>
          <ul class="relief__ev">
<?php foreach ($p['ev'] as $ev): ?>
            <li><a href="<?= e($ev['href']) ?>">
              <?php if ($ev['img']): ?><?= picture($ev['img'], $ev['t'], '180px', 'relief__thumb') ?><?php else: ?><span class="relief__thumb relief__thumb--ph" aria-hidden="true"><?= e(mb_substr($ev['t'], 0, 1)) ?></span><?php endif; ?>
              <span class="relief__evt"><?= e($ev['t']) ?></span><?php if ($ev['note']): ?><span class="relief__evn"><?= e($ev['note']) ?></span><?php endif; ?>
            </a></li>
<?php endforeach; ?>
          </ul>
          <div class="relief__meter" aria-hidden="true"><i style="--w:<?= round($p['h'] / 9, 3) ?>"></i></div>
        </div>
<?php endforeach; ?>
        <div class="relief__zeit" data-relief-zeit data-jahre='<?= e(json_encode(array_map(fn($j) => $j['h'], array_values($rel['jahre'])))) ?>' hidden>
          <p class="relief__jahr"><output data-zeit-jahr><?= array_key_last($rel['jahre']) ?></output><span class="relief__was" aria-live="polite">
<?php foreach ($rel['jahre'] as $j => $jd): ?>            <span data-zeit-t="<?= $j ?>"<?= $j === array_key_last($rel['jahre']) ? ' class="is-on"' : '' ?>><?= e($jd['t']) ?></span>
<?php endforeach; ?>          </span></p>
          <div class="relief__lineal">
            <input type="range" min="<?= array_key_first($rel['jahre']) ?>" max="<?= array_key_last($rel['jahre']) ?>" step="0.02" value="<?= array_key_last($rel['jahre']) ?>" data-zeit aria-label="Jahr wählen">
            <div class="relief__marken" aria-hidden="true"><?php foreach (array_keys($rel['jahre']) as $j): ?><span><?= $j ?></span><?php endforeach; ?></div>
          </div>
        </div>
        <span class="relief__hint" aria-hidden="true">Ziehen zum Drehen · Gipfel antippen</span>
        <button type="button" class="relief__back" data-relief-back hidden>Übersicht <span aria-hidden="true">↺</span></button>
      </div>
      <div class="relief__side">
        <div class="relief__list" role="tablist" aria-label="Kompetenzen">
<?php foreach ($rel['peaks'] as $pi => $p): $it = $k['items'][$p['komp']]; ?>
          <button type="button" role="tab" id="peak-tab-<?= $pi ?>" aria-controls="peak-panel-<?= $pi ?>" aria-selected="<?= $pi === $start ? 'true' : 'false' ?>" data-peak-btn="<?= $pi ?>">
            <span class="relief__no"><?= e($it['no']) ?></span><span class="relief__name"><?= e($it['title']) ?></span>
            <span class="relief__h" aria-label="Belegstand <?= $p['h'] ?> von 9"><i style="--w:<?= round($p['h'] / 9 * 100) ?>%"></i></span>
          </button>
<?php endforeach; ?>
        </div>
<?php foreach ($rel['peaks'] as $pi => $p): $it = $k['items'][$p['komp']]; ?>
        <div class="relief__panel" role="tabpanel" id="peak-panel-<?= $pi ?>" aria-labelledby="peak-tab-<?= $pi ?>"<?= $pi === $start ? '' : ' hidden' ?>>
          <p><?= e($it['text']) ?></p>
          <ul class="chips chips--sm"><?php foreach ($p['skills'] as $sk): ?><li><?= e($sk) ?></li><?php endforeach; ?></ul>
        </div>
<?php endforeach; ?>
        <p class="note"><?= e($rel['note']) ?></p>
      </div>
    </div>
    </div>
   </div>
  </div>
  <div class="band reveal">
    <div class="wrap band__inner">
      <ol class="band__steps">
<?php foreach ($k['process'] as $i => $step): ?>
        <li><?= e($step) ?><?php if ($i < count($k['process']) - 1): ?><span class="arrow" aria-hidden="true">→</span><?php endif; ?></li>
<?php endforeach; ?>
      </ol>
      <a class="btn btn--light" href="#kontakt" data-mode-link="projekt">Projekt anfragen <span class="arrow" aria-hidden="true">→</span></a>
    </div>
  </div>
</section>
