<?php /** @var array $c */ $u = $c['ueber']; ?>
<section class="section ueber" id="ueber-mich" data-section="05" aria-labelledby="ueber-title">
  <div class="wrap">
    <header class="section__head">
      <span class="section__no">05</span>
      <h2 class="section__title" id="ueber-title"><?= e($u['title']) ?></h2>
    </header>
    <div class="grid ueber__grid">
      <div class="portrait reveal" role="img" aria-label="Platzhalter für Portrait">
        <span class="portrait__label">Portrait folgt</span>
      </div>
      <div class="ueber__text">
        <p class="statement statement--sm reveal"><?= e($u['lead']) ?></p>
        <div class="values">
<?php foreach ($u['values'] as $v): ?>
          <div class="values__item reveal">
            <h3 class="h4"><?= e($v['title']) ?></h3>
            <p><?= e($v['text']) ?></p>
          </div>
<?php endforeach; ?>
        </div>
      </div>
    </div>
    <ol class="line reveal" aria-label="Werdegang">
<?php foreach ($u['line'] as $s): ?>
      <li class="line__stop<?= !empty($s['placeholder']) ? ' is-placeholder' : '' ?>">
        <span class="line__when"><?= e($s['when']) ?></span>
        <span class="line__what"><?= e($s['what']) ?></span>
      </li>
<?php endforeach; ?>
    </ol>
  </div>
</section>
