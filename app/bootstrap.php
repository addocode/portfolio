<?php
/**
 * Power Site dolinsky.ch · PS-PROT-001 Design Proof of Concept V0.1
 *
 * Gemeinsamer Einstieg für alle Seiten: Umgebung erkennen, Inhalte laden,
 * kleine Helfer für Templates bereitstellen. Kein Framework, kein Build-Schritt.
 */

declare(strict_types=1);

const SITE_ROOT = __DIR__ . '/..';
const SITE_VERSION = 'PS-PROT-001 · V0.11';
const DEPLOY_MARK = 'Abendfahrt, Projektpunkte, Zeitregler, Lebenslauf mit Alpenfoto · 28.12.2026';

/**
 * Umgebung anhand des Hostnamens:
 *   dev  = lokal (php -S localhost:8000)
 *   test = staging.dolinsky.ch (passwortgeschützt, noindex)
 *   prod = dolinsky.ch (noch NICHT freigegeben für dieses Design)
 */
function site_env(): string
{
    $host = strtolower((string)($_SERVER['HTTP_HOST'] ?? ''));
    if ($host === '' || str_starts_with($host, 'localhost') || str_starts_with($host, '127.0.0.1')) {
        return 'dev';
    }
    if (str_starts_with($host, 'staging.')) {
        return 'test';
    }
    return 'prod';
}

/** Alles ausser PROD wird nie indexiert, sendet keine Formulare und misst nichts. */
function is_public_release(): bool
{
    return site_env() === 'prod';
}

function e(?string $value): string
{
    return htmlspecialchars((string)$value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

/** Asset-URL mit Cache-Busting über das Änderungsdatum der Datei. */
function asset(string $path): string
{
    $path = ltrim($path, '/');
    $file = SITE_ROOT . '/' . $path;
    $v = is_file($file) ? (string)filemtime($file) : SITE_VERSION;
    return '/' . $path . '?v=' . rawurlencode($v);
}

/** Inhalte (Texte, Projekte, Navigation) liegen getrennt von der Gestaltung. */
function content(): array
{
    static $content = null;
    if ($content === null) {
        $content = require SITE_ROOT . '/content/de.php';
    }
    return $content;
}

function partial(string $name, array $vars = []): void
{
    extract($vars, EXTR_SKIP);
    $c = content();
    require SITE_ROOT . '/app/partials/' . $name . '.php';
}

function section(string $name, array $vars = []): void
{
    extract($vars, EXTR_SKIP);
    $c = content();
    require SITE_ROOT . '/app/sections/' . $name . '.php';
}

/** Responsives Bild aus assets/img/projects/<slug>-{900,1500}.webp + JPG-Fallback. */
function picture(string $slug, string $alt, string $sizes = '(min-width: 1024px) 50vw, 100vw', string $class = ''): string
{
    $base = 'assets/img/projects/' . $slug;
    return '<picture' . ($class ? ' class="' . e($class) . '"' : '') . '>'
        . '<source type="image/webp" srcset="/' . $base . '-900.webp 900w, /' . $base . '-1500.webp 1500w" sizes="' . e($sizes) . '">'
        . '<img src="/' . $base . '-1500.jpg" alt="' . e($alt) . '" width="1500" height="898" loading="lazy" decoding="async">'
        . '</picture>';
}

// Sicherheits- und Indexierungs-Header (zusätzlich zu .htaccess).
if (!headers_sent()) {
    header('X-Content-Type-Options: nosniff');
    header('Referrer-Policy: strict-origin-when-cross-origin');
    if (!is_public_release()) {
        header('X-Robots-Tag: noindex, nofollow, noarchive');
        header('Cache-Control: no-cache, no-store, must-revalidate'); // TEST: nie veraltetes HTML ausliefern
    }
}
