# Portada y landing de estética (3/12/2026)

Sustituye, en textos y estructura, a `vision-nova-scale90-2026-12-02.md` (se conserva como historial).

## Decisiones vigentes
- NØVA Scale (sin "90"); 90 días es solo la duración inicial.
- Visita mensual, normalmente 2–3 horas. No publicar cantidades de piezas.
- Garantía: vídeos hechos y campaña en marcha en 30 días desde fecha de rodaje y acceso a la cuenta de anuncios; si no, el siguiente mes no se paga la gestión.
- Aparte: publicidad, plantillas de WhatsApp, desplazamientos, ampliaciones, publicación orgánica, agente de voz, Google Ads, integraciones.

## Textos principales
- Portada: «Damos a conocer tu clínica. Y acompañamos cada consulta hasta la reserva.»
- Estética: «Más personas interesadas en tu clínica. Un seguimiento que les ayude a reservar.»
- CTA único: «Solicitar mi auditoría gratuita». Secundario: «Ver cómo funciona».

## Estructura de estética (`EsteticaBody.astro`)
Cabecera, vídeo, tres problemas, cómo trabajamos, seguimiento por WhatsApp, producción (caso anterior dental, rotulado), qué incluye y qué aporta la clínica, garantía, preguntas, formulario. Fuera: ScaleProgram, ofertas duplicadas, primer mes, «al reservar», reparto IA/doctora (resumido en preguntas y seguimiento).

## Cabeceras (3/12, tarde; sustituye a la foto fija)
Stiven prefiere la composición de tres móviles (`HeroTrio.astro`, piezas en `data/trios.ts`) en portada, estética y dental: delante, el detrás de cámaras (`video/rodaje/detras.mp4`, ~6 s, solo Stiven); detrás, dos piezas (dental: anuncios del caso anterior; estética: fotos de banco ilustrativas). No le gusta la foto fija grande.

## Pendiente
Fotos reales en una clínica de estética; confirmar permisos de las piezas dentales, de la persona que aparece en el vídeo y licencia de la música; unificar «jornada» en páginas de ciudad y servicio; actualizar 3 e2e antiguos (garantía de «15 clientes filtrados»).
