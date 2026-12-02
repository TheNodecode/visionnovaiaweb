---
name: vision-nova-estado-y-pendientes
description: Estado final (2026-10-16) de la web Visión Nova publicada y lista de lo que falta confirmar o hacer
metadata:
  node_type: memory
  type: project
  originSessionId: 716b2694-cce6-4ed8-b9d1-5fc5d559a768
  modified: 2026-10-16T16:41:11.771Z
---

**Hecho y publicado (www.visionnovaia.com, master, Vercel project `vision-nova`):**
- Iteración 1: web Astro completa (home, 6 servicios, 4 sectores, 4 ciudades, nosotros, trabajos, contacto, software-nova, legales, 404, blog de 7 artículos), formulario de 6 pasos → Nova CRM + FormSubmit + Calendly, SEO (sitemap, llms.txt, 301 de URLs antiguas), tests (vitest + Playwright).
- Iteración 2 (feedback del dueño): logo real recortado, scroll/animaciones más rápidos (lerp 0.15, sin backdrop-filter en cards), secciones crema alternadas, hero con móviles de CEM Valderas, oferta completa (OfferStack, FirstMonth, RealWork, Objections, AfterBooking) y landings distintas por página (sectores con orden y bloque propio).
- Material real usado: CEM Valderas (clínica dental, cliente actual; solo "cliente actual", NUNCA resultados/cifras) y foto detrás de cámaras de Stiven, en `assets-src/` y `public/img/clientes/`.

**Pendiente / confirmar con Stiven:**
1. Cuántos vídeos al mes y cada cuánto publica; si hay cuota de montaje aparte (la web no dice nada de precio/cuota).
2. Garantía de 30 días cuenta desde que arrancan campañas (semana 3): dejarlo en contrato.
3. Revisar tabla WhatsApp app vs API oficial (/whatsapp-business-api).
4. Originales (vídeo/imagen) de CEM Valderas: las capturas son de baja resolución.
5. Cuando Meta apruebe verificación: `metaPartner: true` en `src/config/site.ts`.
6. App app.visionnovaia.com: tarjeta "desde 950 €/mes · sin permanencia" contradice NovaScale (cambiar por "propuesta a medida").
7. FormSubmit: confirmar el email de activación en el primer envío.
8. Revisión legal (NIF y texto de privacidad); confirmar "respondemos en <24 h laborables" y derechos de uso de vídeos del cliente; permiso si el audio demo-dental-alameda nombra una clínica real.
9. Mejoras menores diferidas: precargar poster del hero (LCP ~2.4–2.7 s), chips del hero se parten en 2 líneas en desktop, marquee de sectores duplica items en el lector de pantalla, pixel/GA4 no cableados (necesitaría banner de cookies).
10. Carpeta basura vacía fuera del repo por borrar a mano: `C:\c\Users\stive\AppData\Local\Temp\claude\...`.

**Siguiente proyecto pedido:** skill de vídeo de ventas con Remotion (gratis, estilo Apple/Meta, subtítulos). Necesita clips detrás de cámaras y del cliente (con permiso), si hay voz de Stiven o solo texto+música, formatos 16:9 y/o 9:16.

Relacionado: [[vision-nova-project]], [[feedback-autonomia]], [[freellmapi-modelos-gratis]].
