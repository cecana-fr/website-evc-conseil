import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// One page of each type.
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
  test(`${path} has no WCAG 2.1 AA violation`, async ({ page }) => {
    await page.goto(path);
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(
      violations.map(({ id, nodes }) => `${id}: ${nodes.map((node) => node.target.join(' ')).join(', ')}`),
    ).toEqual([]);
  });
}
