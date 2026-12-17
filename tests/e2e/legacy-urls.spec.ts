import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

interface LegacyUrl {
  path: string;
  redirect?: string;
  anchors?: (string | { id: string; next?: string })[];
}
const { urls } = JSON.parse(readFileSync(new URL('../legacy-urls.json', import.meta.url), 'utf8')) as {
  urls: LegacyUrl[];
};

for (const { path, redirect, anchors = [] } of urls.filter(({ path }) => !/\.\w+$/.test(path))) {
  if (redirect) {
    test(`${path} redirects to ${redirect}`, async ({ page }) => {
      await page.goto(path);
      await expect(page).toHaveURL(redirect);
    });
  }
  for (const anchor of anchors) {
    const { id, next } = typeof anchor === 'string' ? { id: anchor, next: undefined } : anchor;
    test(`${path}#${id} lands on its section`, async ({ page }) => {
      await page.goto(`${path}#${id}`);
      const target = page.locator(`[id="${id}"]`);
      // The anchor's block (heading or paragraph) is shown at the top of the viewport.
      const block = target.locator(
        'xpath=ancestor-or-self::*[self::h1 or self::h2 or self::h3 or self::p or self::section or self::nav][1]',
      );
      await expect(block).toBeInViewport();
      if (next) await expect(block).toContainText(next);
    });
  }
}
