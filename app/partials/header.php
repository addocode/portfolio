<?php /** @var array $c */ $home = $home ?? true; $prefix = $home ? '' : '/'; ?>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="ad-ocean" gradientUnits="userSpaceOnUse" x1="2" y1="25" x2="17" y2="0"><stop stop-color="#0B40DB"/><stop offset=".5" stop-color="#078EDC"/><stop offset="1" stop-color="#06DAC5"/></linearGradient></defs></svg>
<header class="site-header" data-header>
  <div class="wrap site-header__inner">
    <a class="brand" href="/" aria-label="Adam Dolinsky, zur Startseite">
      <img src="/assets/img/brand/ad_logo_ocean.svg" alt="" width="31" height="25">
      <span class="brand__ad">AD</span>
    </a>
    <nav class="mainnav" aria-label="Hauptnavigation" id="mainnav">
      <ul>
<?php foreach ($c['nav'] as $item): ?>
        <li><a href="<?= e($prefix) ?>#<?= e($item['id']) ?>" data-nav="<?= e($item['id']) ?>"><?= e($item['label']) ?></a></li>
<?php endforeach; ?>
      </ul>
    </nav>
    <div class="site-header__meta">
      <span class="lang"><span aria-current="true">DE</span><span class="lang__sep">/</span><span class="lang__off" title="Englische Version folgt">EN</span></span>
      <span class="counter" aria-hidden="true"><b data-counter>01</b> / 06</span>
      <button class="burger" type="button" aria-controls="mainnav" aria-expanded="false" data-burger>
        <span class="visually-hidden">Menü</span><span></span><span></span>
      </button>
    </div>
  </div>
</header>
