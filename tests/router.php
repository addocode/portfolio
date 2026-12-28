<?php
// Lokaler Router für `php -S localhost:8000 tests/router.php` (bildet .htaccess nach).
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
if (preg_match('#^/(app|content|docs|tests)(/|$)#', $path) || preg_match('#(^|/)\.#', $path) || preg_match('#\.(md|yml|yaml|sh|py|log)$#', $path)) {
    http_response_code(403); echo 'Forbidden'; return true;
}
$root = dirname(__DIR__);
if (preg_match('#^/projekte/([a-z0-9-]+)/?$#', $path, $m)) {
    $_GET['slug'] = $m[1]; require "$root/projekt.php"; return true;
}
if (preg_match('#^/([a-z0-9-]+)/?$#', $path, $m) && is_file("$root/{$m[1]}.php")) {
    require "$root/{$m[1]}.php"; return true;
}
if ($path === '/' ) { require "$root/index.php"; return true; }
if (!file_exists($root . $path)) { require "$root/404.php"; return true; }
return false;
