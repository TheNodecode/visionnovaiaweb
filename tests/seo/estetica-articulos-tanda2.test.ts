import { describe, expect, it } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { JSDOM } from 'jsdom';
const slugs = ["videos-clinica-estetica-catalan-castellano", "auditoria-videos-antiguos-clinica-estetica", "capacidad-cabina-agenda-captacion-clinica-estetica"];
const dist = 'dist';
describe.skipIf(!existsSync(dist))('segunda tanda de captación y producción estética', () => {
  it.each(slugs)('%s mantiene canonical, ruta, título y respuesta corta', (slug) => {
    const d = new JSDOM(readFileSync(`dist/blog/${slug}.html`, 'utf8')).window.document;
    expect(d.querySelectorAll('h1')).toHaveLength(1);
    expect(d.querySelector('link[rel=canonical]')?.getAttribute('href')).toBe('https://www.visionnovaia.com/blog/' + slug);
    expect(d.querySelector('meta[name=robots]')?.getAttribute('content') ?? '').not.toContain('noindex');
    expect(d.querySelector('.post-body')?.textContent?.length).toBeGreaterThan(1500);
    expect(d.querySelector('.post-body table')).toBeTruthy();
    expect(readFileSync('dist/llms-full.txt','utf8')).toContain('/blog/' + slug);
    expect(d.querySelector('main')?.textContent).toContain('Respuesta corta');
    expect(d.querySelector('main a[href="/sectores/medicina-estetica"]')).toBeTruthy();
    expect(readFileSync('dist/sitemap-0.xml','utf8')).toContain('https://www.visionnovaia.com/blog/' + slug);
    expect(readFileSync(`dist/md/blog/${slug}.md`, 'utf8')).toContain('Respuesta corta');
    expect(readFileSync('dist/blog.html','utf8')).toContain('/blog/' + slug);
  });
});
