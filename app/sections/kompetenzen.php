<?php /** @var array $c */ $k = $c['kompetenzen']; ?>
<section class="section kompetenzen" id="kompetenzen" data-section="03" aria-labelledby="komp-title">
  <div class="wrap">
    <header class="section__head">
      <span class="section__no">03</span>
      <h2 class="section__title" id="komp-title"><?= e($k['title']) ?></h2>
    </header>
    <div class="grid komp" data-komp>
      <ol class="komp__list">
<?php foreach ($k['items'] as $i => $it): ?>
        <li class="komp__item reveal<?= $i === 0 ? ' is-active' : '' ?>" data-komp-item="<?= $i ?>" tabindex="0">
          <span class="komp__no"><?= e($it['no']) ?></span>
          <span class="komp__title"><?= e($it['title']) ?></span>
          <span class="komp__text"><?= e($it['text']) ?></span>
        </li>
<?php endforeach; ?>
      </ol>
      <div class="komp__visual" aria-hidden="true">
<?php foreach ($k['items'] as $i => $it): ?>
        <div class="komp__panel<?= $i === 0 ? ' is-active' : '' ?>" data-komp-panel="<?= $i ?>">
<?php if ($it['image']): ?>
          <?= picture($it['image'], '', '(min-width: 1024px) 45vw, 100vw') ?>
<?php else: ?>
          <div class="komp__tile"><span><?= e($it['no']) ?></span><b><?= e($it['title']) ?></b></div>
<?php endif; ?>
        </div>
<?php endforeach; ?>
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
