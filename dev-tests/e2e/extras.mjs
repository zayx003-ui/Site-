// Contrôles des améliorations de décembre : partiels, objectifs, Ma journée, Et si, révisions, NEW, sons.
import { chromium, serve, newPage } from './lib.mjs';
const { srv, url } = await serve(); const b = await chromium.launch(); const S = process.argv[2] || '.';
let fail = 0; const ok = (c, m, x = '') => { console.log((c ? 'PASS ' : 'FAIL ') + m + ' ' + x); if (!c) fail++; };
const go = async (page, v) => { await page.goto(url + `/index.html?v=${v}#testkey`); await page.waitForSelector('#main > *:not(.boot)'); await page.waitForTimeout(500); };
{
  const { page, errors } = await newPage(b, { w: 1366, h: 900 });
  await go(page, 'dashboard');
  ok(await page.locator('.exam-card').count() === 1, 'accueil : carte Mode partiels');
  ok(/jour|heure/.test(await page.locator('.exam-unit').innerText()), 'partiels : compte à rebours');
  ok(await page.locator('.goals-ue .goal-row').count() === 5, 'objectifs : 5 UE');
  await page.selectOption('.goal-sel >> nth=0', '12'); await page.waitForTimeout(400);
  ok(/Il faut|assuré|hors/.test(await page.locator('.goal-txt').first().innerText()), 'objectifs : note à viser affichée');
  ok(await page.locator('.hero .can-goal').count() === 1, 'objectif : trait rose sur la canette');
  ok(await page.locator('.tl-gap').count() >= 1, 'accueil : pause entre deux cours');
  // Nouvelle note simulée : on retire une note de la liste « vue »
  await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('bc.seen')); s.shift(); localStorage.setItem('bc.seen', JSON.stringify(s)); });
  await page.reload(); await page.waitForSelector('.hero'); await page.waitForTimeout(400);
  ok(await page.locator('.new-badge').count() >= 1, 'badge NEW après une nouvelle note');
  await page.screenshot({ path: `${S}/x-dash.png` });
  await go(page, 'planning');
  await page.click('.seg button:has-text("Ma journée")'); await page.waitForTimeout(300);
  ok(await page.locator('.story-card').count() >= 1, 'planning : vue Ma journée');
  ok(await page.locator('.story-gap').count() >= 1, 'Ma journée : pauses');
  await page.screenshot({ path: `${S}/x-story.png` });
  await go(page, 'notes');
  ok(await page.locator('.ue-card .can').count() === 5, 'notes : canettes dans les UE');
  await page.locator('.res-toggle').first().click(); await page.waitForTimeout(200);
  ok(await page.locator('.rank-badge').count() >= 1, 'notes : classement estimé');
  ok(await page.locator('.page-head .btn:has-text("Bilan PDF")').count() === 1, 'notes : bouton Bilan PDF');
  await page.screenshot({ path: `${S}/x-notes.png` });
  await go(page, 'sim');
  await page.click('.seg button:has-text("Et si")'); await page.waitForTimeout(200);
  const before = await page.locator('.whatif-gen .bigscore-v').innerText();
  await page.locator('.whatif-ev input').first().fill('20'); await page.waitForTimeout(200);
  const after = await page.locator('.whatif-gen .bigscore-v').innerText();
  ok(before !== after, 'Et si : la moyenne se recalcule', `${before} → ${after}`);
  await page.screenshot({ path: `${S}/x-whatif.png` });
  await go(page, 'revisions');
  ok(await page.locator('.rv-q').count() >= 30, 'révisions : questions');
  await page.locator('.rv-q').first().getByRole('button', { name: 'Je ne comprends pas' }).click();
  ok(await page.locator('.rv-q').first().locator('.rv-panel.rv-why').isVisible(), 'révisions : explication');
  await go(page, 'settings');
  ok(await page.locator('#sw-sound').count() === 1, 'réglages : option sons');
  const bg = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--bg').trim());
  ok(bg.toUpperCase() === '#F4EFFF', 'couleur par page (réglages)', bg);
  ok(errors.length === 0, 'aucune erreur JS', errors.join(' | '));
}
await b.close(); srv.close(); console.log(fail ? fail + ' échec(s)' : 'extras : tout est OK');
