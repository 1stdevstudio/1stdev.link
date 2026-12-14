import { test, expect } from '@playwright/test';

const menu = [
  ['home', 'Beranda', '#home'],
  ['profile', 'Halaman', '#content'],
  ['links', 'Link', '#links'],
  ['stats', 'Statistik', '#stats'],
  ['account', 'Akun', '#account'],
];

async function openWorkspace(page) {
  await page.addInitScript(() => {
    localStorage.removeItem('edgelink_token');
    localStorage.removeItem('edgelink_cached_session');
    localStorage.removeItem('edgelink_tab');
    localStorage.removeItem('edgelink_profile_tab');
    localStorage.setItem('edgelink_mock_links', '[]');
  });
  await page.goto('/?lang=id');
  await page.locator('.ll-hero-actions').getByRole('button', { name: 'Pendekkan link', exact: true }).click();
  await expect(page.locator('.panel3')).toBeVisible();
}

test.describe('Studio sidebar and account navigation', () => {
  for (const [width, height] of [[1024, 768], [1280, 800], [1440, 900], [1920, 1080]]) {
    test('all five destinations, sharing and account remain usable at ' + width + '×' + height, async ({ page }, testInfo) => {
      await page.setViewportSize({ width, height });
      await openWorkspace(page);
      const sidebar = page.locator('.sidebar4');
      await expect(sidebar).toBeVisible();
      await expect(sidebar.locator('.studio-sidebar-intro')).toContainText('Satu tempat untuk semua yang kamu bagikan.');
      await expect(sidebar.locator('.sidebar4-nav-links > button[data-nav-id]')).toHaveCount(5);
      await expect(sidebar.locator('button[data-nav-id="account"]')).toHaveCount(1);
      await expect(sidebar.getByRole('button', { name: 'Bagikan halaman', exact: true })).toBeVisible();
      await expect(sidebar.locator('.studio-account-summary')).toContainText('Akun tamu');
      await expect.poll(() => sidebar.locator('.studio-account-summary strong').textContent()).toBe('Yogi Iskandar');

      const geometry = await sidebar.evaluate(el => ({
        width: el.getBoundingClientRect().width,
        scrollable: el.scrollHeight >= el.clientHeight,
        navigation: [...el.querySelectorAll('button[data-nav-id]')].map(button => ({
          height: button.getBoundingClientRect().height,
          pointerEvents: getComputedStyle(button).pointerEvents,
        })),
      }));
      expect(geometry.width).toBeGreaterThan(200);
      expect(geometry.scrollable).toBe(true);
      expect(geometry.navigation.every(item => item.height >= 44 && item.pointerEvents !== 'none')).toBe(true);

      for (const [id, label, hash] of menu) {
        const item = sidebar.locator('button[data-nav-id="' + id + '"]');
        await expect(item).toContainText(label);
        await item.click();
        await expect(page).toHaveURL(new RegExp(hash + '$'));
        await expect(item).toHaveAttribute('aria-current', 'page');
        await expect(sidebar.locator('.sidebar4-nav-links button[aria-current="page"]')).toHaveCount(1);
      }
      await expect(page.locator('.panel3-account')).toBeVisible();
      await sidebar.locator('button[data-nav-id="home"]').click();
      await expect(page).toHaveURL(/#home$/);
      await page.evaluate(async () => document.fonts.ready);
      const screenshot = await page.screenshot({ fullPage: true, animations: 'disabled' });
      await testInfo.attach('studio-sidebar-' + width + 'px', { body: screenshot, contentType: 'image/png' });

      await sidebar.getByRole('button', { name: 'Bagikan halaman', exact: true }).click();
      await expect(page.getByRole('dialog')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.getByRole('dialog')).toHaveCount(0);
      await sidebar.getByRole('button', { name: 'Akun', exact: true }).click();
      await expect(page.locator('.panel3-account')).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Pengaturan Akun & Profil' })).toBeVisible();
    });
  }

  test('share and account actions work with mouse and keyboard', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await openWorkspace(page);
    const sidebar = page.locator('.sidebar4');
    await sidebar.getByRole('button', { name: 'Bagikan halaman', exact: true }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);

    const account = sidebar.getByRole('button', { name: 'Akun', exact: true });
    await account.focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#account$/);
    await expect(page.locator('.panel3-account')).toBeVisible();
    await expect(account).toHaveAttribute('aria-current', 'page');
    await page.locator('.panel3-account').getByRole('button', { name: 'Simpan akun', exact: true }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
  });

  test('mobile keeps the same five destinations including account', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openWorkspace(page);
    await expect(page.locator('.sidebar4')).toBeHidden();
    const dock = page.locator('.panel3-dock');
    await expect(dock).toBeVisible();
    const ids = await dock.locator('button[data-nav-id]').evaluateAll((buttons) =>
      buttons.map((button) => button.getAttribute('data-nav-id'))
    );
    expect(ids).toEqual(menu.map(([id]) => id));
    await dock.getByRole('button', { name: 'Akun', exact: true }).click();
    await expect(page).toHaveURL(/#account$/);
    await expect(page.locator('.panel3-account')).toBeVisible();
    await expect(dock.getByRole('button', { name: 'Akun', exact: true })).toHaveAttribute('aria-current', 'page');
  });

  test('sidebar actions remain reachable in a short 1024px viewport', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 600 });
    await openWorkspace(page);
    const sidebar = page.locator('.sidebar4');
    await expect(sidebar).toBeVisible();
    await sidebar.getByRole('button', { name: 'Bagikan halaman', exact: true }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await sidebar.getByRole('button', { name: 'Akun', exact: true }).click();
    await expect(page.locator('.panel3-account')).toBeVisible();
    await page.locator('.panel3-account').getByRole('button', { name: 'Simpan akun', exact: true }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
  });
});
