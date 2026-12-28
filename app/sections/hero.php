<?php /** @var array $c */ $h = $c['hero'];
/* Text- und Pfadblock werden zweimal ausgegeben: einmal normal (dunkel) und einmal
   als weisse Kopie im Film-Layer. So wird der Name weiss, sobald der Film ihn erreicht. */
$textBlock = function (bool $copy) use ($h): void { ?>
      <div class="hero__text">
<?php if ($copy): ?>
        <p class="hero__name"><span><?= e($h['first']) ?></span> <span><?= e($h['last']) ?></span></p>
<?php else: ?>
        <h1 class="hero__name" data-name><span><?= e($h['first']) ?></span> <span><?= e($h['last']) ?></span></h1>
<?php endif; ?>
        <div class="hero__sub">
        <p class="hero__role"><?= e($h['role']) ?> <small><?= e($h['role_note']) ?></small></p>
        <p class="hero__lead"><?= e($h['lead']) ?></p>
        </div>
      </div>
<?php };
$pathsBlock = function (bool $copy) use ($h): void { ?>
    <div class="wrap hero__paths"<?= $copy ? '' : ' data-paths' ?>>
<?php foreach ($h['paths'] as $p): ?>
      <a class="path" href="<?= e($p['href']) ?>" data-mode-link="<?= e($p['mode']) ?>"<?= $copy ? ' tabindex="-1"' : '' ?>>
        <span class="path__kicker"><?= e($p['kicker']) ?></span>
        <span class="path__label"><?= e($p['label']) ?><span class="arrow" aria-hidden="true">→</span></span>
      </a>
<?php endforeach; ?>
    </div>
<?php };
?>
<section class="hero" id="start" data-hero data-section="01" aria-label="Einstieg">
  <div class="hero__stage" data-stage>
    <div class="wrap grid hero__grid">
<?php $textBlock(false); ?>
      <div class="hero__frame" data-frame>
        <div class="hero__film" data-film>
         <div class="hero__inner" data-film-inner>
          <video class="hero__video" data-video autoplay muted loop playsinline preload="auto"
                 poster="/assets/media/hero/eine-linie-anfang.jpg" data-still="/assets/media/hero/eine-linie-still.jpg"
                 data-a="2.1,23.4,25.7,27.2" data-gross="/assets/media/hero/eine-linie-1080.mp4"
                 aria-label="Film: Eine gezeichnete Linie wird zum Kabel einer Live-Regie, zur Bahnlinie durch die Alpen, zur Flugroute über den Pazifik, zum Weg durch ein Archiv und ein leuchtendes Netz und formt am Schluss über einem Grat ein A">
            <source src="/assets/media/hero/eine-linie-720.mp4" type="video/mp4">
          </video>
          <div class="hero__shade" data-shade aria-hidden="true"></div>
          <div class="hero__inverse" aria-hidden="true">
            <div class="wrap grid hero__grid">
<?php $textBlock(true); ?>
              <div class="hero__frame"></div>
            </div>
<?php $pathsBlock(true); ?>
          </div>
         </div>
        </div>
        <div class="hero__filmbar" data-filmbar>
            <button class="hero__toggle" type="button" data-video-toggle aria-pressed="false">
              <span class="hero__toggle-icon" aria-hidden="true"></span><span data-video-label>Film pausieren</span>
            </button>
            <span class="hero__caption"><?= e($h['film']['label']) ?> · <?= e($h['film']['caption']) ?></span>
        </div>
      </div>
    </div>
<?php $pathsBlock(false); ?>
    <svg class="hero__mark" data-mark viewBox="0 0 31.27 24.64" aria-hidden="true"><path d="M12.17,21.54l-4.73,3.1H0L12.92,1.59c1.19-2.12,4.24-2.12,5.43,0l12.92,23.05h-6.05l-7.47-4.89,6.3-4.36-9.06-6.27-1.02-.71c-.76-.53-1.8.01-1.8.94v12.19Z"/><path opacity=".78" d="M31.27 24.64 25.22 24.64 17.75 19.75 25.52 14.38 27.36 17.68Z"/><path opacity=".5" d="M21.68 15.39 16.34 18.83 14.45 20.05 13.66 20.56 13.66 10.22 15.29 11.27Z"/></svg>
    <span class="hero__scroll" aria-hidden="true">Weiter scrollen</span>
  </div>
  <span class="hero__snap hero__snap--start" aria-hidden="true"></span>
  <span class="hero__snap" aria-hidden="true"></span>
</section>
