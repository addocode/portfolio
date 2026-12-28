<?php /** @var array $c */ ?>
<footer class="site-footer">
  <div class="site-footer__visual">
    <picture>
      <source type="image/webp" srcset="/assets/media/hero/bergsee.webp">
      <img src="/assets/media/hero/bergsee.jpg" alt="" width="1280" height="720" loading="lazy" decoding="async">
    </picture>
    <p class="site-footer__word" aria-hidden="true">dolinsky.ch</p>
  </div>
  <div class="wrap site-footer__bar">
    <nav aria-label="Rechtliches">
      <a href="/projekte/">Projekte</a>
      <a href="/lebenslauf">Lebenslauf</a>
      <a href="/impressum">Impressum</a>
      <a href="/datenschutz">Datenschutz</a>
    </nav>
    <p><?= e($c['kontakt']['place']) ?></p>
    <p>© <?= date('Y') ?> Adam Dolinsky</p>
  </div>
</footer>
<?php if (!is_public_release()): ?>
<div class="envbadge" role="note">
  <strong><?= site_env() === 'test' ? 'TEST' : 'DEV' ?></strong> <?= e(preg_replace("/^.*· /", "", SITE_VERSION)) ?><span> · <?= e(DEPLOY_MARK) ?> · nicht öffentlich · <a href="/ideen/" style="color:inherit">Ideen</a></span>
</div>
<?php endif; ?>
<?php if (!empty($home)): ?><script src="<?= e(asset('assets/js/landschaft.js')) ?>" defer></script>
<script src="<?= e(asset('assets/js/netz.js')) ?>" defer></script>
<script src="<?= e(asset('assets/js/punkte.js')) ?>" defer></script>
<?php endif; ?>
<?php if (!empty($alpen)): ?><script src="<?= e(asset('assets/js/alpen.js')) ?>" defer></script>
<?php endif; ?>
<script src="<?= e(asset('assets/js/site.js')) ?>" defer></script>
<?php if (!empty($home)): ?><script src="<?= e(asset('assets/js/deck.js')) ?>" defer></script>
<?php endif; ?><script src="<?= e(asset('assets/js/aura.js')) ?>" defer></script>
</body>
</html>
