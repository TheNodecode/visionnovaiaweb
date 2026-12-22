import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';

const hasDist = existsSync('dist/software-nova.html');
const doc = (path: string) => new JSDOM(readFileSync(`dist/${path}.html`, 'utf8')).window.document;
const articleSlugs = [
  'que-hacer-con-los-contactos-de-meta-ads', 'que-es-un-crm-con-ia', 'cuanto-cuesta-chatbot-ia-barcelona',
  'whatsapp-clinicas-organizar-recepcion', 'cuanto-cuesta-crm-clinica-dental', 'recepcionista-virtual-ia-clinicas',
  'como-captar-pacientes-sin-perderlos-en-whatsapp',
];

describe.skipIf(!hasDist)('coherencia comercial y demo del producto NØVA', () => {
  it('el producto y las siete guías reflejan la prueba vigente', () => {
    for (const page of ['software-nova', ...articleSlugs.map((slug) => `blog/${slug}`)]) {
      const d = doc(page);
      expect(d.body.textContent, page).not.toMatch(/3 días/);
      expect(d.body.textContent, page).toMatch(/7 días.{0,15}sin tarjeta/);
    }
    expect(doc('software-nova').querySelector('meta[name="description"]')?.getAttribute('content')).toContain('7 días sin tarjeta');
  });
  it('la web de agencia dirige al tour real con origen y fragmento válidos', () => {
    for (const [page, source, campaign] of [
      ['software-nova', 'web', 'software-nova'],
      ['sectores/medicina-estetica', 'web', 'sector-medicina-estetica'],
      ...['que-es-un-crm-con-ia', 'recepcionista-virtual-ia-clinicas', 'seguimiento-consultas-whatsapp-clinica-estetica'].map((slug) => [`blog/${slug}`, 'blog', slug]),
    ]) {
      const a = Array.from(doc(page).querySelectorAll('a[href]')).find((link) => (link.getAttribute('href') || '').startsWith('https://app.visionnovaia.com/centros-de-estetica?'));
      expect(a, page).toBeTruthy();
      const url = new URL(a!.getAttribute('href')!);
      expect(url.hash, page).toBe('#demo');
      expect(url.searchParams.get('utm_source'), page).toBe('visionnovaia');
      expect(url.searchParams.get('utm_medium'), page).toBe(source);
      expect(url.searchParams.get('utm_campaign'), page).toBe(campaign);
      expect(a!.textContent, page).toMatch(/NØVA|CRM/);
    }
  });
  it('la página de campaña de diagnóstico conserva su noindex y una vista previa social válida', () => {
    const d = doc('diagnostico-estetica');
    expect(d.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex,follow');
    expect(d.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe('https://www.visionnovaia.com/diagnostico-estetica');
    expect(d.querySelector('meta[property="og:image"]')?.getAttribute('content')).toBe('https://www.visionnovaia.com/brand/og-default.jpg');
  });
  it('la landing de agencia mantiene su canonical, H1 y CTA de auditoría', () => {
    const d = doc('sectores/medicina-estetica');
    expect(d.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe('https://www.visionnovaia.com/sectores/medicina-estetica');
    expect(d.querySelectorAll('h1')).toHaveLength(1);
    expect(Array.from(d.querySelectorAll('a[data-open-form]')).some((a) => /auditoría gratuita/i.test(a.textContent || ''))).toBe(true);
  });
});
