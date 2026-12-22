<?php
require __DIR__ . '/app/bootstrap.php';
$c = content(); $cases = $c['cases'];
$slug = isset($_GET['slug']) ? (string) $_GET['slug'] : '';
if (!isset($cases[$slug])) {
    http_response_code(404);
    partial('head', ['title' => 'Nicht gefunden · Adam Dolinsky', 'bodyClass' => 'page-sub']);
    partial('header', ['home' => false]);
    echo '<main id="main" class="sub"><div class="wrap"><header class="sub__hero"><h1 class="sub__title">Nicht gefunden</h1><p class="sub__lead">Dieses Projekt gibt es (noch) nicht. <a href="/projekte/">Zu allen Projekten</a></p></header></div></main>';
    partial('footer');
    return;
}
$cs = $cases[$slug];
$keys = array_keys($cases); $pos = array_search($slug, $keys, true);
$next = $keys[($pos + 1) % count($keys)];
partial('head', ['title' => $cs['title'] . ' · Projekte · Adam Dolinsky', 'bodyClass' => 'page-sub page-case']);
partial('header', ['home' => false]);
?>
<main id="main" class="sub case-page">
  <div class="wrap">
    <header class="sub__hero snap-panel">
      <p class="crumbs"><a href="/">Start</a> <span aria-hidden="true">/</span> <a href="/projekte/">Projekte</a> <span aria-hidden="true">/</span> <?= e($cs['title']) ?></p>
      <div class="snap-body">
        <p class="kicker"><?= e($cs['kicker']) ?></p>
        <h1 class="sub__title"><?= e($cs['title']) ?></h1>
        <p class="sub__lead"><?= e($cs['claim']) ?></p>
        <dl class="facts case-page__meta">
<?php foreach ($cs['meta'] as $m): ?>
          <div class="facts__item"><dt><?= e($m['k']) ?></dt><dd><?= e($m['v']) ?><?php if (!empty($m['ph'])): ?> <span class="tag tag--muted">Platzhalter</span><?php endif; ?></dd></div>
<?php endforeach; ?>
        </dl>
      </div>
    </header>

    <figure class="case-page__lead snap-start reveal">
<?php if ($cs['images']): ?>
      <?= picture($cs['images'][0]['img'], $cs['images'][0]['alt'], '100vw') ?>
<?php elseif ($cs['visual'] === 'cot'): ?>
      <div class="cot-strip" aria-label="Von der Tabelle zur App">
<?php foreach ($c['projekte']['featured'][0]['steps'] as $i => $st): ?>
        <div class="cot-strip__step" style="--i:<?= $i ?>"><span class="cot-strip__no"><?= sprintf('%02d', $i + 1) ?></span><span class="cot-strip__mock cot-strip__mock--<?= $i ?>" aria-hidden="true"><i></i><i></i><i></i><i></i></span><b><?= e($st) ?></b></div>
<?php endforeach; ?>
      </div>
      <figcaption>Schematisch. Screenshots folgen nach Freigabe.</figcaption>
<?php endif; ?>
    </figure>

<?php foreach ($cs['chapters'] as $i => $ch): ?>
    <section class="chapter snap-panel snap-panel--solo reveal" aria-labelledby="ch-<?= $i ?>">
      <div class="grid chapter__grid">
        <p class="chapter__no"><span><?= sprintf('%02d', $i + 1) ?></span><?= e($ch['tag']) ?></p>
        <div class="chapter__text">
          <h2 id="ch-<?= $i ?>"><?= e($ch['title']) ?></h2>
          <p><?= e($ch['text']) ?></p>
        </div>
<?php if (isset($cs['images'][$i + 1])): $im = $cs['images'][$i + 1]; ?>
        <figure class="chapter__img"><?= picture($im['img'], $im['alt'], '(min-width: 1024px) 45vw, 100vw') ?></figure>
<?php endif; ?>
      </div>
    </section>
<?php endforeach; ?>

    <section class="case-page__tools snap-start">
      <p class="relief__label">Werkzeuge und Kompetenzen</p>
      <ul class="chips"><?php foreach ($cs['tools'] as $t): ?><li><?= e($t) ?></li><?php endforeach; ?></ul>
    </section>

    <a class="next-case reveal" href="/projekte/<?= e($next) ?>/">
      <span class="kicker">Nächstes Projekt</span>
      <span class="next-case__title"><?= e($cases[$next]['title']) ?> <span class="arrow" aria-hidden="true">→</span></span>
    </a>
<?php partial('subcta'); ?>
  </div>
</main>
<?php partial('footer');
