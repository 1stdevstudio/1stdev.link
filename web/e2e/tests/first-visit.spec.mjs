import { test, expect } from '@playwright/test';

const widths = [320, 390, 768, 1024, 1440, 1920];

test.describe('first-visit landing (no saved session)', () => {
  for (const width of widths) {
    test('landing fits ' + width + 'px and keeps both starting paths usable', async ({ page }, testInfo) => {
      await page.setViewportSize({ width, height: width <= 390 ? 844 : 900 });
      await page.goto('/?lang=id');

      const landing = page.locator('.link-landing');
      await expect(landing).toBeVisible();
      await expect(page.locator('#start-title')).toContainText('Dalam satu link.');
      await expect(page.getByRole('heading', { name: 'Mulai dari yang kamu butuhkan.' })).toBeVisible();
      await expect(page.locator('.ll-audience-choice')).toHaveCount(3);
      await expect(page.locator('#landing-example')).toBeVisible();
      await expect(page.locator('#landing-example')).toContainText('Ilustrasi halaman, bukan akun pengguna.');
      await expect(page.locator('#start-highlights')).toBeVisible();
      await expect(page.locator('.ll-hero-actions').getByRole('button', { name: 'Buat halaman gratis', exact: true })).toBeVisible();
      await expect(page.locator('.ll-hero-actions').getByRole('button', { name: 'Pendekkan link', exact: true })).toBeVisible();
      expect(await page.evaluate(() => localStorage.getItem('edgelink_token'))).toBeNull();

      const gridColumns = await page.locator('.ll-audience-options').evaluate((el) =>
        getComputedStyle(el).gridTemplateColumns.split(' ').length
      );
      expect(gridColumns, 'page-purpose actions must adapt to viewport width').toBe(width <= 640 ? 1 : 3);

      const visual = await page.evaluate(() => {
        const root = document.documentElement;
        const shell = document.querySelector('.ll-wrap');
        const landing = document.querySelector('.link-landing');
        return {
          viewport: root.clientWidth,
          docWidth: Math.max(root.scrollWidth, document.body.scrollWidth),
          shellRight: shell?.getBoundingClientRect().right ?? Infinity,
          background: landing ? getComputedStyle(landing).backgroundColor : '',
          targetHeights: [...document.querySelectorAll('.ll-hero-actions button, .ll-audience-choice')]
            .map(button => button.getBoundingClientRect().height),
        };
      });
      expect(visual.background).toBe('rgb(255, 255, 255)');
      expect(visual.docWidth, 'document must not scroll horizontally').toBeLessThanOrEqual(visual.viewport + 2);
      expect(visual.shellRight, 'landing content must stay inside viewport').toBeLessThanOrEqual(visual.viewport + 2);
      expect(visual.targetHeights.every(height => height >= 44), 'starting actions must remain touch-sized').toBe(true);

      // Evidence screenshots require human review; they are not auto-approved baselines.
      await page.evaluate(async () => { await document.fonts.ready; });
      const screenshot = await page.screenshot({ fullPage: true, animations: 'disabled' });
      await testInfo.attach('landing-' + width + 'px', { body: screenshot, contentType: 'image/png' });
    });
  }

  test('sign-in dialog and direct affiliate start work with keyboard', async ({ page }) => {
    await page.goto('/?lang=id');
    await page.locator('.site-header').getByRole('button', { name: 'Masuk', exact: true }).focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);

    const affiliate = page.getByRole('button', { name: 'Buat halaman afiliasi', exact: true });
    await affiliate.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('.panel3')).toBeVisible();
    await expect(page).toHaveURL(/#content$/);
    await expect.poll(() => page.evaluate(() =>
      JSON.parse(localStorage.getItem('edgelink_mock_profile') || '{}').business?.purpose
    )).toBe('affiliate');
  });

  test('english copy keeps both start actions and all three page purposes', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/?lang=en');
    await expect(page.locator('#start-title')).toContainText('All in one link.');
    await expect(page.getByRole('button', { name: 'Create your free page', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Shorten a link', exact: true })).toBeVisible();
    for (const name of ['Create a creator page', 'Create a business page', 'Create an affiliate page']) {
      await expect(page.getByRole('button', { name, exact: true })).toBeVisible();
    }
  });

  for (const width of [390, 1440]) {
    test('marketing alias uses the same landing at ' + width + 'px', async ({ page }, testInfo) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/landing?lang=id');
      await expect(page.locator('.link-landing')).toBeVisible();
      await expect(page.locator('#start-title')).toContainText('Dalam satu link.');
      await page.evaluate(async () => { await document.fonts.ready; });
      const screenshot = await page.screenshot({ fullPage: true, animations: 'disabled' });
      await testInfo.attach('marketing-alias-' + width + 'px', { body: screenshot, contentType: 'image/png' });
    });
  }
});
