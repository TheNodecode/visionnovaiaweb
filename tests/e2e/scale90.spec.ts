import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.route('https://assets.calendly.com/**', r => r.fulfill({ body: 'window.Calendly={initInlineWidget(){}}', contentType: 'text/javascript' }));
  await page.route('https://formsubmit.co/**', r => r.fulfill({ status: 200, body: '{}' }));
});

test('la portada general conduce al programa estético sin tarifa pública', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('tu clínica');
  await page.getByRole('link', {name:'Ver el programa para estética', exact:true}).click();
  await expect(page).toHaveURL(/\/sectores\/medicina-estetica$/);
  await expect(page.locator('#oferta')).toContainText('Rodaje cada mes');
  await expect(page.locator('#oferta')).not.toContainText('1.480');
  await page.getByText('Qué queda incluido y qué se acuerda aparte', {exact:true}).click();
  await expect(page.locator('#oferta details[open]')).toContainText('Las plantillas de WhatsApp las paga la clínica');
  await expect(page.locator('#primer-mes')).not.toContainText('agente de voz');
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href','https://www.visionnovaia.com/sectores/medicina-estetica');
});

test('una solicitud estética conserva el sector y la atribución sin envíos reales', async ({ page }) => {
  let body: any;
  await page.route('https://app.visionnovaia.com/api/conectar/**', async r => {body=r.request().postDataJSON();await r.fulfill({status:200,body:'{}'});});
  await page.goto('/sectores/medicina-estetica?utm_source=prueba-local&utm_campaign=scale90');
  await page.locator('#oferta [data-open-form]').click();
  const form=page.locator('#formulario');
  await form.getByRole('button',{name:/todo el sistema/i}).click();
  await form.getByRole('button',{name:/siguiente/i}).click();
  await form.getByRole('button',{name:/medicina estética/i}).click();
  await form.getByRole('button',{name:/más de 2.000/i}).click();
  await form.getByRole('button',{name:/sí, en meta/i}).click();
  await form.getByLabel(/nombre/i).fill('Prueba local');
  await form.getByLabel(/email/i).fill('prueba@example.com');
  await form.getByLabel(/teléfono/i).fill('600000000');
  await form.getByLabel(/negocio|empresa/i).first().fill('Clínica de demostración');
  await form.getByLabel(/privacidad/i).check();
  await form.getByRole('button',{name:/ver huecos/i}).click();
  await expect(form.getByText(/elige el hueco/i)).toBeVisible();
  expect(body).toMatchObject({sector:'Medicina estética',utm_source:'prueba-local',utm_campaign:'scale90'});
});

test('estética y dental conservan el contenido dentro de la pantalla', async ({page}) => {
  for(const path of ['/','/sectores/medicina-estetica','/marketing-clinicas-dentales','/marketing-clinicas-dentales/barcelona']) {
    await page.goto(path);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth),path).toBeLessThanOrEqual(0);
    await expect(page.getByRole('heading',{level:1})).toHaveCount(1);
  }
});
