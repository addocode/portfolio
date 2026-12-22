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

    <div class="grid orchestra snap-panel snap-panel--solo" data-slide>
      <div class="orchestra__text reveal">
        <h3 class="h3"><?= e($o['title']) ?></h3>
        <p><?= e($o['text']) ?></p>
        <ul class="orchestra__list">
<?php foreach ($o['nodes'] as $n): ?>
          <li><b><?= e($n['label']) ?></b> <span><?= e($n['role']) ?></span></li>
<?php endforeach; ?>
        </ul>
      </div>
      <figure class="orchestra__figure reveal" data-orchestra>
        <svg viewBox="0 0 640 520" role="img" aria-labelledby="orch-t orch-d">
          <title id="orch-t">Orchestrierungsdiagramm</title>
          <desc id="orch-d">Adam steht im Zentrum und verbindet <?= e(implode(', ', array_column($o['nodes'], 'label'))) ?>.</desc>
<?php
  $cx = 320; $cy = 260; $r = 200; $count = count($o['nodes']);
  foreach ($o['nodes'] as $i => $n):
    $a = -M_PI / 2 + $i * (2 * M_PI / $count);
    $x = round($cx + cos($a) * $r * 1.18, 1); $y = round($cy + sin($a) * $r, 1);
    $anchor = abs($x - $cx) < 10 ? 'middle' : ($x > $cx ? 'start' : 'end');
    $tx = $anchor === 'middle' ? $x : ($anchor === 'start' ? $x + 16 : $x - 16);
    $ty = $anchor === 'middle' ? ($y < $cy ? $y - 18 : $y + 30) : $y + 5;
?>
          <line class="orch-line" x1="<?= $cx ?>" y1="<?= $cy ?>" x2="<?= $x ?>" y2="<?= $y ?>" style="--i:<?= $i ?>"/>
          <circle class="orch-pulse" r="4"><animateMotion dur="<?= 2.2 + ($i % 3) * .5 ?>s" begin="<?= round($i * .37, 2) ?>s" repeatCount="indefinite" path="M<?= $x ?> <?= $y ?> L<?= $cx ?> <?= $cy ?>"/></circle>
          <circle class="orch-pulse orch-pulse--out" r="3"><animateMotion dur="<?= 2.6 + ($i % 2) * .6 ?>s" begin="<?= round(1 + $i * .29, 2) ?>s" repeatCount="indefinite" path="M<?= $cx ?> <?= $cy ?> L<?= $x ?> <?= $y ?>"/></circle>
          <circle class="orch-node" cx="<?= $x ?>" cy="<?= $y ?>" r="6" style="--i:<?= $i ?>"/>
          <text class="orch-label" x="<?= $tx ?>" y="<?= $ty ?>" text-anchor="<?= $anchor ?>"><?= e($n['label']) ?></text>
<?php endforeach; ?>
          <circle class="orch-core-ring" cx="<?= $cx ?>" cy="<?= $cy ?>" r="54"/>
          <circle class="orch-core" cx="<?= $cx ?>" cy="<?= $cy ?>" r="42"/>
          <text class="orch-core-label" x="<?= $cx ?>" y="<?= $cy + 6 ?>" text-anchor="middle"><?= e($o['center']) ?></text>
        </svg>
        <figcaption>Rollen in der Power Site, Stand Dezember 2026</figcaption>
      </figure>
    </div>
  </div>
</section>
