import { expect, test } from '@playwright/test';

test('every article is listed and opens with its images loaded', async ({ page }) => {
  await page.goto('/ressources/');
  const cards = page.locator('.card');
  await expect(cards).toHaveCount(5);
  const titles = await cards.locator('h2').allTextContents();

  for (const [index, title] of titles.entries()) {
    await page.goto('/ressources/');
    await cards.nth(index).getByRole('link').click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);

    const images = page.locator('.article-body img');
    for (const image of await images.all()) {
      await image.scrollIntoViewIfNeeded();
      await expect(image).toHaveAttribute('alt', /.+/);
      await expect
        .poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth))
        .toBeGreaterThan(0);
    }

    await page.getByRole('link', { name: 'Toutes les ressources' }).click();
    await expect(page).toHaveURL('/ressources/');
  }
});

test('"Retour en haut" goes back to the article title', async ({ page }) => {
  await page.goto('/la-recharge-sous-le-prisme-du-materiel/');
  await page.getByRole('link', { name: 'Retour en haut' }).click();
  await expect(page).toHaveURL(/#haut$/);
  await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();
});
