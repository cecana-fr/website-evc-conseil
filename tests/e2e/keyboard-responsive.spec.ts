import { expect, test } from '@playwright/test';

// WCAG 2.2 AA checks that axe cannot do: keyboard access, visible and unobscured focus, reflow.
const pages = [
  '/',
  '/services/',
  '/contact/',
  '/ressources/',
  '/la-recharge-sous-le-prisme-du-materiel/',
  '/quelle-puissance-de-bornes-de-charge-ac-choisir-pour-une-infrastructure-de-recharge-pro-/',
  '/mentions-legales/',
];

for (const path of pages) {
  test(`${path}: every focusable element is reachable, visibly focused and not obscured (2.1.1, 2.4.7, 2.4.11)`, async ({
    page,
  }) => {
    await page.goto(path);
    const expected = await page
      .locator('a[href], button, input:not([tabindex="-1"]), textarea, summary, [tabindex="0"]')
      .filter({ visible: true })
      .count();
    const seen = new Set<string>();
    for (let step = 0; step < expected + 5; step++) {
      await page.keyboard.press('Tab');
      // Let the browser finish scrolling the focused element into view.
      await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
      const focus = await page.evaluate(() => {
        const element = document.activeElement as HTMLElement | null;
        if (!element || element === document.body) return null;
        const style = getComputedStyle(element);
        const box = element.getBoundingClientRect();
        return {
          key: `${element.tagName}|${element.getAttribute('href') ?? ''}|${element.textContent?.trim().slice(0, 40)}|${box.top + scrollY}|${box.left}`,
          indicator:
            (style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0) || style.boxShadow !== 'none',
          // 2.4.11 (minimum): the focused element is not entirely hidden.
          inViewport:
            box.width > 0 &&
            box.height > 0 &&
            box.bottom > 0 &&
            box.top < innerHeight &&
            box.right > 0 &&
            box.left < innerWidth,
        };
      });
      if (!focus) break; // focus left the page: all elements were visited
      expect(focus.indicator, `focus indicator on ${focus.key}`).toBe(true);
      expect(focus.inViewport, `focused element in view: ${focus.key}`).toBe(true);
      seen.add(focus.key);
    }
    expect(seen.size).toBeGreaterThanOrEqual(expected);
  });

  test(`${path}: no horizontal scrolling at 320 CSS px (1.4.10)`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test('the mobile menu works with the keyboard', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile layout only');
  await page.goto('/');
  const menu = page.locator('.mobile-nav summary');
  await menu.focus();
  await page.keyboard.press('Enter');
  const nav = page.getByRole('navigation', { name: 'Navigation principale (mobile)' });
  await expect(nav).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(nav.getByRole('link', { name: 'Accueil' })).toBeFocused();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL('/services/');
});
