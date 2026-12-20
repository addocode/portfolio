<?php /** @var array $c */ $k = $c['kontakt']; $live = is_public_release(); ?>
<section class="section kontakt" id="kontakt" data-section="06" aria-labelledby="kontakt-title">
  <div class="wrap">
    <header class="section__head">
      <span class="section__no">06</span>
      <span class="section__title">Kontakt</span>
    </header>
    <h2 class="kontakt__title reveal" id="kontakt-title"><?= e($k['title']) ?></h2>
    <div class="grid kontakt__grid">
      <form class="form reveal" method="post" action="#kontakt" data-form data-live="<?= $live ? '1' : '0' ?>" novalidate>
        <fieldset class="toggle">
          <legend class="visually-hidden">Anliegen</legend>
<?php $first = true; foreach ($k['modes'] as $val => $label): ?>
          <label class="toggle__opt"><input type="radio" name="anliegen" value="<?= e($val) ?>"<?= $first ? ' checked' : '' ?>><span><?= e($label) ?></span></label>
<?php $first = false; endforeach; ?>
        </fieldset>
        <div class="field"><label for="f-name">Name</label><input id="f-name" name="name" type="text" autocomplete="name" required></div>
        <div class="field"><label for="f-mail">E-Mail</label><input id="f-mail" name="email" type="email" autocomplete="email" required></div>
        <div class="field"><label for="f-org" data-org-label>Firma</label><input id="f-org" name="firma" type="text" autocomplete="organization"></div>
        <div class="field"><label for="f-msg">Nachricht</label><textarea id="f-msg" name="nachricht" rows="4" required></textarea></div>
        <button class="btn" type="submit">Nachricht senden <span class="arrow" aria-hidden="true">→</span></button>
        <p class="form__status" data-form-status role="status" aria-live="polite"><?php if (!$live): ?>Testumgebung: Dieses Formular sendet nichts.<?php endif; ?></p>
      </form>
      <div class="kontakt__direct reveal">
        <a class="kontakt__mail" href="mailto:<?= e($k['email']) ?>"><?= e($k['email']) ?></a>
        <p class="kontakt__line"><?= e($k['place']) ?></p>
        <a class="kontakt__line kontakt__link" href="<?= e($k['linkedin']) ?>" rel="noopener" target="_blank">LinkedIn <span aria-hidden="true">↗</span><span class="visually-hidden"> (öffnet in neuem Fenster)</span></a>
        <p class="kontakt__status"><span class="dot" aria-hidden="true"></span><?= e($k['status']) ?></p>
      </div>
    </div>
  </div>
</section>
