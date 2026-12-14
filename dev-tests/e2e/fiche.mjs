import { chromium, serve, newPage } from './lib.mjs';
const { srv, url } = await serve(); const b = await chromium.launch(); const S = process.argv[2] || '.';
let fail = 0; const ok = (c, m, x = '') => { console.log((c ? 'PASS ' : 'FAIL ') + m + ' ' + x); if (!c) fail++; };
for (const [w, hh, sc] of [[1366, 900, 'light'], [390, 844, 'dark']]) {
  const { page, errors } = await newPage(b, { w, h: hh, scheme: sc });
  await page.goto(url + '/index.html?v=revisions#testkey'); await page.waitForSelector('#main > *:not(.boot)'); await page.waitForTimeout(500);
  ok(await page.locator('.fx-pick-b').count() >= 2, `${w} choix des matières`);
  if (!(await page.locator('.fx-hero').count())) await page.click('.fx-pick-b:has-text("R3.12")');
  await page.waitForTimeout(300);
  ok(await page.locator('.fx-card:not(#fx-qcm)').count() === 8, `${w} 8 parties`);
  ok(await page.locator('.fx-fig svg').count() === 4, `${w} 4 schémas`);
  await page.locator('.fx-card .rv-st').first().click(); await page.waitForTimeout(200);
  ok((await page.locator('.fx-hero .small').innerText()).includes('1/8'), `${w} progression`);
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${w} pas de débordement`);
  await page.screenshot({ path: `${S}/f-top-${w}.png` });
  for (const id of ['glycemie', 'lipo', 'thyroide']) { await page.locator('#fx-' + id).scrollIntoViewIfNeeded(); await page.waitForTimeout(250); await page.locator('#fx-' + id).screenshot({ path: `${S}/f-${id}-${w}.png` }); }
  await page.click('.fx-pick-b:has-text("R3.03")'); await page.waitForTimeout(300);
  ok(await page.locator('.rv-q').count() >= 30, `${w} R3.03 toujours là`);
  ok(errors.length === 0, `${w} aucune erreur`, errors.join('|'));
}
await b.close(); srv.close(); console.log(fail ? fail + ' échec(s)' : 'fiche : OK');
