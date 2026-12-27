<?php /** @var array $c */ $p = $c['profil']; $o = $p['orchestra']; ?>
<section class="section profil" id="profil" data-section="02" aria-labelledby="profil-title">
  <div class="wrap">
   <div class="snap-panel" data-slide>
    <header class="section__head">
      <span class="section__no">02</span>
      <h2 class="section__title" id="profil-title">Profil</h2>
    </header>
    <div class="snap-body">
    <p class="statement reveal"><?= e($p['statement']) ?></p>
    <dl class="facts reveal">
<?php foreach ($p['facts'] as $f): ?>
      <div class="facts__item">
        <dt><?= e($f['k']) ?></dt>
        <dd><?= e($f['v']) ?><?php if (!empty($f['status'])): ?> <span class="tag"><?= e($f['status']) ?></span><?php endif; ?></dd>
      </div>
<?php endforeach; ?>
    </dl>
    </div>
   </div>

    <div class="grid orchestra snap-panel snap-panel--solo" data-slide data-tone="dark" data-pin="150" data-pin-name="orchestra">
      <div class="orchestra__text reveal">
        <h3 class="h3"><?= e($o['title']) ?></h3>
        <p><?= e($o['text']) ?></p>
        <ol class="orch-run" data-orch-run>
<?php foreach ($o['run'] as $ri => $st): ?>
          <li data-run="<?= $ri ?>" data-n="<?= (int) $st['n'] ?>" data-s="<?= e(implode(',', $st['s'])) ?>"><span class="orch-run__no"><?= sprintf('%02d', $ri + 1) ?></span><b><?= e($st['who']) ?></b><span><?= e($st['do']) ?></span></li>
<?php endforeach; ?>
        </ol>
        <p class="orch-run__note"><?= e($o['run_note']) ?></p>
      </div>
      <figure class="orchestra__figure netz-fig">
        <div class="netz" data-netz role="group" aria-label="Schematisches neuronales Netz: Fähigkeiten von Adam, Basiswissen der Sprachmodelle, KI-Modelle und Werkzeuge">
          <canvas data-netz-base aria-hidden="true"></canvas>
          <canvas data-netz-live aria-hidden="true"></canvas>
          <span class="netz__cap netz__cap--l" data-cap="skills">Meine Fähigkeiten</span>
          <span class="netz__cap netz__cap--c" data-cap="net">Basiswissen der Sprachmodelle</span>
          <span class="netz__cap" data-cap="ki">KI-Modelle</span>
          <span class="netz__cap" data-cap="tool">Werkzeuge</span>
<?php foreach ($o['skills'] as $i => $s): ?>
          <button type="button" class="netz__n netz__n--skill" data-skill="<?= $i ?>"><b><?= e($s) ?></b></button>
<?php endforeach; ?>
<?php foreach ($o['nodes'] as $i => $n): ?>
          <button type="button" class="netz__n" data-node="<?= $i ?>"><b><?= e($n['label']) ?></b><small><?= e($n['role']) ?></small></button>
<?php endforeach; ?>
          <span class="netz__core" data-core><svg viewBox="0 0 31.27 24.64" aria-hidden="true"><path d="M12.17,21.54l-4.73,3.1H0L12.92,1.59c1.19-2.12,4.24-2.12,5.43,0l12.92,23.05h-6.05l-7.47-4.89,6.3-4.36-9.06-6.27-1.02-.71c-.76-.53-1.8.01-1.8.94v12.19Z"/><path fill="#142D54" d="M31.27 24.64 25.22 24.64 17.75 19.75 25.52 14.38 27.36 17.68Z"/><path fill="#7DD64D" d="M21.68 15.39 16.34 18.83 14.45 20.05 13.66 20.56 13.66 10.22 15.29 11.27Z"/></svg><b><?= e($o['center']) ?></b></span>
        </div>
        <figcaption>Schematische Darstellung, Rollen in diesem Projekt, Stand Dezember 2026</figcaption>
      </figure>
    </div>
  </div>
</section>
