// Contrôles de la 2e série : mascotte, saison, fond animé, danger, progression, succès, partage, widget.
import { chromium, serve, newPage } from './lib.mjs';
const { srv, url } = await serve(); const b = await chromium.launch(); const S = process.argv[2] || '.';
let fail = 0; const ok = (c, m, x = '') => { console.log((c ? 'PASS ' : 'FAIL ') + m + ' ' + x); if (!c) fail++; };
const go = async (page, v) => { await page.goto(url + `/index.html?v=${v}#testkey`); await page.waitForSelector('#main > *:not(.boot)'); await page.waitForTimeout(600); };
for (const [w, hh] of [[1366, 900], [390, 844]]) {
  const { page, errors } = await newPage(b, { look: 'canette', w, h: hh });
  await go(page, 'dashboard');
  ok(await page.locator('.hero .mascot').count() === 1, `${w} mascotte`);
  ok(await page.locator('.danger-card').count() === 1, `${w} ressource danger`);
  ok(await page.locator('.prog-head').count() === 1, `${w} courbe de progression`);
  ok(await page.locator('.hero .fizz i').count() > 5, `${w} fond animé`);
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${w} pas de débordement`);
  await page.screenshot({ path: `${S}/y-dash-${w}.png` });
  await page.evaluate(() => scrollTo(0, 1100)); await page.waitForTimeout(800); await page.screenshot({ path: `${S}/y-dash2-${w}.png` });
  await go(page, 'stats');
  ok(await page.locator('.ach').count() === 10, `${w} succès`);
  await go(page, 'widget');
  ok(await page.locator('.widget').count() === 1 && await page.locator('.sidebar').isHidden(), `${w} widget`);
  await page.screenshot({ path: `${S}/y-widget-${w}.png` });
  await go(page, 'settings');
  await page.selectOption('select[aria-label="Fond animé"]', 'confettis'); await page.waitForTimeout(200);
  await go(page, 'dashboard');
  ok(await page.locator('.fizz.fx-confettis').count() === 1, `${w} fond confettis`);
  await go(page, 'notes');
  const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 8000 }).catch(() => null), page.click('.head-acts .btn:has-text("Partager")')]);
  ok(!!dl, `${w} carte à partager (téléchargement)`);
  if (dl) await dl.saveAs(`${S}/carte.png`);
  ok(errors.length === 0, `${w} aucune erreur JS`, errors.join(' | '));
}
await b.close(); srv.close(); console.log(fail ? fail + ' échec(s)' : 'extras2 : tout est OK');
