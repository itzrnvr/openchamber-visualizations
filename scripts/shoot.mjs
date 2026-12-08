// Screenshots the pages scripts/preview.ts wrote, in a real browser at 2x.
//   node scripts/shoot.mjs <dir> [name-filter]
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE ?? `${homedir()}/.npm-global/lib/node_modules/@playwright/mcp/node_modules/playwright-core`);

const out = process.argv[2];
const filter = process.argv[3];
if (!out) throw new Error('usage: node scripts/shoot.mjs <dir> [name-filter]');
const manifest = JSON.parse(readFileSync(join(out, 'manifest.json'), 'utf8')).filter((item) => !filter || item.name.includes(filter));

const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL ?? 'chrome' });
const page = await browser.newPage({ deviceScaleFactor: 2 });
for (const item of manifest) {
  await page.setViewportSize({ width: item.width + 32, height: 600 });
  await page.goto(`file://${join(out, `${item.name}.html`)}`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(250);
  const height = await page.evaluate(() => Math.ceil(document.getElementById('root').getBoundingClientRect().height));
  await page.setViewportSize({ width: item.width + 32, height: height + 32 });
  await page.waitForTimeout(250);
  await page.screenshot({ path: join(out, `${item.name}.png`), fullPage: true });
  console.log(`${item.name}.png  ${item.width + 32}x${height + 32}`);
}
await browser.close();
