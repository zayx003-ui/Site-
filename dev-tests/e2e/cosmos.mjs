import { chromium, serve, newPage } from './lib.mjs';
const { srv, url } = await serve(); const b = await chromium.launch(); const S = process.argv[2] || '.';
let fail = 0; const ok = (c, m, x = '') => { console.log((c ? 'PASS ' : 'FAIL ') + m + ' ' + x); if (!c) fail++; };
for (const [w, hh] of [[1366, 800], [390, 844]]) {
  const { page, errors } = await newPage(b, { w, h: hh });
  await page.goto(url + '/index.html#testkey'); await page.waitForSelector('.cx-intro'); await page.waitForTimeout(1200);
  ok(await page.evaluate(() => document.documentElement.dataset.look === 'cosmos' && document.documentElement.dataset.theme === 'dark'), `${w} cosmos sombre par défaut`);
  const H = await page.evaluate(() => document.querySelector('.cx-intro').offsetHeight);
  for (const [i, f] of [[0, 0], [1, 0.3], [2, 0.55], [3, 0.9]]) { await page.evaluate((y) => scrollTo(0, y), Math.round((H - hh) * f)); await page.waitForTimeout(600); await page.screenshot({ path: `${S}/c${i}-${w}.png` }); }
  const say = await page.evaluate(() => { const e = document.querySelector('.cx-say'); return e.offsetTop + e.offsetHeight * 0.55; });
  await page.evaluate((y) => scrollTo(0, y), Math.round(say)); await page.waitForTimeout(600); await page.screenshot({ path: `${S}/c4-${w}.png` });
  ok(await page.locator('.cx-say .w.on').count() > 3, `${w} bilan qui s'allume`);
  await page.locator('.cx-eye').scrollIntoViewIfNeeded(); await page.evaluate(() => document.querySelector('.cx-eye').scrollIntoView({ block: 'center' })); await page.mouse.move(w * 0.9, hh * 0.2); await page.waitForTimeout(900); await page.screenshot({ path: `${S}/c5-${w}.png` });
  ok((await page.locator('.cx-iris').getAttribute('transform') || '').includes('translate('), `${w} œil qui suit`);
  await page.click('.cx-skip').catch(() => {}); 
  await page.evaluate(() => document.querySelector('.cx-board').scrollIntoView()); await page.waitForTimeout(500); await page.screenshot({ path: `${S}/c6-${w}.png` });
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${w} pas de débordement`);
  for (const v of ['notes', 'revisions', 'planning']) { await page.goto(url + `/index.html?v=${v}#testkey`); await page.waitForTimeout(900); await page.screenshot({ path: `${S}/c-${v}-${w}.png` }); }
  ok(errors.length === 0, `${w} aucune erreur`, errors.join('|'));
}
await b.close(); srv.close(); console.log(fail ? fail + ' échec(s)' : 'cosmos : OK');
