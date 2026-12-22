<?php /** @var array $c */ $k = $c['kontakt']; $live = is_public_release(); ?>
<section class="section kontakt" id="kontakt" data-section="06" aria-labelledby="kontakt-title">
  <div class="wrap">
   <div class="snap-panel" data-slide>
    <header class="section__head">
      <span class="section__no">06</span>
      <span class="section__title">Kontakt</span>
    </header>
    <div class="snap-body">
    <h2 class="kontakt__title reveal" id="kontakt-title"><?= e($k['title']) ?></h2>
    <div class="weiche reveal">
<?php foreach ($k['paths'] as $p): ?>
      <div class="weiche__item">
        <h3 class="h3"><?= e($p['title']) ?></h3>
        <p><?= e($p['text']) ?></p>
        <a class="btn<?= $p['mode'] === 'stelle' ? ' btn--ghost' : '' ?>" href="#kontakt-form" data-mode-link="<?= e($p['mode']) ?>"><?= e($p['cta']) ?> <span class="arrow" aria-hidden="true">→</span></a>
      </div>
<?php endforeach; ?>
    </div>
    </div>
   </div>
    <div class="kontakt__more" data-slide>
    <ol class="steps4 reveal" aria-label="So arbeiten wir zusammen">
<?php foreach ($k['process'] as $i => $st): ?>
      <li><span class="steps4__no"><?= sprintf('%02d', $i + 1) ?></span><b><?= e($st['n']) ?></b><p><?= e($st['t']) ?></p></li>
<?php endforeach; ?>
    </ol>
<?php $f = $k['faq']; ?>
    <div class="ask reveal" data-ask>
      <div class="ask__head">
        <h3 class="h3"><?= e($f['title']) ?></h3>
        <div class="ask__modes" role="group" aria-label="Ich bin">
          <button type="button" aria-pressed="true" data-ask-mode="k">Ich suche Unterstützung</button>
          <button type="button" aria-pressed="false" data-ask-mode="h">Ich rekrutiere</button>
        </div>
      </div>
<?php foreach (['k', 'h'] as $m): ?>
      <dl class="ask__list" data-ask-list="<?= $m ?>"<?= $m === 'h' ? ' hidden' : '' ?>>
<?php foreach ($f[$m] as $qi => $qa): ?>
        <div class="ask__item">
          <dt><button type="button" aria-expanded="<?= $qi === 0 ? 'true' : 'false' ?>" aria-controls="ask-<?= $m . $qi ?>" data-ask-q><?= e($qa['q']) ?><span aria-hidden="true">+</span></button></dt>
          <dd id="ask-<?= $m . $qi ?>"<?= $qi === 0 ? '' : ' hidden' ?>><?= e($qa['a']) ?> <small>Quelle: <?= e($qa['s']) ?></small></dd>
        </div>
<?php endforeach; ?>
      </dl>
<?php endforeach; ?>
      <p class="note"><?= e($f['note']) ?></p>
    </div>
    </div>
    <div class="grid kontakt__grid" data-slide>
      <form class="form reveal" id="kontakt-form" method="post" action="#kontakt" data-form data-live="<?= $live ? '1' : '0' ?>" novalidate>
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
