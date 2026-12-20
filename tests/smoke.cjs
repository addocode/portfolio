// Smoke-Test PS-PROT-001: Seiten laden, interne Links/Assets prüfen, JS-Fehler sammeln,
// Screenshots in 5 Breiten. Aufruf:
//   BASE=http://localhost:8000 node tests/smoke.cjs
//   BASE=https://staging.dolinsky.ch AUTH_USER=… AUTH_PASS=… node tests/smoke.cjs   (Zugang nur lokal setzen)
const { chromium } = require('playwright');
const fs = require('node:fs');

(async () => {

const BASE = process.env.BASE || 'http://localhost:8000';
const OUT = process.env.OUT || 'tests/output';
const widths = [1920, 1440, 1024, 768, 390];
const heights = { 1920: 1080, 1440: 900, 1024: 768, 768: 1024, 390: 844 };
const httpCredentials = process.env.AUTH_USER ? { username: process.env.AUTH_USER, password: process.env.AUTH_PASS } : undefined;
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const problems = [];
const report = { base: BASE, pages: {}, assets: {}, screenshots: [] };

for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: heights[w] }, deviceScaleFactor: 1, httpCredentials });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('response', r => { const u = r.url(); if (u.startsWith(BASE)) report.assets[u.replace(BASE, '')] = r.status(); });
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${OUT}/start-${w}.png` });
  report.screenshots.push(`start-${w}.png`);
  if (w === 1920 || w === 390) {
    // einmal durchscrollen, damit Einblendungen und lazy Bilder geladen sind
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 60)); } window.scrollTo({ top: 0, behavior: 'instant' }); });
    await page.waitForTimeout(1200);
    await page.screenshot({ path: `${OUT}/full-${w}.png`, fullPage: true });
    report.screenshots.push(`full-${w}.png`);
  }
  if (w === 1440) {
    // Kino-Effekt: Hero halb und ganz geöffnet
    const h = await page.evaluate(() => document.querySelector('[data-hero]').offsetHeight - innerHeight);
    for (const [name, f] of [['hero-mitte', .35], ['hero-offen', .9]]) {
      await page.evaluate(y => window.scrollTo({ top: y, behavior: 'instant' }), Math.round(h * f));
      await page.waitForTimeout(600);
      await page.screenshot({ path: `${OUT}/${name}-${w}.png` });
      report.screenshots.push(`${name}-${w}.png`);
    }
    for (const id of ['profil', 'kompetenzen', 'projekte', 'ueber-mich', 'kontakt']) {
      await page.evaluate(i => document.getElementById(i).scrollIntoView({ behavior: 'instant' }), id);
      await page.waitForTimeout(1500);
      await page.screenshot({ path: `${OUT}/${id}-${w}.png` });
      report.screenshots.push(`${id}-${w}.png`);
    }
  }
  if (errors.length) problems.push(`JS-Fehler bei ${w}px: ${errors.join(' | ')}`);
  report.pages[w] = { errors };
  await ctx.close();
}

// Interne Links und Unterseiten
const ctx = await browser.newContext({ httpCredentials });
const page = await ctx.newPage();
await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
const links = await page.$$eval('a[href]', as => as.map(a => a.getAttribute('href')));
for (const href of [...new Set(links)]) {
  if (href.startsWith('#')) {
    const ok = await page.$(href);
    if (!ok) problems.push(`Anker fehlt: ${href}`);
  } else if (href.startsWith('/')) {
    const r = await ctx.request.get(BASE + href.split('#')[0]);
    if (r.status() !== 200) problems.push(`Link ${href} -> ${r.status()}`);
  }
}
for (const [u, s] of Object.entries(report.assets)) if (s >= 400) problems.push(`Asset ${u} -> ${s}`);
// Interne Pfade müssen gesperrt sein
for (const p of ['/app/bootstrap.php', '/content/de.php', '/docs/DEPLOYMENT-TEST.md', '/tests/smoke.mjs', '/README.md', '/.git/HEAD', '/.htpasswd', '/.htaccess']) {
  const r = await ctx.request.get(BASE + p, { maxRedirects: 0 });
  report.assets['BLOCK ' + p] = r.status();
  if (r.status() === 200) problems.push(`Intern öffentlich: ${p}`);
}
await browser.close();
report.problems = problems;
fs.writeFileSync(`${OUT}/report.json`, JSON.stringify(report, null, 2));
console.log(problems.length ? 'PROBLEME:\n' + problems.join('\n') : 'OK: keine Probleme');
console.log('Screenshots:', report.screenshots.join(', '));
process.exit(problems.length ? 1 : 0);
})();
