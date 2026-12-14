import { test, expect } from '@playwright/test';

const profile = {
  handle: 'release_creator', display_name: 'Release Creator', bio: 'A saved profile description.',
  theme: 'clean-paper', avatar_shape: 'circle', social_links: {},
};
const links = ['Alpha', 'Beta', 'Gamma'].map((title, index) => ({
  id: `release_${index}`, slug: `release-${index}`, title,
  destination_url: `https://example.com/${index}`, block_type: 'link',
  is_bio_entry: 1, is_active: 1, sort_order: index, clicks: 0,
}));

async function openSeededWorkspace(page, hash = '#content', storedTab = 'profile', storedBuilderTab = 'content') {
  await page.addInitScript(({ profile, links, storedTab, storedBuilderTab }) => {
    // Seed once per isolated context; reloads must read the user's persisted edits.
    if (localStorage.getItem('edgelink_design_release_seeded')) return;
    localStorage.setItem('edgelink_design_release_seeded', '1');
    const session = { id: 'usr_mock_123', api_key: 'dev_mock_session', is_guest: true,
      handle: profile.handle, display_name: profile.display_name, email: 'creator@edgelink.local' };
    localStorage.setItem('edgelink_token', session.api_key);
    localStorage.setItem('edgelink_cached_session', JSON.stringify(session));
    localStorage.setItem('edgelink_mock_profile', JSON.stringify(profile));
    localStorage.setItem('edgelink_mock_links', JSON.stringify(links));
    localStorage.setItem(`edgelink:${session.id}:profile`, JSON.stringify(profile));
    localStorage.setItem(`edgelink:${session.id}:links`, JSON.stringify(links));
    localStorage.setItem('edgelink_tab', storedTab);
    localStorage.setItem('edgelink_profile_tab', storedBuilderTab);
  }, { profile, links, storedTab, storedBuilderTab });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/?lang=id' + hash);
  await expect(page.locator('.panel3-builder')).toBeVisible();
  await expect(page.locator('.studio-account-summary strong')).toHaveText(profile.display_name);
}

const block = (page, title) => page.locator('#panel-content .block-row').filter({
  has: page.getByRole('button', { name: 'Ubah ' + title, exact: true }),
});
const visibleTitles = (page) => page.locator('#panel-content .block-row > button[aria-label^="Ubah "]')
  .evaluateAll(buttons => buttons.map(button => button.getAttribute('aria-label').slice(5)));

test('cancelled identity draft is discarded and saved identity appears on the next open', async ({ page }) => {
  await openSeededWorkspace(page);
  const openProfile = () => page.getByRole('button', { name: 'Ubah foto dan profil', exact: true }).click();
  await openProfile();
  let dialog = page.getByRole('dialog', { name: 'Ubah profil', exact: true });
  await expect(dialog.getByLabel('Nama', { exact: true })).toHaveValue(profile.display_name);
  await dialog.getByLabel('Nama', { exact: true }).fill('Cancelled draft');
  await dialog.getByLabel('Alamat halaman', { exact: true }).fill('cancelled_draft');
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);

  await openProfile();
  dialog = page.getByRole('dialog', { name: 'Ubah profil', exact: true });
  await expect(dialog.getByLabel('Nama', { exact: true })).toHaveValue(profile.display_name);
  await expect(dialog.getByLabel('Alamat halaman', { exact: true })).toHaveValue(profile.handle);
  await dialog.getByLabel('Nama', { exact: true }).fill('Published identity');
  await dialog.getByLabel('Alamat halaman', { exact: true }).fill('published_identity');
  await dialog.getByRole('button', { name: 'Simpan', exact: true }).click();
  await expect(dialog).toHaveCount(0);
  await expect(page.locator('.studio-account-summary strong')).toHaveText('Published identity');
  await expect(page.getByRole('link', { name: 'Lihat halaman publik', exact: true })).toHaveAttribute('href', /\/@published_identity$/);

  await openProfile();
  await expect(page.getByLabel('Nama', { exact: true })).toHaveValue('Published identity');
  await expect(page.getByLabel('Alamat halaman', { exact: true })).toHaveValue('published_identity');
});

test('a late identity save does not close a newly opened profile editor', async ({ page }) => {
  await openSeededWorkspace(page);
  await page.evaluate(async () => {
    const { api } = await import('/src/api.ts');
    if (!api.isMockMode()) throw new Error('This regression must only use the local mock API');
    const original = api.updateBioProfile.bind(api);
    api.updateBioProfile = (draft) => new Promise((resolve, reject) => {
      window.finishEarlierProfileSave = async () => {
        try { resolve(await original(draft)); } catch (error) { reject(error); }
      };
    });
  });
  await page.getByRole('button', { name: 'Ubah foto dan profil', exact: true }).click();
  let dialog = page.getByRole('dialog', { name: 'Ubah profil', exact: true });
  await dialog.getByLabel('Nama', { exact: true }).fill('Earlier submitted name');
  await dialog.getByRole('button', { name: 'Simpan', exact: true }).click();
  await expect(dialog.getByRole('button', { name: 'Menyimpan...', exact: true })).toBeDisabled();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await page.getByRole('button', { name: 'Ubah foto dan profil', exact: true }).click();
  dialog = page.getByRole('dialog', { name: 'Ubah profil', exact: true });
  await dialog.getByLabel('Nama', { exact: true }).fill('New unsent draft');
  await page.evaluate(() => window.finishEarlierProfileSave());
  await expect(page.locator('.panel3-save-status')).toContainText('Tersimpan');
  await expect(dialog).toBeVisible();
  await expect(dialog.getByLabel('Nama', { exact: true })).toHaveValue('New unsent draft');
});

test('reorder queues immediately and survives navigation and reload', async ({ page }) => {
  await openSeededWorkspace(page);
  await page.evaluate(async () => {
    const { api } = await import('/src/api.ts');
    if (!api.isMockMode()) throw new Error('This regression must only use the local mock API');
    const original = api.updateLinkOrder.bind(api);
    window.designOrderProbe = { calls: [], release: null };
    api.updateLinkOrder = (items) => {
      window.designOrderProbe.calls.push(items);
      return new Promise((resolve, reject) => {
        window.designOrderProbe.release = async () => {
          try { await original(items); resolve(); } catch (error) { reject(error); }
        };
      });
    };
  });
  await block(page, 'Beta').getByRole('button', { name: 'Geser ke atas', exact: true }).click();
  // Read immediately: a debounce that leaves the request unsent must fail this assertion.
  const calls = await page.evaluate(() => window.designOrderProbe.calls);
  expect(calls).toHaveLength(1);
  expect([...calls[0]].sort((a, b) => a.sort_order - b.sort_order).map(item => item.id))
    .toEqual(['release_1', 'release_0', 'release_2']);
  await expect(page.locator('.panel3-save-status')).toContainText('Menyimpan');
  await page.locator('.panel3-sidebar button[data-nav-id="links"]').click();
  await page.evaluate(() => window.designOrderProbe.release());
  await expect(page.locator('.panel3-save-status')).toContainText('Tersimpan');
  await page.reload();
  await expect(page.locator('.panel3')).toBeVisible();
  await page.locator('.panel3-sidebar button[data-nav-id="profile"]').click();
  await expect.poll(() => visibleTitles(page)).toEqual(['Beta', 'Alpha', 'Gamma']);
});

test('failed order retry preserves later title edits and detached blocks', async ({ page }) => {
  await openSeededWorkspace(page);
  await page.evaluate(async () => {
    const { api } = await import('/src/api.ts');
    if (!api.isMockMode()) throw new Error('This regression must only use the local mock API');
    const original = api.updateLinkOrder.bind(api);
    let first = true;
    api.updateLinkOrder = async (items) => {
      if (first) { first = false; throw new Error('Intentional local save failure'); }
      return original(items);
    };
  });
  await block(page, 'Beta').getByRole('button', { name: 'Geser ke atas', exact: true }).click();
  const retry = page.getByRole('button', { name: 'Gagal menyimpan, coba lagi', exact: true });
  await expect(retry).toBeVisible();

  await block(page, 'Alpha').getByRole('button', { name: 'Ubah Alpha', exact: true }).click();
  const editor = page.getByRole('dialog', { name: 'Ubah link', exact: true });
  await editor.getByLabel('Judul tombol', { exact: true }).fill('Alpha edited after failure');
  await editor.getByRole('button', { name: 'Simpan perubahan', exact: true }).click();
  await expect(editor).toHaveCount(0);
  await block(page, 'Gamma').getByRole('button', { name: 'Pilihan tindakan', exact: true }).click();
  await page.getByRole('menuitem', { name: /Lepas dari halaman/ }).click();
  await expect(block(page, 'Gamma')).toHaveCount(0);

  await retry.click();
  await expect(page.locator('.panel3-save-status')).toContainText('Tersimpan');
  await expect.poll(() => visibleTitles(page)).toEqual(['Beta', 'Alpha edited after failure']);
  const persisted = await page.evaluate(() => JSON.parse(localStorage.getItem('edgelink_mock_links')));
  expect(persisted.find(item => item.id === 'release_0').title).toBe('Alpha edited after failure');
  expect(persisted.find(item => item.id === 'release_2').is_bio_entry).toBe(0);
});

test('a completed order from the previous session cannot change the next workspace', async ({ page }) => {
  await openSeededWorkspace(page);
  await page.evaluate(async () => {
    const { api } = await import('/src/api.ts');
    if (!api.isMockMode()) throw new Error('This regression must only use the local mock API');
    api.updateLinkOrder = () => new Promise(resolve => { window.finishPreviousOrder = resolve; });
  });
  await block(page, 'Beta').getByRole('button', { name: 'Geser ke atas', exact: true }).click();
  await expect(page.locator('.panel3-save-status')).toContainText('Menyimpan');
  await page.locator('.panel3-sidebar button[data-nav-id="account"]').click();
  await page.locator('.settings-signout').getByRole('button', { name: /Keluar/ }).click();
  await page.getByRole('alertdialog', { name: 'Keluar dari sesi ini?' }).getByRole('button', { name: 'Keluar', exact: true }).click();
  await expect(page.locator('.link-landing')).toBeVisible();
  await page.evaluate(() => {
    localStorage.setItem('edgelink_mock_links', '[]');
    localStorage.setItem('edgelink_mock_profile', JSON.stringify({
      handle: 'next_workspace', display_name: 'Next workspace', bio: '', theme: 'clean-paper',
    }));
  });
  await page.locator('.ll-hero-actions').getByRole('button', { name: 'Pendekkan link', exact: true }).click();
  await expect(page.locator('.studio-account-summary strong')).toHaveText('Next workspace');
  await page.evaluate(() => window.finishPreviousOrder());
  await page.locator('.panel3-sidebar button[data-nav-id="profile"]').click();
  await expect(page.locator('.studio-empty')).toBeVisible();
  await expect(page.locator('#panel-content .block-row')).toHaveCount(0);
  await expect(page.locator('.panel3-save-status')).toHaveCount(0);
});

test('skip link keeps a deep-linked editor route and focuses main content', async ({ page }) => {
  await openSeededWorkspace(page, '#design', 'links');
  await expect(page.locator('#panel-design')).toBeVisible();
  const skip = page.getByRole('link', { name: 'Langsung ke isi', exact: true });
  await skip.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#design$/);
  await expect(page.locator('#panel-design')).toBeVisible();
  await expect(page.locator('#workspace-main')).toBeFocused();
});

test('builder tabs support arrow keys without focusing the hidden desktop preview tab', async ({ page }) => {
  await openSeededWorkspace(page);
  const content = page.getByRole('tab', { name: /^Isi/ });
  const design = page.getByRole('tab', { name: 'Desain', exact: true });
  await content.focus();
  await page.keyboard.press('ArrowRight');
  await expect(design).toBeFocused();
  await expect(design).toHaveAttribute('aria-selected', 'true');
  await expect(page).toHaveURL(/#design$/);
  await page.keyboard.press('ArrowRight');
  await expect(content).toBeFocused();
  await expect(content).toHaveAttribute('aria-selected', 'true');
  await expect(page).toHaveURL(/#content$/);
});

test('cached mobile preview restores a usable desktop editor and remains available on mobile', async ({ page }) => {
  await openSeededWorkspace(page, '', 'profile', 'preview');
  const content = page.getByRole('tab', { name: /^Isi/ });
  const preview = page.locator('#tab-preview');
  await expect(page.locator('#panel-content')).toBeVisible();
  await expect(content).toHaveAttribute('aria-selected', 'true');
  await expect(content).toHaveAttribute('tabindex', '0');
  await expect(preview).toBeHidden();
  await expect.poll(() => page.evaluate(() => localStorage.getItem('edgelink_profile_tab'))).toBe('content');

  // A deep link arriving after mount must also normalize the hidden desktop tab.
  await page.evaluate(() => { window.location.hash = 'preview'; });
  await expect(page).toHaveURL(/#content$/);
  await expect(page.locator('#panel-content')).toBeVisible();

  await page.setViewportSize({ width: 390, height: 844 });
  await expect(preview).toBeVisible();
  await preview.click();
  await expect(page.locator('#panel-preview')).toBeVisible();
  await expect(preview).toHaveAttribute('aria-selected', 'true');
  await expect(page).toHaveURL(/#preview$/);

  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator('#panel-content')).toBeVisible();
  await expect(content).toHaveAttribute('aria-selected', 'true');
  await expect(content).toHaveAttribute('tabindex', '0');
  await expect(preview).toBeHidden();
  await expect(page).toHaveURL(/#content$/);
});
