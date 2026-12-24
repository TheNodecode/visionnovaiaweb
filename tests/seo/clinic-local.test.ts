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
