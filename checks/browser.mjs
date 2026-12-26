import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import { readdirSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';

const origin = 'http://127.0.0.1:4173';
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const errors = [];
try {
  const context = await browser.newContext({permissions:['clipboard-read', 'clipboard-write']});
  const page = await context.newPage();
  page.setDefaultTimeout(6000);
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', msg => {
    if (/violates.*content security policy/i.test(msg.text())) errors.push(msg.text());
  });
  const files = readdirSync('dist', {recursive:true}).filter(f => f.endsWith('.html'));
  const links = new Set();
  const anchors = new Map();
  for (const file of files) {
    const route = '/' + file.replace(/index\.html$/, '');
    await page.goto(origin + route);
    anchors.set(route, new Set(await page.locator('[id],a[name]').evaluateAll(nodes =>
      nodes.flatMap(node => [node.id, node.getAttribute('name')]))));
    for (const link of await page.locator('a[href],img[src],link[href],script[src]').evaluateAll(nodes =>
      nodes.map(node => node.href || node.src))) {
      if (link?.startsWith(origin + "/")) links.add(link);
    }
    const result = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    for (const issue of result.violations) {
      console.log(route, issue.id, issue.impact, issue.nodes[0].target);
      if (['serious','critical'].includes(issue.impact)) errors.push(route + ' ' + issue.id);
    }
  }
  for (const link of links) {
    const { hash, pathname } = new URL(link);
    if (hash && !anchors.get(pathname)?.has(decodeURIComponent(hash.slice(1)))) errors.push(link);
    const response = await context.request.get(link);
    if (!response.ok()) errors.push(link);
    await response.dispose();
  }
  await page.setViewportSize({width:375,height:800});
  await page.goto(origin + '/');
  await page.locator('.mobile-menu summary').click();
  await page.locator('.mobile-menu a[href="/speaker/"]').click();
  await page.waitForURL(origin + '/speaker/');
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  const dark = () => page.evaluate(() => document.documentElement.classList.contains('dark'));
  const before = await dark();
  await page.locator('#theme-toggle').click();
  await page.reload();
  assert.notEqual(await dark(), before);
  await page.locator('#talks summary').first().click();
  assert.equal(await page.locator('#talks details[open]').count(),1);
  assert.equal(await page.locator('[data-copy]').count(), 2);
  for (const button of await page.locator('[data-copy]').all()) {
    await button.click();
    const value = await page.locator('#' + await button.getAttribute('data-copy')).textContent();
    await page.waitForFunction(async expected => await navigator.clipboard.readText() === expected, value);
  }
  if (existsSync('public/theme-init.js')) assert(await page.locator('meta[http-equiv="content-security-policy"]').count());
  assert.deepEqual(errors, []);
  console.log('Verified', files.length, 'pages and', links.size, 'internal URLs');
} finally {
  await browser.close();
}
