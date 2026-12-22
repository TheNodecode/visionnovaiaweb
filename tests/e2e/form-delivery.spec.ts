import { test, expect, type Page, type Route } from '@playwright/test';

const isLocal = (origin: string) => /^http:\/\/(?:127\.0\.0\.1|localhost):\d+$/.test(origin);

type Received = { nova: number; email: number; calendly: number };
async function mockDestinations(page: Page, nova: number, email: number): Promise<Received> {
  const calls = { nova: 0, email: 0, calendly: 0 };
  // No real contacts, reservations, emails, pixels, analytics or other external requests.
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    return isLocal(url.origin) ? route.continue() : route.abort('blockedbyclient');
  });
  const reply = (route: Route, status: number) => route.fulfill({
    status, contentType: 'application/json',
    headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Access-Control-Allow-Methods': 'POST, OPTIONS' },
    body: '{}',
  });
  await page.route('https://app.visionnovaia.com/api/conectar/**', route => {
    if (route.request().method() === 'OPTIONS') return reply(route, 204);
    calls.nova++;
    return reply(route, nova);
  });
  await page.route('https://formsubmit.co/**', route => {
    if (route.request().method() === 'OPTIONS') return reply(route, 204);
    calls.email++;
    return reply(route, email);
  });
  await page.route('https://assets.calendly.com/**', route => {
    calls.calendly++;
    return route.fulfill({ contentType: 'application/javascript', body: 'window.Calendly={initInlineWidget(){}}' });
  });
  return calls;
}

async function fillToContact(page: Page, qualified = true) {
  await page.goto('/sectores/medicina-estetica?utm_source=qa&' +
    'utm_medium=mock&utm_campaign=formulario_regresion#formulario');
  const form = page.locator('#formulario');
  await form.getByRole('button', { name: /todo: grabaci.n, anuncios y seguimiento/i }).click();
  await form.getByRole('button', { name: /siguiente/i }).click();
  await form.getByRole('button', { name: /medicina est.tica/i }).click();
  await form.getByRole('button', { name: qualified ? /m.s de 2.000/i : /menos de 100/i }).click();
  await form.getByRole('button', { name: qualified ? /s., en meta/i : /todav.a no/i }).click();
  await form.getByLabel(/nombre/i).fill('Ejemplo QA');
  await form.getByLabel(/email/i).fill('qa@example.invalid');
  await form.getByLabel(/tel.fono/i).fill('600 000 000');
  await form.getByLabel(/negocio|empresa/i).first().fill('Clínica Ficticia QA');
  await form.getByLabel(/privacidad/i).check();
  await page.evaluate(() => {
    const w = window as any;
    w.__leadQa = [];
    w.fbq = (...args: unknown[]) => w.__leadQa.push(args);
    w.gtag = (...args: unknown[]) => w.__leadQa.push(args);
  });
  return form;
}

async function events(page: Page) {
  return page.evaluate(() => (window as any).__leadQa.filter((x: unknown[]) => x[1] === 'Lead' || x[1] === 'generate_lead'));
}

test('ambos destinos fallan: ni conversión ni calendario; se conserva el formulario y hay alternativa', async ({ page }) => {
  const calls = await mockDestinations(page, 500, 500);
  const form = await fillToContact(page);
  await form.getByRole('button', { name: /ver huecos/i }).click();
  await expect.poll(() => calls.nova).toBe(2); // intento + retry ya existente
  await expect.poll(() => calls.email).toBe(1);
  await expect(form.locator('[data-lf-submit]')).not.toHaveAttribute('aria-busy', 'true');
  expect(await events(page)).toEqual([]);
  expect(calls.calendly).toBe(0);
  await expect(form.getByText(/no hemos podido confirmar que tu solicitud haya llegado/i)).toBeVisible();
  await expect(form.getByLabel(/email/i)).toHaveValue('qa@example.invalid');
  await expect(form.getByRole('link', { name: /escr.benos por whatsapp/i })).toHaveAttribute('href', /^https:\/\/wa\.me\/\d+$/);
  await expect(form.locator('[data-lf-submit]')).toBeDisabled();
  await expect(form.locator('[data-lf-delivery-alert]')).toBeFocused();
  await form.locator('[data-lf-form]').evaluate(el => el.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })));
  // El envío explícito por Enter o script tampoco añade intentos en esta vista.
  await page.waitForTimeout(250);
  expect(calls.nova).toBe(2);
  expect(calls.email).toBe(1);
});

test('solo Nova confirma: calendario y conversión, sin error', async ({ page }) => {
  const calls = await mockDestinations(page, 200, 500);
  const form = await fillToContact(page);
  await form.getByRole('button', { name: /ver huecos/i }).click();
  await expect(form.getByText(/elige el hueco/i)).toBeVisible();
  expect(await events(page)).toEqual([['track','Lead'], ['event','generate_lead']]);
  expect(calls.nova).toBe(1);
  expect(calls.email).toBe(1);
  await expect(form.getByText(/no hemos podido confirmar/i)).not.toBeVisible();
});

test('solo email confirma: mantiene el flujo con cola de Nova', async ({ page }) => {
  const calls = await mockDestinations(page, 500, 200);
  const form = await fillToContact(page);
  await form.getByRole('button', { name: /ver huecos/i }).click();
  await expect(form.getByText(/elige el hueco/i)).toBeVisible();
  expect(await events(page)).toEqual([['track','Lead'], ['event','generate_lead']]);
  expect(calls.nova).toBe(2);
  expect(calls.email).toBe(1);
  expect(await page.evaluate(() => localStorage.getItem('vn-lead-outbox'))).toContain('qa@example.invalid');
});

test('no cualificado y ambos destinos fallan: no conversión ni oferta de software como éxito', async ({ page }) => {
  const calls = await mockDestinations(page, 500, 500);
  const form = await fillToContact(page, false);
  await form.getByRole('button', { name: /ver huecos/i }).click();
  await expect.poll(() => calls.nova).toBe(2);
  await expect(form.getByText(/no hemos podido confirmar/i)).toBeVisible();
  expect(await events(page)).toEqual([]);
  await expect(form.getByRole('link', { name: /ver planes de n.va/i })).not.toBeVisible();
});

test('excepción inesperada en el envío: alternativa sin conversión', async ({ page }) => {
  const calls = await mockDestinations(page, 200, 200);
  const form = await fillToContact(page);
  await page.evaluate(() => { (window as any).fetch = undefined; });
  await form.getByRole('button', { name: /ver huecos/i }).click();
  await expect(form.getByText(/no hemos podido confirmar/i)).toBeVisible();
  expect(await events(page)).toEqual([]);
  expect(calls.nova).toBe(0);
  expect(calls.email).toBe(0);
  expect(calls.calendly).toBe(0);
});

test('honeypot conserva el flujo simulado: no envía ni registra Lead', async ({ page }) => {
  const calls = await mockDestinations(page, 500, 500);
  const form = await fillToContact(page);
  await form.locator('[name="_gotcha"]').evaluate((el: HTMLInputElement) => { el.value = 'bot'; });
  await form.getByRole('button', { name: /ver huecos/i }).click();
  await expect(form.getByText(/elige el hueco/i)).toBeVisible();
  expect(await events(page)).toEqual([]);
  expect(calls.nova).toBe(0);
  expect(calls.email).toBe(0);
});


test('ambos confirman: perfil no cualificado conserva su ruta de software', async ({ page }) => {
  const calls = await mockDestinations(page, 200, 200);
  const form = await fillToContact(page, false);
  await form.getByRole('button', { name: /ver huecos/i }).click();
  await expect(form.getByRole('link', { name: /ver planes de n.va/i })).toBeVisible();
  expect(await events(page)).toEqual([['track','Lead'], ['event','generate_lead']]);
  expect(calls.nova).toBe(1);
  expect(calls.email).toBe(1);
});
