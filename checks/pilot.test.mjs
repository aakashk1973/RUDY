import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { resolve, sep, extname } from 'node:path';
import { chromium } from 'playwright';

let browser, server, base;
const output = resolve('dist/observatory/browser');
const mime = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml'};

before(async () => {
  server = createServer(async (req, res) => {
    try {
      const pathname = new URL(req.url, 'http://localhost').pathname;
      if (!pathname.startsWith('/pilot/')) { res.writeHead(404).end(); return; }
      const file = resolve(output, '.' + (pathname.slice('/pilot'.length) === '/' ? '/index.html' : pathname.slice('/pilot'.length)));
      if (!file.startsWith(output + sep)) { res.writeHead(404).end(); return; }
      const bytes = await readFile(file);
      res.writeHead(200, {'Content-Type':mime[extname(file)] || 'application/octet-stream'}).end(bytes);
    } catch { res.writeHead(404).end(); }
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  base = 'http://127.0.0.1:' + server.address().port + '/pilot/';
  browser = await chromium.launch();
});

after(async () => { try { await browser?.close(); } finally { server?.closeAllConnections(); server?.close(); } });

test('Desktop: home → project → dataset; public source and deep-link reload', async () => {
  const page = await browser.newPage({viewport:{width:1440,height:1000}});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    await page.goto(base);
    await page.getByRole('heading', {name:'RUDY Urban Portal'}).waitFor();
    const projectLink = page.getByRole('link', {name:'Read about the project'});
    assert.equal(await projectLink.isVisible(), true);
    await projectLink.focus();
    await projectLink.press('Enter');
    await page.waitForURL('**/#/project');
    await page.getByRole('heading', {name:'AI-Driven Semantic 3D Mapping for Urban Digital Twins'}).waitFor();
    const datasetLink = page.getByRole('link', {name:'View dataset'});
    assert.equal(await datasetLink.isVisible(), true);
    await datasetLink.focus();
    await datasetLink.press('Enter');
    await page.waitForURL('**/#/dataset');
    const download = page.getByRole('link', {name:'Access dataset on AURIN'});
    assert.match(await download.getAttribute('href'), /^https:\/\/data\.aurin\.org\.au\/dataset\/high_resolution_pm25/);
    await page.reload();
    await download.waitFor();
    assert.match(await page.title(), /Dataset/);
    assert.deepEqual(errors, []);
  } finally { await page.close(); }
});

test('Mobile: no horizontal overflow and map requests only after opt-in', async () => {
  const page = await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  let mapRequested = 0;
  await page.route('https://ryn-trnr.github.io/**', route => {
    mapRequested++;
    return route.fulfill({contentType:'text/html',body:'<h1>Test response from external map</h1>'});
  });
  try {
    await page.goto(base);
    await page.getByRole('heading', {name:'RUDY Urban Portal'}).waitFor();
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    assert.equal(await page.getByRole('navigation').getByRole('link', {name:'Home'}).getAttribute('aria-current'),'page');
    await page.getByRole('link', {name:'Open map',exact:true}).click();
    const load = page.getByRole('button',{name:'Load interactive map'});
    await load.waitFor();
    assert.equal(mapRequested,0);
    assert.equal(await page.locator('iframe').count(),0);
    assert.match(await page.getByRole('link',{name:'Open in a new tab'}).getAttribute('href'), /^https:\/\/ryn-trnr\.github\.io/);
    const requested = page.waitForRequest('https://ryn-trnr.github.io/**');
    await load.click();
    await requested;
    assert.equal(await page.locator('iframe[title]').count(),1);
    await page.getByRole('navigation').getByRole('link', {name:'About'}).click();
    await page.getByRole('heading', {name:'Contact'}).waitFor();
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  } finally { await page.close(); }
});
