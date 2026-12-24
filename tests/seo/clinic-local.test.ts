import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { JSDOM } from 'jsdom';

const hasDist = existsSync('dist/index.html');
const doc = (p: string) => new JSDOM(readFileSync(`dist/${p}.html`, 'utf8')).window.document;
const cities = ['Barcelona', 'Tarragona'];

describe.skipIf(!hasDist)('marketing local para clínicas', () => {
  it.each(cities)('%s mantiene URL canónica y ofrece Scale real', (city) => {
    const slug = 'agencia-marketing-' + city.toLowerCase();
    const d = doc(slug);
    expect(d.title).toContain(`marketing para clínicas en ${city}`);
    expect(d.querySelector('h1')?.textContent).toContain(`marketing para clínicas en ${city}`);
    expect(d.querySelector('link[rel=canonical]')?.getAttribute('href')).toBe('https://www.visionnovaia.com/' + slug);
    const offer = d.querySelector('#oferta')?.textContent ?? '';
    for (const term of ['NØVA Scale', 'grabación', 'página para el tratamiento', 'WhatsApp', 'asistencias', 'desplazamientos y ampliaciones aparte']) expect(offer, term).toContain(term);
    expect(offer).not.toMatch(/Agente de voz 24\/7|Tus redes, gestionadas|menos de 60 s/);
    expect(d.querySelector('#formulario')).toBeTruthy();
    expect(d.querySelector('#guarantee-title')?.textContent).toContain('Medicina estética');
  });
  it.each(['index', 'sectores/medicina-estetica', 'blog/marketing-digital-el-vendrell-negocios-locales', 'blog/videos-clinica-medicina-estetica-rodaje-mensual'])('%s enlaza las dos ciudades en contenido', (path) => {
    const d = doc(path);
    for (const c of cities) expect(d.querySelector(`main a[href="/agencia-marketing-${c.toLowerCase()}"]`)).toBeTruthy();
  });
  it('el resumen para agentes no identifica una sede distinta de la real', () => {
    const t = readFileSync('dist/llms.txt', 'utf8');
    expect(t).toContain('base en El Vendrell');
    expect(t).not.toContain('Carrer Puig Pedrós');
  });
});

describe.skipIf(!hasDist)('oferta visible de NØVA Scale', () => {
  it('presenta el periodo y costes antes de la auditoría sin inventar tarifa', () => {
    const d = doc('sectores/medicina-estetica');
    const offer = d.querySelector('#oferta')?.textContent ?? '';
    for (const term of ['Un programa de 90 días', 'Tu inversión, clara antes de empezar', 'propuesta por escrito', 'mensualidad', 'presupuesto publicitario recomendado', 'Solicitar mi auditoría gratuita']) expect(offer, term).toContain(term);
    expect(d.querySelector('#formulario')).toBeTruthy();
    expect(d.querySelectorAll('h1')).toHaveLength(1);
  });
});

describe.skipIf(!hasDist)('alcance comercial de los servicios combinables', () => {
  it.each(['agencia-marketing-el-vendrell','agencia-marketing-madrid','agencia-marketing-valencia','agencia-marketing-malaga','gestion-redes-sociales','sistema-ia','diseno-web','creacion-de-contenido','publicidad-meta-ads','whatsapp-business-api'])('%s distingue los servicios presupuestados de Scale', (path) => {
    const d = doc(path);
    const offer = d.querySelector('#oferta')?.textContent ?? '';
    expect(offer).toContain('no todos forman parte del mismo paquete');
    expect(offer).toContain('publicación orgánica, voz y Google Ads se presupuestan aparte');
    expect(d.querySelector('#oferta .offer-check')?.textContent?.trim()).toBe('A medida');
    expect(offer).not.toContain('Va dentro del montaje, no es una partida aparte');
    const oldGuarantee = d.querySelector('#guarantee-title');
    if (oldGuarantee) expect(oldGuarantee.textContent).toContain('Tu propuesta, por escrito');
    expect(d.querySelector('#formulario')).toBeTruthy();
  });
  it('conserva la garantía aprobada de estética y las condiciones explícitas', () => {
    const d = doc('sectores/medicina-estetica');
    const text = d.querySelector('main')?.textContent ?? '';
    expect(text).toContain('desde el rodaje o desde que recibamos acceso a tu cuenta publicitaria, lo que ocurra más tarde');
    expect(text).toContain('Si no cumplimos, no cobramos la gestión del mes siguiente.');
    expect(text).toContain('30 días naturales');
    expect(text).toContain('90 días');
  });
});
