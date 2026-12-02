---
name: vision-nova-seo-2026-11-16
description: Encargo de Nova del 16/11/2026 (backlinks a NØVA + 20 artículos): qué se preparó, qué espera aprobación y datos de Search Console
metadata:
  type: project
---

**Encargo:** prompt de Nova (responsable de contenido, SEO y enlaces). Reglas: sin cifras inventadas, sin comprar enlaces/PBN, una intención = una página, **mostrar borrador y NO publicar ni contactar a terceros sin OK de Stiven**. Planes NØVA verificados en la app el 16/11: 59/129/249 €/mes sin IVA, 3 días gratis, sin permanencia.

**Search Console (18/10–14/11):** 13 clics, 4.393 impresiones, CTR 0,30 %; impresiones ×4,8 en 3 semanas, posición media 62,6→35,2 (págs. 3–4). El CSV solo trae el gráfico: falta export de Páginas y Consultas.

**Hecho (commit local de docs, sin subir):** `docs/seo/plan-enlaces-y-articulos-2026-11-16.md` (mapa de enlaces internos a NØVA, 15 backlinks externos, 5 temas de guest post, estado de los 20 artículos: solo 8 son nuevos, el resto existe o se amplía) y 4 borradores en `docs/seo/borradores/` (medir anuncios, web para clínica, fisioterapeutas, auditoría 10 puntos). Pasan los tests SEO; enlaces comprobados. Corregido: RD 1907/1996 = BOE-A-1996-18085.

**Pendiente de Stiven:** OK a borradores y enlaces; export de Search Console (Páginas/Consultas, ambas webs); dirección oficial para fichas (web dice Girona); foto por artículo; permiso para fichas/directorios. Calendario: sem 2 estética y abogados; sem 3 n8n y gimnasios; sem 4 ampliar 1,2,5,6,7. Consulta a ChatGPT/Perplexity/Gemini el 1/12.

Relacionado: [[vision-nova-seo-2026-11-05]], [[vision-nova-cem-media-2026-11-09]].

**ACTUALIZACIÓN 16/11/2026 (Stiven aprobó «déjalos completos y listos»):** commit 68380f0 publicado y verificado en producción: 4 artículos nuevos (como-medir-si-tus-anuncios-venden, cuanto-cuesta-una-web-para-una-clinica, marketing-para-fisioterapeutas, auditoria-marketing-digital-pyme-10-puntos) con FAQPage, versión Markdown y sitemap; 10 artículos existentes con un enlace nuevo a NØVA (UTM por artículo); páginas sistema-ia, whatsapp-business-api y publicidad-meta-ads con enlace a NØVA (bloque «Sigue explorando», NOVA_LINKS en src/pages/[slug].astro); llms.txt actualizado; IndexNow enviado (55 URLs, HTTP 200). Siguen sin hacer: imagen propia por artículo, fichas/directorios y guest posts (necesitan su OK y cuentas), export de Search Console (Páginas/Consultas), revisión legal del artículo de fisioterapeutas. Cuidado: no usar heredoc con python en Bash (se cuelga); usar Edit o node.
