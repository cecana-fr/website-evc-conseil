import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// One page of each type. axe covers WCAG 2.0, 2.1 and 2.2 A/AA rules (2.2 adds target size).
// Keyboard, focus and reflow are checked in keyboard-responsive.spec.ts; the rest is manual (CONTRIBUTING.md).
const pages = [
  '/',
  '/services/',
  '/contact/',
  '/contact/merci/',
  '/ressources/',
  '/la-recharge-sous-le-prisme-du-materiel/',
  '/quelle-puissance-de-bornes-de-charge-ac-choisir-pour-une-infrastructure-de-recharge-pro-/',
  '/mentions-legales/',
  '/page-inexistante/',
];

for (const path of pages) {
  test(`${path} has no automatically detectable WCAG 2.2 AA violation`, async ({ page }) => {
    await page.goto(path);
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(
      violations.map(({ id, nodes }) => `${id}: ${nodes.map((node) => node.target.join(' ')).join(', ')}`),
    ).toEqual([]);
  });
}
