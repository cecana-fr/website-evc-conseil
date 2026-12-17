import { expect, test } from '@playwright/test';

const pages = [
  { label: 'Services', path: '/services/', title: /Services/ },
  { label: 'Contact', path: '/contact/', title: /Contact/ },
  { label: 'Ressources', path: '/ressources/', title: /Ressources/ },
  { label: 'Accueil', path: '/', title: /Expert IRVE indépendant/ },
];

test('main navigation reaches every page and marks the current one', async ({ page, isMobile }) => {
  await page.goto('/');
  for (const { label, path, title } of pages) {
    const nav = isMobile
      ? page.getByRole('navigation', { name: 'Navigation principale (mobile)' })
      : page.getByRole('navigation', { name: 'Navigation principale', exact: true });
    if (isMobile) {
      await expect(nav).toBeHidden();
      await page.locator('.mobile-nav summary').click();
    }
    await nav.getByRole('link', { name: label }).click();
    await expect(page).toHaveURL(path);
    await expect(page).toHaveTitle(title);
    if (isMobile) await expect(nav).toBeHidden(); // the menu closes after navigation
    await expect(page.locator('header a[aria-current="page"]').first()).toHaveText(label);
  }
});

test('skip link moves focus to the main content', async ({ page, isMobile }) => {
  test.skip(isMobile, 'keyboard navigation');
  await page.goto('/services/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Aller au contenu' });
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});

test('services shortcuts scroll to their section', async ({ page }) => {
  await page.goto('/services/');
  await page.getByRole('navigation', { name: 'Services' }).getByRole('link', { name: 'Offre de formation' }).click();
  await expect(page).toHaveURL(/#formation$/);
  await expect(page.locator('#formation')).toBeInViewport();
});

test('unknown URLs show the 404 page', async ({ page }) => {
  const response = await page.goto('/page-inexistante/');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});
