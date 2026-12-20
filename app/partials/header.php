<?php /** @var array $c */ $home = $home ?? true; $prefix = $home ? '' : '/'; ?>
<header class="site-header" data-header>
  <div class="wrap site-header__inner">
    <a class="brand" href="/" aria-label="Adam Dolinsky, zur Startseite">
      <img src="/assets/img/brand/ad_logo.svg" alt="" width="31" height="25">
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
