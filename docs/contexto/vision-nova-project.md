---
name: vision-nova-project
description: "Contexto del proyecto Visión Nova (web de agencia de Stiven González; rediseño NovaScale en Astro, oct 2026)"
metadata:
  node_type: memory
  type: project
  originSessionId: 716b2694-cce6-4ed8-b9d1-5fc5d559a768
  modified: 2026-10-15T09:14:17.730Z
---

Visión Nova es la agencia de **Stiven González** (WhatsApp +34 610 85 97 03, email stiveng.visionnova@gmail.com, sede Girona, graba en toda España). Dominio: www.visionnovaia.com (Vercel). Software propio: Nova (app.visionnovaia.com, planes 59/129/249 €).

**Rediseño publicado 2026-10-16 en producción (master; rama `feat/rediseno-novascale`), spec y plan en `docs/superpowers/`): web reconstruida en Astro 7 + Tailwind 4 + GSAP/Lenis. Vende **NovaScale** = grabamos contenido en el negocio + redes + Meta Ads + IA (WhatsApp, voz, CRM Nova) que filtra clientes. Nicho: negocios locales de ticket alto (dental, estética, inmobiliarias, reformas). Formulario de 6 pasos → Nova CRM (`/api/conectar/...`) + FormSubmit + Calendly embebido.

**Decisiones del usuario (respetar):**
- NO precios de NovaScale en la web (cada propuesta a medida). Solo el software Nova "desde 59 €/mes" en la pantalla de no cualificados.
- No decir "Meta Partner/Tech Provider" hasta que Meta apruebe la verificación (flag `SITE.metaPartner` en `src/config/site.ts`).
- Garantía visible sin letra pequeña; condiciones solo en el FAQ. No usar la palabra "bonos".
- No preguntar facturación en el formulario (usa ticket medio + publicidad actual).
- Copy siempre original; no copiar a veltim.com (es de un colega) ni otras referencias. Nada inventado (clientes, cifras, años).
- Le encanta el fondo de vídeo iridiscente del hero (public/video/hero.mp4).
- Vídeos reales pendientes: se cambian solo en `src/data/media.ts`.

Relacionado: [[feedback-autonomia]].
