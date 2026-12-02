---
name: vision-nova-seo-2026-11-05
description: "Reglas de contenido/SEO que Nova impuso el 5/11/2026 (NØVA, funciones reales, UTM, una intención = una página) y qué se hizo ese día"
metadata:
  node_type: memory
  type: project
  originSessionId: 716b2694-cce6-4ed8-b9d1-5fc5d559a768
  modified: 2026-11-05T17:33:16.976Z
---

**Contexto:** Stiven pasó un prompt de Nova (la IA de su app) como encargo de contenido y SEO. Datos de Search Console 5/11/2026 (7 días): 1.136 impresiones, 3 clics, posición media ≈ 43, 77 % España. Posiciones 4–16: recepcionista-virtual-ia-clinicas (consulta «recepcionista virtual clínica» pos. 4,6), cuanto-cuesta-chatbot-ia-barcelona («chatbot barcelona» 8,9), ideas-de-videos-para-clinicas-dentales, agencia-visibilidad-ia-barcelona, agente-voz-ia-malaga.

**Reglas (respetar siempre):**
- El producto se escribe **NØVA** (nunca «Nova», «CRM Nova» ni «Nøva Intelligence»). «Visión Nova» (empresa) y «NovaScale» (oferta de agencia) NO se tocan. En la web de la agencia NØVA = «nuestro software», con enlace a https://app.visionnovaia.com.
- No inventar cifras, casos, clientes ni resultados. Toda cifra lleva fuente oficial y fecha. No prometer pacientes, ventas, posiciones ni citas en asistentes de IA.
- **Solo funciones reales de NØVA:** CRM con ficha por contacto (origen, etapa, notas, tareas, documentos, etiquetas) y pipeline por sector; bandeja compartida de WhatsApp con API oficial, varios números y pausa de la IA cuando entra una persona; asistente de IA en WhatsApp y chat web (califica, propone horas de la agenda real, reserva sin dobles reservas, cancela/cambia, lista de espera); agenda por profesional y sala; recordatorios de cita (email y plantilla WhatsApp); seguimiento «No vino»; bonos y paquetes de sesiones (OJO: la palabra «bono» rompe el test SEO de la web, decir «paquetes de sesiones»); reparto de contactos; plantillas WhatsApp aprobadas por Meta y automatizaciones; campañas de email con baja de un clic; importación Excel/CSV; avisos al asesor; Finanzas básicas; prueba de 3 días y sin permanencia. Sectores: clínica/salud, belleza y uñas, inmobiliaria, reformas, educación, restaurante, agencia de viajes/migración, servicios profesionales, tienda. **NØVA NO es** software de historia clínica (sin odontograma, radiografías ni facturación sanitaria), no garantiza resultados y no tiene integración con Flowww. El agente de voz es servicio de la agencia, no de NØVA.
- Una intención de búsqueda = una página (www o app). Si existe, actualizar, no crear otra. No cambiar URLs con impresiones.
- Enlaces a la app con `appLink(campaña, {path, sector})` de `src/config/site.ts` (`?utm_source=visionnovaia&utm_medium=…&utm_campaign=<slug>`). En markdown: `https://app.visionnovaia.com/empezar?sector=clinica&utm_source=visionnovaia&utm_medium=blog&utm_campaign=<slug>`. Destinos reales: /empezar (con ?sector=clinica|belleza|inmobiliaria|reformas|educacion), /clinicas-dentales y /blog/<artículos> de la app.
- Titles ≤ 60 y descriptions ≤ 155 en artículos nuevos (la marca «| Visión Nova» solo se añade si cabe en 60: `src/lib/blog.ts`).

**Hecho el 5/11/2026 (publicado en master):** auditoría (`scripts/seo-audit.mjs`, `docs/seo/auditoria-2026-11-05.md`); renombrado a NØVA en toda la web; `/software-nova` reescrita solo con funciones reales; 5 artículos que ya posicionaban reescritos sin cifras sin fuente (misma URL), con tabla, FAQ y enlaces con UTM; lote 1 de 4 artículos nuevos (whatsapp-clinicas-organizar-recepcion, cuanto-cuesta-crm-clinica-dental, como-captar-pacientes-sin-perderlos-en-whatsapp, que-hacer-con-los-contactos-de-meta-ads); FAQPage generado desde las preguntas visibles y campo `updated` en el blog; robots.txt explícito (Googlebot, Bingbot, OAI-SearchBot, PerplexityBot); enlace cruzado /sectores/clinicas-dentales → app/clinicas-dentales; plan completo en `docs/seo/plan-contenido-2026-11-05.md` (mapa de keywords, calendario por lotes, ficha del lote 1, medición). El duplicado /blog-agente-voz-ia-malaga ya redirigía 308 a /blog/agente-voz-ia-malaga con canónica.

**Pendiente:** en la app, cambiar «Nøva Intelligence» y el `<title>` «Nova · CRM con IA…» a NØVA y enlazar a artículos de la agencia; vigilar canibalización entre el artículo de recepcionista de www y el de la app; lotes 2–4 (sectores reformas/inmobiliaria/academias/limpieza, etc.), 2 por semana; enlazar huérfanas (Madrid, Málaga, Valencia, Nosotros, Trabajos); imágenes propias; GA4/Meta Pixel; Search Console (Stiven debe verificar dominio y enviar sitemap).

Relacionado: [[vision-nova-seo-2026-10-28]], [[vision-nova-estado-y-pendientes]].

**Estado final 5/11/2026:** commit 4ffda76 en master, desplegado y verificado en producción (páginas 200, títulos nuevos, FAQPage, dateModified, enlaces con UTM, sin funciones fuera de lista en /software-nova). IndexNow enviado de nuevo a Bing con las URLs del sitemap. Nota: en el árbol de trabajo siguen cambios sin guardar de otra sesión (SystemActs.astro, motion.ts, layout.spec.ts: recorrido horizontal de los 3 actos en móvil; su test falla por `devices is not defined`); NO están publicados.
