<?php /** @var array $c */ $h = $c['hero'];
/* Text- und Pfadblock werden zweimal ausgegeben: einmal normal (dunkel) und einmal
   als weisse Kopie im Film-Layer. So wird der Name weiss, sobald der Film ihn erreicht. */
$textBlock = function (bool $copy) use ($h): void { ?>
      <div class="hero__text">
        <<?= $copy ? 'p' : 'h1' ?> class="hero__name"><span><?= e($h['first']) ?></span> <span><?= e($h['last']) ?></span></<?= $copy ? 'p' : 'h1' ?>>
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
                 poster="/assets/media/hero/hero-poster.jpg" aria-label="Film: Flug über Schweizer Berge, ein Dorf, ein roter Zug auf einem Viadukt und ein Bergsee">
            <source src="/assets/media/hero/schweiz-flug-720.mp4" type="video/mp4">
            <source src="/assets/media/hero/schweiz-flug-720.webm" type="video/webm">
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
    <span class="hero__scroll" aria-hidden="true">Weiter scrollen</span>
  </div>
  <span class="hero__snap hero__snap--start" aria-hidden="true"></span>
  <span class="hero__snap" aria-hidden="true"></span>
</section>
