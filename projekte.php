<?php
require __DIR__ . '/app/bootstrap.php';
$c = content(); $pr = $c['projekte']; $cases = $c['cases'];
// Anker für Verweise aus dem Kompetenz-Relief.
$anchors = ['Us But Cats' => 'us-but-cats', 'eierMeier' => 'eiermeier', 'FORS' => 'fors', 'Records Management' => 'records-management', 'Prozessautomatisierung' => 'automatisierung', 'Livestreaming und Aufnahmen' => 'livestreaming'];
$links = ['eierMeier' => '/projekte/eiermeier/', 'FORS' => '/projekte/fors/'];
partial('head', ['title' => 'Projekte · Adam Dolinsky', 'bodyClass' => 'page-sub']);
partial('header', ['home' => false]);
?>
<main id="main" class="sub">
  <div class="wrap">
    <header class="sub__hero snap-panel">
      <p class="crumbs"><a href="/">Start</a> <span aria-hidden="true">/</span> Projekte</p>
      <div class="snap-body">
        <h1 class="sub__title">Projekte</h1>
        <p class="sub__lead">Fallstudien mit ehrlichem Stand: was die Aufgabe war, was ich beigetragen habe und was daraus wurde. Angaben, die noch fehlen, sind markiert.</p>
      </div>
    </header>

    <section class="cards snap-start" aria-label="Fallstudien">
<?php foreach ($cases as $slug => $cs): ?>
      <a class="card reveal" href="/projekte/<?= e($slug) ?>/">
        <span class="card__media">
<?php if ($cs['images']): ?>
          <?= picture($cs['images'][0]['img'], $cs['images'][0]['alt'], '(min-width: 1024px) 33vw, 100vw') ?>
<?php else: ?>
          <span class="card__ph" aria-hidden="true"><b><?= e($cs['title']) ?></b><i>Screenshots folgen</i></span>
<?php endif; ?>
        </span>
        <span class="kicker"><?= e($cs['kicker']) ?></span>
        <span class="card__title"><?= e($cs['title']) ?></span>
        <span class="card__claim"><?= e($cs['claim']) ?></span>
        <span class="card__more">Fallstudie ansehen <span class="arrow" aria-hidden="true">→</span></span>
      </a>
<?php endforeach; ?>
    </section>

    <section class="index sub__index snap-start" aria-labelledby="alle">
      <h2 class="index__title" id="alle">Alle Projekte</h2>
      <ol class="index__list">
        <li class="index__row reveal" id="power-site">
          <span class="index__no">01</span>
          <span class="index__name"><a href="/#projekte"><?= e($pr['featured'][1]['title']) ?></a></span>
          <span class="index__cat">Systems Engineering mit KI</span>
          <span class="index__meta">Diese Website <span class="tag tag--muted">laufend</span></span>
        </li>
<?php foreach ($pr['index'] as $i => $p): $href = $links[$p['title']] ?? null; ?>
        <li class="index__row reveal" id="<?= e($anchors[$p['title']] ?? '') ?>"<?= $p['image'] ? ' data-preview="' . e($p['image']) . '"' : '' ?>>
          <span class="index__no"><?= sprintf('%02d', $i + 2) ?></span>
          <span class="index__name"><?php if ($href): ?><a href="<?= e($href) ?>"><?= e($p['title']) ?></a><?php else: ?><?= e($p['title']) ?><?php endif; ?></span>
          <span class="index__cat"><?= e($p['cat']) ?></span>
          <span class="index__meta"><?= e($p['meta']) ?><?php if ($p['note']): ?> <span class="tag tag--muted"><?= e($p['note']) ?></span><?php endif; ?></span>
<?php if ($p['image']): ?>
          <span class="index__thumb" aria-hidden="true"><?= picture($p['image'], '', '360px') ?></span>
<?php endif; ?>
        </li>
<?php endforeach; ?>
      </ol>
    </section>
<?php partial('subcta'); ?>
  </div>
</main>
<?php partial('footer');
