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
<?php $d = $u['diorama']; $xs = [130, 320, 510, 700, 890, 1080]; $railY = 318; ?>
    <div class="diorama reveal snap-panel snap-panel--solo" data-slide data-pin="110" data-pin-name="diorama" data-diorama>
      <div class="diorama__head">
        <h3 class="h3"><?= e($d['title']) ?></h3>
        <p><?= e($d['lead']) ?></p>
        <a class="more-link" href="/lebenslauf">Ganzer Lebenslauf <span aria-hidden="true">→</span></a>
      </div>
      <div class="diorama__stage">
       <div class="diorama__world" data-dio-world>
        <svg class="diorama__svg" viewBox="0 120 1200 320" data-dio-svg role="img" aria-labelledby="dio-t">
          <title id="dio-t">Bahnlinie mit den Stationen <?= e(implode(', ', array_column($d['stations'], 'n'))) ?></title>
          <g class="dio-bg" aria-hidden="true">
            <path class="dio-mtn dio-mtn--far" d="M0 250 L90 170 L160 205 L250 120 L330 185 L420 140 L520 200 L610 110 L700 180 L790 130 L880 195 L980 115 L1070 175 L1200 135 L1200 330 L0 330Z"/>
            <path class="dio-snow" d="M250 120 L232 136 L250 132 L266 140Z M610 110 L590 128 L610 124 L628 132Z M980 115 L962 132 L980 128 L998 135Z"/>
            <path class="dio-mtn dio-mtn--near" d="M0 290 L120 230 L230 268 L340 215 L470 270 L590 232 L720 276 L850 226 L980 270 L1100 236 L1200 262 L1200 330 L0 330Z"/>
            <rect class="dio-ground" x="0" y="330" width="1200" height="110"/>
          </g>
          <g class="dio-track" aria-hidden="true">
            <line x1="30" y1="<?= $railY + 10 ?>" x2="1170" y2="<?= $railY + 10 ?>" class="dio-sleepers"/>
            <line x1="30" y1="<?= $railY + 6 ?>" x2="1170" y2="<?= $railY + 6 ?>" class="dio-rail"/>
            <line x1="30" y1="<?= $railY + 14 ?>" x2="1170" y2="<?= $railY + 14 ?>" class="dio-rail"/>
          </g>
<?php foreach ($d['stations'] as $i => $st): $x = $xs[$i]; ?>
          <g class="dio-st<?= $st['id'] === 'site' ? ' is-now' : '' ?>" data-st="<?= $i ?>" transform="translate(<?= $x ?> <?= $railY ?>)">
            <g class="dio-obj">
<?php switch ($st['obj']):
  case 'schule': ?>
              <path d="M-38 -8 L-38 -58 L0 -84 L38 -58 L38 -8Z" class="o-wall"/><path d="M-44 -56 L0 -88 L44 -56" class="o-roof"/>
              <rect x="-8" y="-30" width="16" height="22" class="o-dark"/><rect x="-28" y="-50" width="12" height="12" class="o-win"/><rect x="16" y="-50" width="12" height="12" class="o-win"/>
              <path d="M0 -88 L0 -108 L16 -102 L0 -96" class="o-flag"/>
<?php break; case 'plakat': ?>
              <rect x="-3" y="-40" width="6" height="32" class="o-dark"/><rect x="-46" y="-96" width="92" height="58" class="o-wall"/>
              <rect x="-42" y="-92" width="84" height="22" class="o-red"/><rect x="-42" y="-66" width="50" height="5" class="o-line"/><rect x="-42" y="-57" width="36" height="5" class="o-line"/>
<?php break; case 'stand': ?>
              <rect x="-40" y="-40" width="80" height="32" class="o-wall"/><path d="M-48 -62 L48 -62 L40 -44 L-40 -44Z" class="o-awning"/>
              <path d="M-36 -62 L-30 -44 M-12 -62 L-8 -44 M12 -62 L8 -44 M36 -62 L30 -44" class="o-stripe"/>
              <ellipse cx="-16" cy="-48" rx="6" ry="8" class="o-egg"/><ellipse cx="0" cy="-49" rx="6" ry="8" class="o-egg"/><ellipse cx="16" cy="-48" rx="6" ry="8" class="o-egg"/>
<?php break; case 'pult': ?>
              <path d="M-46 -8 L-38 -44 L38 -44 L46 -8Z" class="o-dark"/>
<?php for ($f = 0; $f < 6; $f++): ?>              <line x1="<?= -28 + $f * 11 ?>" y1="-38" x2="<?= -29 + $f * 11.5 ?>" y2="-16" class="o-fader-track"/><rect x="<?= -32 + $f * 11.2 ?>" y="<?= -34 + ($f * 7) % 16 ?>" width="7" height="5" class="o-fader"/>
<?php endfor; ?>
              <rect x="-24" y="-92" width="48" height="34" class="o-screen"/><rect x="-3" y="-58" width="6" height="14" class="o-dark"/>
              <rect x="30" y="-78" width="22" height="30" class="o-box"/><rect x="30" y="-48" width="22" height="30" class="o-box" transform="translate(0 10)"/>
<?php break; case 'hut': ?>
              <rect x="-22" y="-40" width="44" height="32" class="o-wall"/><path d="M-40 -62 L0 -78 L40 -62 L0 -46Z" class="o-dark"/><path d="M-22 -56 L-22 -44 Q0 -34 22 -44 L22 -56" class="o-dark"/>
              <path d="M30 -60 L30 -42" class="o-tassel"/><circle cx="30" cy="-40" r="3" class="o-red-c"/>
              <path d="M-50 -92 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z" class="o-spark"/>
<?php break; default: ?>
              <rect x="-52" y="-100" width="104" height="72" rx="4" class="o-wall"/><rect x="-52" y="-100" width="104" height="14" rx="4" class="o-dark"/>
              <circle cx="-44" cy="-93" r="2.5" class="o-red-c"/><text x="0" y="-58" text-anchor="middle" class="o-txt">dolinsky.ch</text>
              <rect x="-40" y="-48" width="40" height="8" class="o-glacier"/><rect x="-3" y="-28" width="6" height="20" class="o-dark"/>
<?php endswitch; ?>
            </g>
            <circle class="dio-dot" cx="0" cy="10" r="9"/>
            <text class="dio-name" x="0" y="58" text-anchor="middle"><?= e($st['short'] ?? $st['n']) ?></text>
            <text class="dio-when<?= $st['ph'] ? ' is-ph' : '' ?>" x="0" y="80" text-anchor="middle"><?= e($st['when']) ?></text>
          </g>
<?php endforeach; ?>
        </svg>
        <svg class="dio-train" data-dio-train viewBox="0 0 230 44" aria-hidden="true">
          <ellipse cx="115" cy="41" rx="112" ry="3" class="t-shadow"/>
          <path d="M4 34 L4 14 Q4 6 14 4 L56 4 L56 34Z" class="t-body"/>
          <rect x="60" y="4" width="80" height="30" rx="3" class="t-body"/>
          <rect x="144" y="4" width="80" height="30" rx="3" class="t-body"/>
          <path d="M8 16 Q9 9 16 8 L24 8 L24 18 L8 18Z" class="t-glass"/>
          <rect x="30" y="9" width="20" height="9" class="t-win"/>
          <rect x="66" y="9" width="68" height="9" class="t-win"/><rect x="150" y="9" width="68" height="9" class="t-win"/>
          <rect x="4" y="24" width="220" height="3" class="t-stripe"/>
          <path d="M30 4 L38 -6 L50 -6" class="t-pant"/>
          <g class="t-wheels"><circle cx="16" cy="36" r="4"/><circle cx="44" cy="36" r="4"/><circle cx="72" cy="36" r="4"/><circle cx="128" cy="36" r="4"/><circle cx="156" cy="36" r="4"/><circle cx="212" cy="36" r="4"/></g>
        </svg>
       </div>
        <div class="diorama__card" data-dio-card aria-live="polite" hidden>
<?php foreach ($d['stations'] as $i => $st): ?>
          <div class="dio-card" data-dio-info="<?= $i ?>" hidden>
            <p class="kicker"><?= e($st['when']) ?><?= $st['ph'] ? ' · Platzhalter' : '' ?></p>
            <h4 class="h4"><?= e($st['n']) ?></h4>
            <dl>
              <dt>Aufgabe</dt><dd><?= e($st['task']) ?></dd>
              <dt>Eigener Beitrag</dt><dd><?= e($st['own']) ?></dd>
              <dt>Arbeitsprobe</dt><dd><?= e($st['proof']) ?></dd>
            </dl>
<?php if (!empty($st['img'])): ?>            <?= picture($st['img'], '', '320px', 'dio-card__img') ?>
<?php endif; ?>
          </div>
<?php endforeach; ?>
        </div>
      </div>
      <div class="diorama__bar" role="group" aria-label="Stationen">
        <button type="button" class="is-overview" data-dio-go="-1" aria-pressed="true">Übersicht</button>
<?php foreach ($d['stations'] as $i => $st): ?>
        <button type="button" data-dio-go="<?= $i ?>" aria-pressed="false"><?= e($st['n']) ?></button>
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
