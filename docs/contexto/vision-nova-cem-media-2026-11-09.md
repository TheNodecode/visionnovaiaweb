---
name: vision-nova-cem-media-2026-11-09
description: "Material real de CEM Valderas en home y landing dental (9/11/2026): qué se usó, qué se excluyó por privacidad, cómo regenerarlo y qué debe confirmar Stiven"
metadata:
  node_type: memory
  type: project
  originSessionId: 716b2694-cce6-4ed8-b9d1-5fc5d559a768
  modified: 2026-11-09T21:59:41.004Z
---

**Hecho (commit 48a38a0, publicado):** home y `/sectores/clinicas-dentales` usan material real y en HD del caso CEM Valderas en vez de 5 capturas pequeñas repetidas. Sin tocar el repo de NØVA.

**Cómo funciona:** `scripts/cem-assets.mjs` (uso: `CEM_DIR="C:/Users/stive/Desktop/cem valderas" node scripts/cem-assets.mjs`; la carpeta real es `cem valderas`, no `cem valderas landing`) genera `public/video/cem/*.mp4` (12 s, 540 px, sin audio) y `public/img/cem/*.webp`. Datos en `src/data/media.ts` (CEM_CLIPS, CEM_ADS, CEM_CLINIC). Componentes: `RealWork.astro` (prop `set` home|dental, vídeos con `data-inview-video`, `preload="none"`), `ProofGallery.astro` (bloque `gallery` en el orden dental de `sector-sales.ts`), `PageHero.astro` (prop `visual`), `HeroPhones.astro`.

**Privacidad (regla):** excluido todo lo que muestra pacientes (vídeo testimonio, foto con persona, antes/después, flyers de niños). Sin cifras ni resultados del informe mensual. Textos y ofertas de las creatividades son de la clínica.

**Why:** el brief pedía credibilidad sin exponer pacientes ni prometer resultados.
**How to apply:** no añadir piezas de pacientes ni cifras de CEM sin permiso escrito de la clínica.

**Pendiente de Stiven:** confirmar que CEM autoriza usar todas las piezas; decidir si el nombre público es «NØVA» (regla de Nova) o «NØVA Intelligence» (como escribió él); la promesa del hero «Lo llenamos de clientes» no se tocó ni se verificó.

**WIP de otra sesión sin publicar:** SystemActs.astro, motion.ts, layout.spec.ts (3 actos en móvil; su test falla en el proyecto iphone).

Relacionado: [[vision-nova-project]], [[vision-nova-seo-2026-11-05]].
