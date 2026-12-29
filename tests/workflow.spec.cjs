const { test, expect } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
async function capture(page, name) {
  if (!process.env.DEMO_DIR) return;
  fs.mkdirSync(process.env.DEMO_DIR, { recursive: true });
  await page.screenshot({ path: path.join(process.env.DEMO_DIR, name + '.png') });
}
test('PNG görseli JPEG olarak dönüştürür ve indirir', async ({ page }, testInfo) => {
  await page.goto('/');
  await expect(page.locator('#convertAllBtn')).toBeDisabled();
  await capture(page, '01-baslangic');
  const png = await page.evaluate(() => {
    const c = document.createElement('canvas'); c.width = 96; c.height = 64;
    const ctx = c.getContext('2d'); ctx.fillStyle = '#2563eb'; ctx.fillRect(0, 0, 96, 64);
    return c.toDataURL('image/png').split(',')[1];
  });
  await page.locator('#fileInput').setInputFiles({ name: 'ornek.png', mimeType: 'image/png', buffer: Buffer.from(png, 'base64') });
  await expect(page.locator('.file-card')).toHaveCount(1);
  await expect(page.locator('#convertAllBtn')).toBeEnabled();
  await page.locator('#targetFormat').selectOption('image/jpeg');
  await page.locator('#convertAllBtn').click();
  await expect(page.locator('.st-done')).toContainText('JPG');
  await page.locator('.file-card').scrollIntoViewIfNeeded();
  await capture(page, '02-sonuc');
  const downloadPromise = page.waitForEvent('download');
  await page.locator('.file-card').getByRole('button', { name: 'İndir', exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toMatch(/\.jpe?g$/i);
  const output = testInfo.outputPath('result.jpg'); await download.saveAs(output);
  expect(fs.readFileSync(output).subarray(0, 3)).toEqual(Buffer.from([0xff, 0xd8, 0xff]));
});

test('kuyruktaki görseller temizlenebilir', async ({ page }) => {
  await page.goto('/');
  const png = await page.evaluate(() => {
    const c = document.createElement('canvas'); c.width = c.height = 16;
    return c.toDataURL('image/png').split(',')[1];
  });
  await page.locator('#fileInput').setInputFiles(['bir.png', 'iki.png'].map(name => ({
    name, mimeType: 'image/png', buffer: Buffer.from(png, 'base64'),
  })));
  await expect(page.locator('.file-card')).toHaveCount(2);
  await page.locator('#clearAllBtn').click();
  await expect(page.locator('.file-card')).toHaveCount(0);
  await expect(page.locator('#convertAllBtn')).toBeDisabled();
});
