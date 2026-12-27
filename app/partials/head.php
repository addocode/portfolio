<?php /** @var array $c */ $title = $title ?? $c['meta']['title']; ?>
<!doctype html>
<html lang="de" class="no-js">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title><?= e($title) ?></title>
  <meta name="description" content="<?= e($c['meta']['description']) ?>">
<?php if (!is_public_release()): ?>
  <meta name="robots" content="noindex, nofollow, noarchive">
<?php endif; ?>
  <meta name="theme-color" content="#F4F8FC">
  <link rel="icon" href="/assets/img/brand/ad_logo_ocean.svg" type="image/svg+xml">
  <link rel="preload" href="/assets/fonts/InterTight-var.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="<?= e(asset('assets/css/tokens.css')) ?>">
  <link rel="stylesheet" href="<?= e(asset('assets/css/site.css')) ?>">
  <!-- Keine Analytics, keine Drittanbieter-Ressourcen (Schriften lokal). -->
</head>
<body class="env-<?= e(site_env()) ?><?= isset($bodyClass) ? ' ' . e($bodyClass) : '' ?>">
<a class="skip" href="#main">Zum Inhalt springen</a>
<div class="gridlines" aria-hidden="true"><?php for ($i = 0; $i < 12; $i++): ?><span></span><?php endfor; ?></div>
