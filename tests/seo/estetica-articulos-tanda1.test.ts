import { describe, expect, it } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { JSDOM } from 'jsdom';
const slugs = ["presupuesto-produccion-reels-clinica-estetica", "nuevo-filmmaker-clinica-estetica-agencia-actual", "revision-guiones-publicidad-clinica-estetica", "videos-clinica-estetica-sin-grabar-pacientes", "auditoria-cuenta-publicitaria-meta-clinica-estetica", "reconciliar-informe-meta-ads-recepcion-clinica-estetica", "etiquetas-utm-publicidad-clinica-estetica-plantilla", "valoraciones-primera-visita-reprogramaciones-informe", "publicidad-clinica-estetica-90-dias-plan-validacion"];
const dist = 'dist';
describe.skipIf(!existsSync(dist))('primera tanda de captación y producción estética', () => {
  it.each(slugs)('%s mantiene canonical, ruta, título y respuesta corta', (slug) => {
    const d = new JSDOM(readFileSync(`dist/blog/${slug}.html`, 'utf8')).window.document;
    expect(d.querySelectorAll('h1')).toHaveLength(1);
    expect(d.querySelector('link[rel=canonical]')?.getAttribute('href')).toBe('https://www.visionnovaia.com/blog/' + slug);
    expect(d.querySelector('meta[name=robots]')?.getAttribute('content') ?? '').not.toContain('noindex');
    expect(d.querySelector('.post-body')?.textContent?.length).toBeGreaterThan(1500);
    expect(d.querySelector('main')?.textContent).toContain('Respuesta corta');
    expect(d.querySelector('main a[href="/sectores/medicina-estetica"]')).toBeTruthy();
    expect(readFileSync('dist/sitemap-0.xml','utf8')).toContain('https://www.visionnovaia.com/blog/' + slug);
    expect(readFileSync(`dist/md/blog/${slug}.md`, 'utf8')).toContain('Respuesta corta');
    expect(readFileSync('dist/blog.html','utf8')).toContain('/blog/' + slug);
  });
});
