<?php /** @var array $c */ $p = $c['profil']; $o = $p['orchestra']; ?>
<section class="section profil" id="profil" data-section="02" aria-labelledby="profil-title">
  <div class="wrap">
   <div class="snap-panel" data-slide>
    <header class="section__head">
      <span class="section__no">02</span>
      <h2 class="section__title" id="profil-title">Profil</h2>
    </header>
    <div class="snap-body">
    <p class="statement reveal"><?= e($p['statement']) ?></p>
    <dl class="facts reveal">
<?php foreach ($p['facts'] as $f): ?>
      <div class="facts__item">
        <dt><?= e($f['k']) ?></dt>
        <dd><?= e($f['v']) ?><?php if (!empty($f['status'])): ?> <span class="tag"><?= e($f['status']) ?></span><?php endif; ?></dd>
      </div>
<?php endforeach; ?>
    </dl>
    </div>
   </div>

    <div class="grid orchestra snap-panel snap-panel--solo" data-slide data-tone="dark" data-pin="120" data-pin-name="orchestra">
      <div class="orchestra__text reveal">
        <h3 class="h3"><?= e($o['title']) ?></h3>
        <p><?= e($o['text']) ?></p>
        <ol class="orch-run" data-orch-run>
<?php foreach ($o['run'] as $ri => $st): ?>
          <li data-run="<?= $ri ?>" data-n="<?= (int) $st['n'] ?>"><span class="orch-run__no"><?= sprintf('%02d', $ri + 1) ?></span><b><?= e($st['who']) ?></b><span><?= e($st['do']) ?></span></li>
<?php endforeach; ?>
        </ol>
        <p class="orch-run__note"><?= e($o['run_note']) ?></p>
        <ul class="orchestra__list">
<?php foreach ($o['nodes'] as $n): ?>
          <li><b><?= e($n['label']) ?></b> <span><?= e($n['role']) ?></span></li>
<?php endforeach; ?>
        </ul>
      </div>
      <figure class="orchestra__figure reveal" data-orchestra>
        <svg viewBox="-80 0 800 520" role="img" aria-labelledby="orch-t orch-d">
          <title id="orch-t">Orchestrierungsdiagramm</title>
          <desc id="orch-d">Adam steht im Zentrum und verbindet <?= e(implode(', ', array_column($o['nodes'], 'label'))) ?>.</desc>
<?php $cx = 320; $cy = 260; $r = 200; $count = count($o['nodes']); ?>
          <g class="orch-orbits" aria-hidden="true">
            <ellipse class="orch-orbit orch-orbit--a" cx="<?= $cx ?>" cy="<?= $cy ?>" rx="<?= $r * 1.18 ?>" ry="<?= $r ?>"/>
            <ellipse class="orch-orbit orch-orbit--b" cx="<?= $cx ?>" cy="<?= $cy ?>" rx="<?= round($r * .7, 1) ?>" ry="<?= round($r * .6, 1) ?>"/>
            <g class="orch-spin"><circle cx="<?= $cx + $r * 1.18 ?>" cy="<?= $cy ?>" r="2.5"/><circle cx="<?= $cx - $r * .7 ?>" cy="<?= $cy ?>" r="2"/></g>
          </g>
<?php
  foreach ($o['nodes'] as $i => $n):
    $a = -M_PI / 2 + $i * (2 * M_PI / $count);
    $x = round($cx + cos($a) * $r * 1.18, 1); $y = round($cy + sin($a) * $r, 1);
    $anchor = abs($x - $cx) < 10 ? 'middle' : ($x > $cx ? 'start' : 'end');
    $tx = $anchor === 'middle' ? $x : ($anchor === 'start' ? $x + 18 : $x - 18);
    $ty = $anchor === 'middle' ? ($y < $cy ? $y - 20 : $y + 32) : $y + 5;
    $ry = $anchor === 'middle' ? ($y < $cy ? $ty - 22 : $ty + 20) : $ty + 21;
?>
          <line class="orch-line" x1="<?= $cx ?>" y1="<?= $cy ?>" x2="<?= $x ?>" y2="<?= $y ?>" style="--i:<?= $i ?>" data-line="<?= $i ?>"/>
          <circle class="orch-pulse" r="4"><animateMotion dur="<?= 2.2 + ($i % 3) * .5 ?>s" begin="<?= round($i * .37, 2) ?>s" repeatCount="indefinite" path="M<?= $x ?> <?= $y ?> L<?= $cx ?> <?= $cy ?>"/></circle>
          <g class="orch-n" data-node="<?= $i ?>" data-x="<?= $x ?>" data-y="<?= $y ?>" tabindex="0" role="button" aria-label="<?= e($n['label'] . ': ' . $n['role']) ?>">
            <circle class="orch-halo" cx="<?= $x ?>" cy="<?= $y ?>" r="22"/>
            <circle class="orch-node" cx="<?= $x ?>" cy="<?= $y ?>" r="7" style="--i:<?= $i ?>"/>
            <text class="orch-label" x="<?= $tx ?>" y="<?= $ty ?>" text-anchor="<?= $anchor ?>"><?= e($n['label']) ?></text>
            <text class="orch-role" x="<?= $tx ?>" y="<?= $ry ?>" text-anchor="<?= $anchor ?>"><?= e($n['role']) ?></text>
          </g>
<?php endforeach; ?>
          <line class="orch-hand" x1="<?= $cx ?>" y1="<?= $cy ?>" x2="<?= $cx ?>" y2="<?= $cy ?>"/>
          <circle class="orch-core-ring" cx="<?= $cx ?>" cy="<?= $cy ?>" r="54"/>
          <g class="orch-n orch-n--core" data-node="-1" data-x="<?= $cx ?>" data-y="<?= $cy + 54 ?>">
            <circle class="orch-core" cx="<?= $cx ?>" cy="<?= $cy ?>" r="42"/>
            <text class="orch-core-label" x="<?= $cx ?>" y="<?= $cy + 6 ?>" text-anchor="middle"><?= e($o['center']) ?></text>
          </g>
          <g class="orch-token" aria-hidden="true" style="transform: translate(<?= $cx ?>px, <?= $cy + 54 ?>px)"><circle r="9"/><circle class="orch-token__core" r="4"/></g>
        </svg>
        <figcaption>Rollen in der Power Site, Stand Dezember 2026</figcaption>
      </figure>
    </div>
  </div>
</section>
