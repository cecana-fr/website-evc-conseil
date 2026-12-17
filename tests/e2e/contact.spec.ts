import { expect, test, type Page } from '@playwright/test';

const endpoint = 'https://osforms.com/api/v1/f/**';

async function fill(page: Page) {
  await page.getByLabel('Votre nom').fill('Camille Test');
  await page.getByLabel('Votre adresse e-mail').fill('camille@example.org');
  await page.getByLabel('Votre message').fill('Bonjour, je souhaite un audit de mon infrastructure de recharge.');
}

test.beforeEach(async ({ page }) => {
  await page.goto('/contact/');
});

test('required fields are validated before sending', async ({ page }) => {
  let requests = 0;
  await page.route(endpoint, (route) => {
    requests++;
    return route.abort();
  });
  await page.getByRole('button', { name: 'Envoyer votre demande' }).click();
  await expect(page.getByLabel('Votre nom')).toHaveJSProperty('validity.valid', false);
  await page.getByLabel('Votre nom').fill('Camille Test');
  await page.getByLabel('Votre adresse e-mail').fill('pas-une-adresse');
  await page.getByRole('button', { name: 'Envoyer votre demande' }).click();
  await expect(page.getByLabel('Votre adresse e-mail')).toHaveJSProperty('validity.valid', false);
  expect(requests).toBe(0);
});

test('a successful submission sends the form as JSON request and confirms', async ({ page }) => {
  let sent: { accept?: string; body: string } | undefined;
  await page.route(endpoint, async (route) => {
    sent = { accept: route.request().headers()['accept'], body: route.request().postData() ?? '' };
    await route.fulfill({ status: 200, contentType: 'application/json', body: '{"success":true}' });
  });
  await fill(page);
  await page.getByRole('button', { name: 'Envoyer votre demande' }).click();
  await expect(page.getByRole('status')).toHaveText(/votre demande a bien été envoyée/);
  await expect(page.getByRole('status')).toBeFocused();
  await expect(page.getByLabel('Votre nom')).toHaveValue('');
  expect(sent?.accept).toBe('application/json');
  expect(sent?.body).toContain('camille@example.org');
  expect(sent?.body).toContain('name="_gotcha"');
});

test('a server error keeps the message and offers the e-mail address', async ({ page }) => {
  await page.route(endpoint, (route) => route.fulfill({ status: 500, body: 'error' }));
  await fill(page);
  await page.getByRole('button', { name: 'Envoyer votre demande' }).click();
  await expect(page.getByRole('status')).toHaveText(/n’a pas abouti.*contact@evc-conseil\.fr/);
  await expect(page.getByLabel('Votre nom')).toHaveValue('Camille Test');
  await expect(page.getByRole('button', { name: 'Envoyer votre demande' })).toBeEnabled();
});

test('a network failure is reported', async ({ page }) => {
  await page.route(endpoint, (route) => route.abort('internetdisconnected'));
  await fill(page);
  await page.getByRole('button', { name: 'Envoyer votre demande' }).click();
  await expect(page.getByRole('status')).toHaveText(/n’a pas abouti/);
});

test('rate limiting (429) shows a specific message', async ({ page }) => {
  await page.route(endpoint, (route) => route.fulfill({ status: 429, body: '' }));
  await fill(page);
  await page.getByRole('button', { name: 'Envoyer votre demande' }).click();
  await expect(page.getByRole('status')).toHaveText(/Trop de demandes/);
});
