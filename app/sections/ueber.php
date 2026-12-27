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
    <div class="diorama reveal snap-panel snap-panel--solo" data-slide data-tone="dark" data-pin="110" data-pin-name="diorama" data-diorama>
      <div class="diorama__head">
        <div class="diorama__intro">
          <h3 class="h3"><?= e($d['title']) ?></h3>
          <p><?= e($d['lead']) ?></p>
          <a class="more-link" href="/lebenslauf">Ganzer Lebenslauf <span aria-hidden="true">→</span></a>
        </div>
<?php $last = end($d['stations']); $via = array_map(fn($st) => $st['short'] ?? $st['n'], array_slice($d['stations'], 0, -1)); ?>
        <div class="board" data-board aria-hidden="true" data-stations='<?= e(json_encode(array_map(fn($st) => ['n' => $st['short'] ?? $st['n'], 'w' => $st['when']], $d['stations']), JSON_UNESCAPED_UNICODE)) ?>'>
          <div class="board__top"><span>Abfahrt</span><span>Ziel</span><span>Gleis</span></div>
          <div class="board__row">
            <span class="board__cells board__cells--time" data-flap="time" data-len="12"><?= e($last['when']) ?></span>
            <span class="board__cells board__cells--dest" data-flap="dest" data-len="20"><?= e($last['short'] ?? $last['n']) ?></span>
            <span class="board__cells board__cells--track" data-flap="track" data-len="2"><?= count($d['stations']) ?></span>
          </div>
          <div class="board__via"><span class="board__label" data-flap-label>Via</span><span class="board__ticker"><span><?= e(implode(' · ', $via)) ?> · </span><span><?= e(implode(' · ', $via)) ?> · </span></span></div>
        </div>
      </div>
      <div class="diorama__stage">
       <div class="diorama__world" data-dio-world>
        <svg class="diorama__svg" viewBox="0 120 1200 320" data-dio-svg role="img" aria-labelledby="dio-t">
          <title id="dio-t">Bahnlinie mit den Stationen <?= e(implode(', ', array_column($d['stations'], 'n'))) ?></title>
<?php
  // Weiche Kämme: Catmull-Rom durch Stützpunkte, als Bézier-Pfad
  $smooth = static function (array $pts, float $base): string {
      $d = 'M' . $pts[0][0] . ' ' . $base . ' L' . $pts[0][0] . ' ' . $pts[0][1];
      for ($i = 0; $i < count($pts) - 1; $i++) {
          $p0 = $pts[max(0, $i - 1)]; $p1 = $pts[$i]; $p2 = $pts[$i + 1]; $p3 = $pts[min(count($pts) - 1, $i + 2)];
          $c1 = [round($p1[0] + ($p2[0] - $p0[0]) / 6, 1), round($p1[1] + ($p2[1] - $p0[1]) / 6, 1)];
          $c2 = [round($p2[0] - ($p3[0] - $p1[0]) / 6, 1), round($p2[1] - ($p3[1] - $p1[1]) / 6, 1)];
          $d .= ' C' . $c1[0] . ' ' . $c1[1] . ' ' . $c2[0] . ' ' . $c2[1] . ' ' . $p2[0] . ' ' . $p2[1];
      }
      return $d . ' L' . end($pts)[0] . ' ' . $base . 'Z';
  };
  $far  = [[-40,236],[90,168],[170,200],[250,128],[340,190],[420,150],[520,198],[610,116],[700,178],[790,136],[880,192],[980,122],[1070,170],[1240,140]];
  $mid  = [[-40,262],[120,214],[240,250],[360,206],[480,246],[600,220],[730,252],[850,210],[980,246],[1100,218],[1240,240]];
  $near = [[-40,300],[140,272],[300,292],[460,268],[640,294],[800,270],[960,292],[1120,274],[1240,288]];
  $mids = []; for ($i = 0; $i < count($xs); $i++) { $l = $i ? ($xs[$i - 1] + $xs[$i]) / 2 : 0; $r = $i < count($xs) - 1 ? ($xs[$i] + $xs[$i + 1]) / 2 : 1200; $mids[] = [$l, $r]; }
  $poles = [35]; for ($i = 0; $i < count($xs) - 1; $i++) $poles[] = ($xs[$i] + $xs[$i + 1]) / 2; $poles[] = 1165;
?>
          <defs>
            <linearGradient id="dio-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7FAFC"/><stop offset="1" stop-color="#EAF2F7"/></linearGradient>
            <linearGradient id="dio-g-far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E3ECF2"/><stop offset="1" stop-color="#EEF3F7"/></linearGradient>
            <linearGradient id="dio-g-mid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D3E2EC"/><stop offset="1" stop-color="#E6EEF3"/></linearGradient>
            <linearGradient id="dio-g-near" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9DCE7"/><stop offset="1" stop-color="#E2EBF1"/></linearGradient>
            <linearGradient id="dio-g-sector" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5AA9D6" stop-opacity="0"/><stop offset=".55" stop-color="#5AA9D6" stop-opacity=".10"/><stop offset="1" stop-color="#5AA9D6" stop-opacity=".22"/></linearGradient>
          </defs>
          <g class="dio-bg" aria-hidden="true">
            <rect x="-60" y="120" width="1320" height="320" fill="url(#dio-sky)"/>
            <circle class="dio-sun" cx="0" cy="0" r="26"/>
            <g class="dio-par dio-par--far"><path d="<?= $smooth($far, 340) ?>" fill="url(#dio-g-far)"/>
              <path class="dio-snow" d="M250 128 C242 136 238 140 232 146 C242 142 248 143 256 146 C262 142 266 140 270 141 C262 136 256 132 250 128Z M610 116 C602 124 596 130 590 136 C600 132 606 134 614 137 C620 133 626 132 630 133 C622 126 616 120 610 116Z M980 122 C972 130 966 136 960 141 C970 138 976 139 984 142 C990 138 996 137 1000 138 C992 132 986 126 980 122Z"/></g>
            <g class="dio-par dio-par--mid"><path d="<?= $smooth($mid, 340) ?>" fill="url(#dio-g-mid)"/></g>
            <g class="dio-par dio-par--near"><path d="<?= $smooth($near, 340) ?>" fill="url(#dio-g-near)"/></g>
            <rect class="dio-ground" x="-60" y="326" width="1320" height="114"/>
          </g>
          <g class="dio-sectors" aria-hidden="true">
<?php foreach ($mids as $i => $m): ?>            <rect class="dio-sector" data-sector="<?= $i ?>" x="<?= $m[0] ?>" y="140" width="<?= $m[1] - $m[0] ?>" height="300" fill="url(#dio-g-sector)"/>
<?php endforeach; ?>
          </g>
          <g class="dio-wire" aria-hidden="true">
<?php foreach ($poles as $pi => $px): ?>            <path d="M<?= $px ?> <?= $railY + 14 ?> L<?= $px ?> 254 M<?= $px - 2 ?> 258 L<?= $px + 16 ?> 258"/>
<?php if ($pi < count($poles) - 1): $nx = $poles[$pi + 1]; ?>            <path class="dio-wire__line" d="M<?= $px + 14 ?> 258 Q<?= ($px + $nx) / 2 + 7 ?> 266 <?= $nx + 14 ?> 258"/>
<?php endif; endforeach; ?>
          </g>
          <g class="dio-track" aria-hidden="true">
            <rect class="dio-ballast" x="-60" y="<?= $railY + 2 ?>" width="1320" height="18" rx="9"/>
            <line x1="-60" y1="<?= $railY + 10 ?>" x2="1260" y2="<?= $railY + 10 ?>" class="dio-sleepers"/>
            <line x1="-60" y1="<?= $railY + 6 ?>" x2="1260" y2="<?= $railY + 6 ?>" class="dio-rail"/>
            <line x1="-60" y1="<?= $railY + 14 ?>" x2="1260" y2="<?= $railY + 14 ?>" class="dio-rail"/>
          </g>
<?php foreach ($d['stations'] as $i => $st): $x = $xs[$i]; ?>
          <g class="dio-st<?= $st['id'] === 'site' ? ' is-now' : '' ?>" data-st="<?= $i ?>" transform="translate(<?= $x ?> <?= $railY ?>)">
            <ellipse class="dio-plat" cx="0" cy="-12" rx="58" ry="5"/>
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
        <svg class="dio-train" data-dio-train viewBox="0 0 330 44" aria-hidden="true">
          <defs><radialGradient id="t-beam" cx="0" cy=".5" r="1"><stop offset="0" stop-color="#FFF6D8" stop-opacity=".9"/><stop offset="1" stop-color="#FFF6D8" stop-opacity="0"/></radialGradient></defs>
          <ellipse cx="166" cy="41" rx="164" ry="3" class="t-shadow"/>
          <path class="t-beam" d="M326 26 L420 14 L420 40Z" fill="url(#t-beam)"/>
            <g class="t-car">
              <rect x="4" y="6" width="76" height="28" rx="4" class="t-coach"/>
              <rect x="4" y="11" width="76" height="9" class="t-band"/>
              <rect x="10" y="12" width="10" height="7" rx="1.5" class="t-win"/>
              <rect x="24" y="12" width="10" height="7" rx="1.5" class="t-win"/>
              <rect x="38" y="12" width="10" height="7" rx="1.5" class="t-win"/>
              <rect x="52" y="12" width="10" height="7" rx="1.5" class="t-win"/>
              <rect x="66" y="12" width="10" height="7" rx="1.5" class="t-win"/>
              <rect x="76" y="22" width="4" height="10" class="t-door"/>
              <rect x="4" y="27" width="76" height="2" class="t-redline"/>
              <rect x="80" y="24" width="4" height="3" class="t-coupler"/>
            </g>
            <g class="t-car">
              <rect x="84" y="6" width="76" height="28" rx="4" class="t-coach"/>
              <rect x="84" y="11" width="76" height="9" class="t-band"/>
              <rect x="90" y="12" width="10" height="7" rx="1.5" class="t-win"/>
              <rect x="104" y="12" width="10" height="7" rx="1.5" class="t-win"/>
              <rect x="118" y="12" width="10" height="7" rx="1.5" class="t-win"/>
              <rect x="132" y="12" width="10" height="7" rx="1.5" class="t-win"/>
              <rect x="146" y="12" width="10" height="7" rx="1.5" class="t-win"/>
              <rect x="156" y="22" width="4" height="10" class="t-door"/>
              <rect x="84" y="27" width="76" height="2" class="t-redline"/>
              <rect x="160" y="24" width="4" height="3" class="t-coupler"/>
            </g>
            <g class="t-car">
              <rect x="164" y="6" width="76" height="28" rx="4" class="t-coach"/>
              <rect x="164" y="11" width="76" height="9" class="t-band"/>
              <rect x="170" y="12" width="10" height="7" rx="1.5" class="t-win"/>
              <rect x="184" y="12" width="10" height="7" rx="1.5" class="t-win"/>
              <rect x="198" y="12" width="10" height="7" rx="1.5" class="t-win"/>
              <rect x="212" y="12" width="10" height="7" rx="1.5" class="t-win"/>
              <rect x="226" y="12" width="10" height="7" rx="1.5" class="t-win"/>
              <rect x="236" y="22" width="4" height="10" class="t-door"/>
              <rect x="164" y="27" width="76" height="2" class="t-redline"/>
              <rect x="240" y="24" width="4" height="3" class="t-coupler"/>
            </g>
          <g class="t-loco">
            <path d="M244 34 L244 9 Q244 5 248 5 L304 5 Q312 5 318 12 L326 24 Q328 28 326 34Z" class="t-red"/>
            <path d="M306 9 L313 9 Q316 10 319 15 L323 22 L306 22Z" class="t-glass"/>
            <rect x="252" y="11" width="12" height="9" rx="1.5" class="t-win t-win--loco"/>
            <rect x="270" y="12" width="28" height="3" rx="1.5" class="t-grille"/><rect x="270" y="17" width="28" height="3" rx="1.5" class="t-grille"/>
            <rect x="244" y="26" width="82" height="2" class="t-white"/>
            <circle cx="323" cy="30" r="1.8" class="t-lamp"/>
            <rect x="262" y="1" width="36" height="4" rx="1.5" class="t-roof"/>
            <path d="M268 1 L282 -22 L294 -22 M278 1 L282 -22" class="t-pant"/>
          </g>
          <g class="t-wheels" data-dio-wheels><g class="t-wh" transform="translate(16 36)"><circle r="4"/><path d="M-3 0 H3 M0 -3 V3"/></g><g class="t-wh" transform="translate(26 36)"><circle r="4"/><path d="M-3 0 H3 M0 -3 V3"/></g><g class="t-wh" transform="translate(58 36)"><circle r="4"/><path d="M-3 0 H3 M0 -3 V3"/></g><g class="t-wh" transform="translate(68 36)"><circle r="4"/><path d="M-3 0 H3 M0 -3 V3"/></g><g class="t-wh" transform="translate(96 36)"><circle r="4"/><path d="M-3 0 H3 M0 -3 V3"/></g><g class="t-wh" transform="translate(106 36)"><circle r="4"/><path d="M-3 0 H3 M0 -3 V3"/></g><g class="t-wh" transform="translate(138 36)"><circle r="4"/><path d="M-3 0 H3 M0 -3 V3"/></g><g class="t-wh" transform="translate(148 36)"><circle r="4"/><path d="M-3 0 H3 M0 -3 V3"/></g><g class="t-wh" transform="translate(176 36)"><circle r="4"/><path d="M-3 0 H3 M0 -3 V3"/></g><g class="t-wh" transform="translate(186 36)"><circle r="4"/><path d="M-3 0 H3 M0 -3 V3"/></g><g class="t-wh" transform="translate(218 36)"><circle r="4"/><path d="M-3 0 H3 M0 -3 V3"/></g><g class="t-wh" transform="translate(228 36)"><circle r="4"/><path d="M-3 0 H3 M0 -3 V3"/></g><g class="t-wh" transform="translate(258 36)"><circle r="4.4"/><path d="M-3.2 0 H3.2 M0 -3.2 V3.2"/></g><g class="t-wh" transform="translate(270 36)"><circle r="4.4"/><path d="M-3.2 0 H3.2 M0 -3.2 V3.2"/></g><g class="t-wh" transform="translate(300 36)"><circle r="4.4"/><path d="M-3.2 0 H3.2 M0 -3.2 V3.2"/></g><g class="t-wh" transform="translate(312 36)"><circle r="4.4"/><path d="M-3.2 0 H3.2 M0 -3.2 V3.2"/></g></g>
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
