# Visión Nova — contexto para Claude Code

Web de **Visión Nova** (agencia de marketing + IA, base en Cataluña) en https://www.visionnovaia.com. Repo: `TheNodecode/visionnovaiaweb` (**público**: nunca subir claves, tokens ni datos personales).
Propietario: Stiven González. Habla en español de España, estilo directo, y pide avanzar sin preguntar de más.

## Dos marcas que no se mezclan
- **Visión Nova** = agencia y servicios a medida (Meta Ads, contenido, chatbots, agentes de voz, visibilidad en IA). Esta web.
- **NØVA** = software independiente (CRM con WhatsApp oficial e IA) en https://app.visionnovaia.com. Se escribe siempre «NØVA» (nunca «Nova», «CRM Nova» ni «Nøva Intelligence»). **No tocar el repositorio de NØVA.**
- «NovaScale» = nombre de la oferta de agencia: sin precios publicados, sin decir «Meta Partner» salvo que `SITE.metaPartner` sea `true`.

## Reglas de honestidad (no negociables)
- Ninguna cifra, cliente, caso, testimonio ni resultado inventado; toda cifra con fuente oficial y fecha.
- No prometer clientes, citas, ventas, posiciones ni citas en ChatGPT/Perplexity/Gemini.
- Solo funciones reales de NØVA (lista en `docs/contexto/vision-nova-seo-2026-11-05.md`). NØVA no es historia clínica ni ERP.
- CEM Valderas ya NO es cliente: no nombrarlo ni decir «cliente actual». El material anterior se presenta como «caso anterior», sin cifras y sin nombre. Primer paso comercial: auditoría gratuita (no llamada de 20 min). Base real: El Vendrell. Sin precios publicados.
- Una intención de búsqueda = una página. No cambiar URLs con impresiones.

## Stack y comandos
Astro 7 estático + Tailwind 4 + GSAP/Lenis + Vercel (se despliega solo con `git push origin master`).
- `npm run dev` / `npm run build` / `npm test` (= build + vitest: 62 tests + auditoría SEO) / `npx playwright test` (e2e iPhone y escritorio).
- `npm run indexnow` avisa a Bing de las URLs del sitemap.
- Blog en `src/content/blog/*.md` (FAQPage sale de «## Preguntas frecuentes»; títulos ≤65, descripciones 70–165; no usar la palabra «bono», decir «paquetes de sesiones»). Lista para IA en `public/llms.txt` (manual).
- Enlaces a la app: `appLink(campaña, {path, sector})` de `src/config/site.ts` (UTM `visionnovaia`). En markdown: `?utm_source=visionnovaia&utm_medium=blog&utm_campaign=<slug-origen>`.
- Formularios: `src/lib/lead.ts` envía a Nova CRM y a FormSubmit; si Nova falla guarda el lead en `localStorage` (`vn-lead-outbox`) y lo reenvía solo. Nunca mostrar error al visitante.
- Material CEM: `scripts/cem-assets.mjs` (carpeta origen en el PC de Stiven: `Desktop/cem valderas`).

## Contexto completo y estado
Notas detalladas, decisiones y pendientes en `docs/contexto/` (empieza por `INDICE.md`). Plan SEO en `docs/seo/`.

## Pendiente (a 2/12/2026)
- Stiven: verificar Search Console y enviar sitemap; exportar Páginas/Consultas de las dos webs; confirmar permiso de CEM para las piezas; correo de activación de FormSubmit; dirección oficial para fichas (la web dice Girona); fotos propias por artículo.
- Aprobación de Stiven antes de: fichas/directorios, guest posts, mensajes a terceros.
- Rama `wip/tres-actos-movil`: recorrido horizontal de los 3 actos en móvil; su test falla en el proyecto iPhone; **no fusionar en master hasta que pase en iPhone**.
- Consulta mensual a ChatGPT/Perplexity/Gemini sobre «CRM con WhatsApp para clínica en España» (anotar resultado tal cual).

## Actualización 2/12/2026

Leer `docs/contexto/vision-nova-scale90-2026-12-02.md` para las decisiones actuales. El programa se llama NØVA Scale (sin "90") y la garantía es: si no cumplimos, el siguiente mes no pagas la gestión. Actualiza el enfoque de portada y estética, el rodaje mensual y el alcance; conserva URLs dentales, diseño y la política de precios privados. Stiven autorizó expresamente publicar los cambios de esta sesión. El repositorio es público: mantener análisis privados y transcripciones fuera.
