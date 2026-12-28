<?php /** @var array $c */ $u = $c['ueber']; ?>
<section class="section ueber" id="ueber-mich" data-section="05" aria-labelledby="ueber-title">
  <div class="wrap">
   <div class="snap-panel" data-slide data-pin="90" data-pin-name="ueber" data-ueber>
    <header class="section__head">
      <span class="section__no">05</span>
      <h2 class="section__title" id="ueber-title"><?= e($u['title']) ?></h2>
    </header>
    <div class="snap-body">
    <div class="grid ueber__grid">
      <figure class="idcard reveal" aria-label="Gestaltung, Technik und Organisation treffen sich beim Nutzen">
        <svg class="idcard__venn" viewBox="0 0 400 400" aria-hidden="true">
          <g class="idcard__c idcard__c--a"><circle cx="200" cy="200" r="104"/><text x="200" y="200" text-anchor="middle">Gestaltung</text></g>
          <g class="idcard__c idcard__c--b"><circle cx="200" cy="200" r="104"/><text x="200" y="200" text-anchor="middle">Technik</text></g>
          <g class="idcard__c idcard__c--c"><circle cx="200" cy="200" r="104"/><text x="200" y="200" text-anchor="middle">Organisation</text></g>
          <g class="idcard__core"><circle cx="200" cy="206" r="30"/><text x="200" y="211" text-anchor="middle">Nutzen</text></g>
        </svg>
        <figcaption class="idcard__meta">
          <span>Bern</span><span>46.95° N · 7.45° E</span><span>Ortszeit <b data-bern-time>–</b></span>
        </figcaption>
        <span class="idcard__ph">Portrait folgt</span>
      </figure>
      <div class="ueber__text">
<?php
  $words = preg_split('/\s+/u', trim($u['lead']));
  $hot = ['Gestaltung,', 'Technik', 'Organisation', 'Nutzen'];
?>
        <p class="statement statement--sm ueber__lead" style="--n:<?= count($words) ?>"><?php foreach ($words as $wi => $w): ?><span class="ww<?= in_array($w, $hot, true) || in_array(rtrim($w, '.,'), ['Gestaltung', 'Technik', 'Organisation', 'Nutzen'], true) ? ' ww--hot' : '' ?>" style="--i:<?= $wi ?>"><?= e($w) ?></span> <?php endforeach; ?></p>
        <div class="values">
<?php foreach ($u['values'] as $vi => $v): ?>
          <div class="values__item" style="--v:<?= $vi ?>">
            <span class="values__no"><?= sprintf('%02d', $vi + 1) ?></span>
            <h3 class="h4"><?= e($v['title']) ?></h3>
            <p><?= e($v['text']) ?></p>
          </div>
<?php endforeach; ?>
        </div>
      </div>
    </div>
    </div>
   </div>
<?php $d = $u['diorama']; ?>
    <div class="diorama reveal snap-panel snap-panel--solo" data-slide data-bleed data-pin="300" data-stops="<?= count($u['diorama']['stations']) ?>" data-pin-name="diorama" data-diorama>
<?php $last = end($d['stations']); $via = array_map(fn($st) => $st['short'] ?? $st['n'], array_slice($d['stations'], 0, -1)); ?>
      <div class="diorama__head">
        <div class="diorama__intro">
          <h3 class="h3"><?= e($d['title']) ?></h3>
          <p><?= e($d['lead']) ?></p>
          <a class="more-link" href="/lebenslauf">Ganzer Lebenslauf <span aria-hidden="true">→</span></a>
        </div>
        <div class="board" data-board aria-hidden="true" data-stations='<?= e(json_encode(array_map(fn($st) => ['n' => $st['short'] ?? $st['n'], 'w' => $st['when']], $d['stations']), JSON_UNESCAPED_UNICODE)) ?>'>
          <div class="board__top"><span>Abfahrt</span><span>Ziel</span><span>Gleis</span></div>
          <div class="board__row">
            <span class="board__cells board__cells--time" data-flap="time" data-len="12"><?= e($last['when']) ?></span>
            <span class="board__cells board__cells--dest" data-flap="dest" data-len="22"><?= e($last['short'] ?? $last['n']) ?></span>
            <span class="board__cells board__cells--track" data-flap="track" data-len="2"><?= count($d['stations']) ?></span>
          </div>
          <div class="board__via"><span class="board__label" data-flap-label>Via</span><span class="board__ticker"><span><?= e(implode(' · ', $via)) ?> · </span><span><?= e(implode(' · ', $via)) ?> · </span></span></div>
        </div>
      </div>
      <div class="bahn" data-bahn aria-hidden="true">
        <div class="bahn__abend"></div>
        <div class="bahn__world" data-bahn-world>
          <canvas data-bahn-land></canvas>
<?php foreach ($d['stations'] as $i => $st): ?>
          <canvas class="bahn__model" data-bahn-model="<?= e($st['obj']) ?>"></canvas>
          <span class="bahn__name" data-bahn-name="<?= $i ?>"><b><?= e($st['short'] ?? $st['n']) ?></b><small<?= $st['ph'] ? ' class="is-ph"' : '' ?>><?= e($st['when']) ?></small></span>
<?php endforeach; ?>
        </div>
        <div class="bahn__train" data-bahn-train><canvas data-zug-tag></canvas><canvas class="bahn__nacht" data-zug-nacht></canvas></div>
        <svg class="bahn__leader"><path data-bahn-leader pathLength="1"/><circle data-bahn-knot r="4"/></svg>
      </div>
      <div class="bahn__card" data-dio-card aria-live="polite">
<?php foreach ($d['stations'] as $i => $st): ?>
        <div class="dio-card" data-dio-info="<?= $i ?>">
          <p class="dio-card__top"><span class="dio-card__no"><?= sprintf('%02d', $i + 1) ?></span><span class="kicker"><?= e($st['when']) ?><?= $st['ph'] ? ' · Platzhalter' : '' ?></span></p>
          <h4 class="h4"><?= e($st['n']) ?></h4>
          <dl>
            <div><dt>Aufgabe</dt><dd><?= e($st['task']) ?></dd></div>
            <div><dt>Eigener Beitrag</dt><dd><?= e($st['own']) ?></dd></div>
            <div><dt>Arbeitsprobe</dt><dd><?= e($st['proof']) ?></dd></div>
          </dl>
        </div>
<?php endforeach; ?>
      </div>
      <div class="diorama__bar" role="group" aria-label="Stationen">
<?php foreach ($d['stations'] as $i => $st): ?>
        <button type="button" data-dio-go="<?= $i ?>" aria-pressed="false"><?= e($st['short'] ?? $st['n']) ?></button>
<?php endforeach; ?>
      </div>
      <ol class="visually-hidden">
<?php foreach ($d['stations'] as $st): ?>
        <li><?= e($st['n']) ?>, <?= e($st['when']) ?>: <?= e($st['task']) ?> <?= e($st['own']) ?> Arbeitsprobe: <?= e($st['proof']) ?></li>
<?php endforeach; ?>
      </ol>
    </div>
  </div>
</section>
