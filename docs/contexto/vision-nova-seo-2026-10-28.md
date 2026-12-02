---
name: vision-nova-seo-2026-10-28
description: "Qué se hizo el 28/10/2026 para SEO/GEO local (Barcelona, El Vendrell, Tarragona) y qué depende de Stiven"
metadata:
  node_type: memory
  type: project
  originSessionId: 716b2694-cce6-4ed8-b9d1-5fc5d559a768
  modified: 2026-10-28T11:24:04.589Z
---

**Publicado en producción (master, commits b746197 y 81880bc):** páginas `/agencia-marketing-tarragona` y `/agencia-marketing-el-vendrell`; 15 artículos nuevos de blog (22 en total); versión Markdown de cada página (`/md/…`, servida con `Accept: text/markdown` mediante `middleware.ts` de Vercel + `Vary: Accept`); `llms.txt` y `llms-full.txt`; schema `areaServed` (Barcelona, El Vendrell, Tarragona, Girona); enlaces `tel:`; imagen LCP del hero en WebP con preload; clave IndexNow (`public/2b84a1b5…txt`, script `npm run indexnow`, ya enviadas 47 URLs a Bing, HTTP 202).

**Plan completo, keywords, backlinks Visión Nova ↔ Nova y pasos de Search Console:** `docs/seo/estrategia-seo-geo.md`. No hay datos de volumen reales (no se inventaron); falta conectar Search Console y, opcional, el conector de Ahrefs.

**Pendiente de Stiven:** verificar dominio en Search Console y enviar `sitemap-index.xml`; datos de ficha de Google Business Profile (zona de servicio, categorías, fotos); URLs de perfiles sociales para `sameAs`; IDs de GA4/Meta Pixel; reseña y enlace de CEM Valderas; pasar a Nova el prompt de enlaces de la app.

**Aviso técnico:** el árbol de trabajo tiene cambios sin guardar de otra sesión (SystemActs.astro, motion.ts, layout.spec.ts: recorrido horizontal de los 3 actos en móvil). No están publicados; su test falla (`devices is not defined`). Decidir si se rematan o se descartan.

**Rendimiento:** Lighthouse local móvil 92–94 (FCP 1,1–1,4 s, LCP simulado 2,7 s aunque en navegador real el LCP es ~0,46 s). Incluir todo el CSS en el HTML (`inlineStylesheets: 'always'`) se probó y no mejoró; se revirtió. Medir con PageSpeed Insights tras desplegar.

Relacionado: [[vision-nova-estado-y-pendientes]].
