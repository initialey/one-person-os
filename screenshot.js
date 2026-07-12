// 幅1600pxでフルページPNGを書き出すスクリプト
// 使い方: node screenshot.js
const { chromium } = require('playwright-core');
const path = require('path');

const FILES = [
  '00_head_office',
  '01_ace_web',
  '02_adico_pm',
  '03_laundry_plus',
  '04_irasshai',
];

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium',
  });
  const page = await browser.newPage({ viewport: { width: 1600, height: 1200 } });

  for (const name of FILES) {
    const url = 'file://' + path.resolve(__dirname, `${name}.html`);
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `${name}.png`, fullPage: true });
    console.log(`saved ${name}.png`);
  }

  await browser.close();
})();
