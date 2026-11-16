# Plan de enlaces a NØVA y artículos — semana del 16/11/2026

**Estado: BORRADOR para aprobar. No se ha publicado ni enviado nada a terceros.**
Los 4 artículos están en `docs/seo/borradores/` (fuera de `src/`, no se despliegan).

---

## 0. Lectura de Search Console (CSV del 18/10 al 14/11, 28 días)

| Semana | Clics | Impresiones | CTR | Posición media (ponderada) |
|---|---|---|---|---|
| 18–24 oct | 0 | 357 | 0 % | 62,6 |
| 25–31 oct | 2 | 689 | 0,29 % | 46,0 |
| 1–7 nov | 4 | 1.637 | 0,24 % | 41,7 |
| 8–14 nov | 7 | 1.710 | 0,41 % | 35,2 |
| **Total** | **13** | **4.393** | **0,30 %** | — |

- **Lo bueno:** impresiones ×4,8 en tres semanas y posición media de 62 a 35. Google ya indexa y prueba la web.
- **Lo malo:** una posición media de 30–40 es la página 3 o 4: casi nadie llega ahí. Los clics salen de unas pocas consultas que ya estaban en posiciones 4–16 (datos del 5/11).
- **No se puede atribuir** cada subida a un cambio concreto (p. ej. el pico del 9/11, 447 impresiones). Lo anoto como hecho, no como causa.
- **Límite de este CSV:** solo trae el gráfico. Para optimizar títulos necesito además las pestañas **Páginas** y **Consultas** exportadas (28 días). Con ellas ordeno por «impresiones altas y CTR bajo» y reescribo title/description de esas URLs sin cambiar la URL.

## 1. Qué de los 20 artículos ya existe (regla: una intención = una página)

| # | Tema pedido | Estado | Acción |
|---|---|---|---|
| 1 | Cuánto cuesta una agencia de Meta Ads | Solapa con `cuanto-cuesta-una-agencia-de-marketing-digital` | **Actualizar** esa página con un apartado de Meta Ads, no crear otra |
| 2 | Meta Ads para clínicas dentales | Existe `como-conseguir-pacientes-clinica-dental-meta-ads` | Actualizar (estructura de campaña, qué medir, puente a NØVA) |
| 3 | Captar pacientes sin perderlos en WhatsApp | Existe | Nada |
| 4 | Agente de voz con IA | Existe `agente-voz-ia-como-funciona` | Añadir «qué no puede hacer» si falta |
| 5 | Chatbot vs agente de voz vs recepcionista | Existe `chatbot-vs-agente-voz-ia` | Añadir la tercera opción (recepcionista) |
| 6 | Chatbot IA Barcelona | Existe y posiciona | Ampliar |
| 7 | Recepcionista virtual clínicas | Existe y posiciona | Ampliar, vigilar canibalización con el de la app |
| 8 | Aparecer en respuestas de IA | Existe `como-aparecer-en-chatgpt-perplexity-google-ia` | Nada |
| **9** | **Web para una clínica** | **Nuevo** | **Borrador 2 (adjunto)** |
| 10 | Contactos de Meta Ads | Existe | Nada |
| **11** | **Medir si tus anuncios venden** | **Nuevo** (el CAC existente trata «cuánto puedes pagar», no la cadena de medición) | **Borrador 1 (adjunto)**; se enlazan entre sí |
| 12 | Automatización n8n para pymes | Nuevo | Lote 3 |
| **13** | **Marketing para fisioterapeutas** | **Nuevo** | **Borrador 3 (adjunto)** |
| 14 | Marketing para centros de estética | Nuevo (hay sector `medicina-estetica`) | Lote 2 |
| 15 | Marketing para reformas | Existe `marketing-para-empresas-de-reformas-conseguir-presupuestos` | Nada |
| 16 | Marketing para inmobiliarias | Existe `meta-ads-inmobiliarias-…` | Nada |
| 17 | Marketing para abogados | Nuevo (con deontología) | Lote 2 |
| 18 | Marketing para gimnasios | Nuevo | Lote 3 |
| 19 | Vídeo corto para negocios locales | Solapa con `ideas-de-videos-para-clinicas-dentales` | Decidir: página nueva solo si la intención es «negocios locales» y no «clínicas» |
| **20** | **Auditoría de marketing en 10 puntos** | **Nuevo** | **Borrador 4 (adjunto)** |

Conclusión: de 20, **8 son realmente nuevos**, 9 ya existen y 3 se resuelven ampliando. Crear los 20 duplicaría intenciones y canibalizaría lo que ya posiciona.

**Calendario propuesto (2 por semana):** esta semana borradores 11, 9, 13, 20 (aprobación) → semana 2: 14 y 17 → semana 3: 12 y 18 → semana 4: ampliaciones de 1, 2, 5, 6 y 7.

## 2. Tarea 1(a): dónde enlazar a NØVA desde visionnovaia.com

Reglas aplicadas: 1–3 enlaces por artículo, máximo uno cada 300 palabras, anclas distintas, UTM `utm_campaign=<slug del artículo origen>`, sin nofollow. **Antes de implementar compruebo qué destino ya tiene cada artículo para no repetirlo.**
Los 28 destinos de la tabla de Nova responden **200 sin redirecciones** (comprobado el 16/11/2026).

### Artículos sin ningún enlace a NØVA (los que encajan)

| Artículo origen | Destino (app.visionnovaia.com/blog/…) | Ancla propuesta |
|---|---|---|
| chatbot-vs-agente-voz-ia | cuanto-cuesta-un-chatbot-de-whatsapp-con-ia | «qué incluye el precio de un chatbot de WhatsApp» |
| agente-voz-ia-como-funciona | automatizar-whatsapp-business-negocio-de-servicios | «cómo automatizar WhatsApp Business en un negocio de servicios» |
| cuanto-puedes-pagar-por-un-cliente-cac | anuncios-click-to-whatsapp-seguir-leads-y-medir-ventas | «cómo seguir los leads de anuncios a WhatsApp» |
| marketing-para-empresas-de-reformas-… | crm-para-empresas-de-reformas | «CRM para empresas de reformas» |
| meta-ads-inmobiliarias-… | crm-para-inmobiliarias-con-whatsapp | «CRM para inmobiliarias con WhatsApp» |

**No fuerzo enlaces** en `que-es-geo-optimizacion-ia`, `como-aparecer-en-chatgpt-…`, `perfil-de-empresa-google-seo-local`, `jornada-de-grabacion-…` ni `como-elegir-agencia-marketing-barcelona`: no tienen un encaje natural y un enlace forzado resta confianza.

### Segundo enlace en artículos que ya tienen uno (si el destino no se repite)

| Artículo origen | Destino | Ancla propuesta |
|---|---|---|
| que-es-un-crm-con-ia | que-es-un-crm-con-whatsapp-y-para-que-sirve | «qué es un CRM con WhatsApp» |
| como-filtrar-contactos-cliente-cualificado | seguimiento-de-clientes-potenciales-mensajes-que-no-molestan | «calendario de seguimiento» |
| whatsapp-business-api-oficial-vs-app | rgpd-whatsapp-y-crm-checklist-para-pymes | «lista de comprobación de RGPD con WhatsApp» |
| como-conseguir-pacientes-clinica-dental-meta-ads | recepcionista-ia-clinica-dental-que-puede-hacer | «qué puede hacer una recepcionista con IA en una clínica dental» |
| cuanto-cuesta-chatbot-ia-barcelona | cuanto-cuesta-un-chatbot-de-whatsapp-con-ia | «cuánto cuesta un chatbot de WhatsApp con IA» (si no está ya) |

### Páginas de servicios y home (una frase que explica qué es NØVA)

| Página | Frase propuesta | Destino |
|---|---|---|
| /sistema-ia | «El seguimiento de cada contacto lo puedes llevar en NØVA, nuestro CRM con WhatsApp oficial e IA para negocios de servicios.» | `/` de la app |
| /whatsapp-business-api | «NØVA es nuestro software para atender WhatsApp con la API oficial desde una bandeja compartida; la prueba es de 3 días.» | `/empezar` |
| /publicidad-meta-ads | «Para seguir qué anuncio trae cada contacto, consulta [cómo seguir los leads de anuncios a WhatsApp].» | guía de click-to-WhatsApp |
| /sectores/clinicas-dentales | Ya enlaza a `/clinicas-dentales` (5/11). Nada. | — |
| Home | Ya tiene la sección de software y enlace con UTM. Nada. | — |
| /software-nova | Ya enlaza a `/empezar` y a planes. Nada. | — |

Pie de página: **no** se añade (la regla prohíbe repetirlo en todo el sitio).

## 3. Tarea 1(b): 15 oportunidades de backlinks externos (sin publicar nada)

**Texto base de entidad (idéntico en todas las fichas):**
- *Corta (≤160):* «NØVA es un CRM con WhatsApp oficial e IA para negocios de servicios, de Vision Nova AI. Prueba de 3 días, sin permanencia.»
- *Agencia:* «Vision Nova AI es una agencia de marketing e IA en Cataluña: Meta Ads, contenido, chatbots y agentes de voz, y visibilidad en IA.»
- Precios en todas partes: 59, 129 y 249 €/mes sin IVA (verificado en la app el 16/11/2026); los mensajes de WhatsApp los cobra Meta aparte.
- NAP: nombre, dirección y teléfono **idénticos** a los de la web (`src/config/site.ts`). **Dato a confirmar:** la web muestra dirección en Girona y tu brief dice base en Cataluña; usa la misma en todas las fichas.

| # | Oportunidad | Tipo | Por qué | Dificultad | Qué pedirías |
|---|---|---|---|---|---|
| 1 | Google Business Profile de Vision Nova | Ficha | Base del SEO local; coherencia NAP | Baja (verificación por correo/vídeo) | Enlace a `www.visionnovaia.com` |
| 2 | LinkedIn: página de empresa Vision Nova AI | Ficha | Autoridad de marca; la citan los asistentes de IA | Baja | Web + descripción base |
| 3 | Crunchbase | Ficha | Fuente de datos de empresa muy rastreada | Baja | Web y descripción |
| 4 | Product Hunt (NØVA) | Lanzamiento | Enlace y descubrimiento; exige cuenta real y preparar el lanzamiento | Media | `app.visionnovaia.com` |
| 5 | Capterra / GetApp / Software Advice (un solo alta de proveedor en Gartner Digital Markets) | Directorio de software | Búsquedas «mejor CRM con WhatsApp»; tres directorios con un trámite | Media (revisan y piden datos de producto) | Ficha de NØVA con enlace |
| 6 | G2 | Directorio de software | Autoridad; **sin reseñas inventadas ni compradas** | Media | Ficha de NØVA |
| 7 | AlternativeTo | Directorio | Aparece en «alternativas a HubSpot/Zoho» | Baja | Ficha de NØVA como alternativa |
| 8 | SaaSHub | Directorio | Alta gratuita, categoría CRM | Baja | Ficha de NØVA |
| 9 | Sortlist (agencias, muy usado en España/Europa) | Directorio de agencias | Clientes que comparan agencias; **solo reseñas reales** | Media | Perfil de la agencia |
| 10 | Cámara de Comercio de Girona o de Barcelona (según tu domicilio) | Asociación local | Enlace local de autoridad; puede requerir ser socio | Media | Ficha de socio con web |
| 11 | Blog de marketing (guest post 1) | Artículo invitado | Ver temas en el punto 4 | Alta (aceptan pocos) | Enlace editorial a la guía correspondiente |
| 12 | Medio de salud/odontología (guest post 2) | Artículo invitado | Público de clínicas, nuestro sector más trabajado | Alta | Enlace a la guía de CRM para clínicas |
| 13 | Asociaciones de comerciantes o empresarios de El Vendrell / Tarragona (por identificar) | Asociación local | Ancla local para el SEO de esas dos ciudades | Media | Ficha o nota de socio |
| 14 | Webinar o guía conjunta con una gestoría o proveedor de gestión | Colaboración | Audiencia complementaria; enlace recíproco editorial | Media | Enlace en su página del evento |
| 15 | Nota de prensa local o comarcal (solo si hay noticia real, p. ej. el lanzamiento de NØVA) | Prensa | Menciones con enlace en medios locales | Media-alta | Enlace a la página de NØVA |

Nota honesta: en los puntos 11, 12, 13 y 15 **no he verificado** que el medio o la asociación acepte colaboraciones; marco «por confirmar» y lo comprobaré por la vía pública antes de redactar el mensaje. No contacto a nadie sin tu OK.

**Texto propuesto para las fichas 1–9 (descripción larga, ≤ 500 caracteres):**
«Vision Nova AI es una empresa tecnológica y agencia de marketing con base en Cataluña. Ayudamos a negocios de servicios a atraer y atender clientes con Meta Ads, contenido, chatbots, agentes de voz con IA y visibilidad en buscadores y asistentes de IA. También desarrollamos NØVA, un CRM con WhatsApp oficial e IA para negocios de servicios: ficha por contacto, pipeline, bandeja compartida, agenda y asistente que cualifica y reserva citas. Prueba de 3 días y sin permanencia. No garantizamos resultados: cada proyecto depende del sector, la oferta y la atención.»

## 4. Artículos invitados: 5 temas con 2 titulares

| # | Tema | Titular A | Titular B | Medio objetivo (por confirmar) |
|---|---|---|---|---|
| 1 | Seguimiento de contactos en negocios de servicios | «Por qué un contacto que no contesta no es un contacto perdido» | «El calendario de seguimiento que no molesta al cliente» | Blog de marketing / negocios |
| 2 | Medir anuncios | «Del clic a la venta: las cinco cifras que importan de verdad» | «Por qué tu informe de anuncios no responde a la pregunta del dueño» | Blog de marketing |
| 3 | Clínicas y WhatsApp | «Cómo ordenar el WhatsApp de una clínica sin perder pacientes» | «Recepción, WhatsApp y IA: qué automatizar y qué no» | Medio de salud/odontología |
| 4 | RGPD y WhatsApp | «WhatsApp y RGPD: lista de comprobación para pymes» | «Lo que tu negocio debe revisar antes de atender clientes por WhatsApp» | Asesoría/gestoría o negocios |
| 5 | IA en la atención | «Qué puede y qué no puede hacer una recepcionista con IA» | «Chatbot, agente de voz o recepcionista con IA: cómo elegir» | Medio tecnológico/pyme |

## 5. Fichas de los 4 artículos del lote 1

Datos comunes: Article, BreadcrumbList y FAQPage los genera la plantilla (FAQ solo con preguntas visibles). Pasan los tests SEO del repositorio (probados copiándolos a `src/content/blog` y quitándolos después). Enlaces externos comprobados: todos responden (el RGPD en EUR-Lex devuelve 202 por su protección anti-bots, comprobado como válido). El `Real Decreto 1907/1996` es `BOE-A-1996-18085` (lo corregí: mi primer enlace apuntaba a otra norma).

| Campo | 1. Medir anuncios | 2. Web para clínica | 3. Fisioterapeutas | 4. Auditoría 10 puntos |
|---|---|---|---|---|
| Slug | como-medir-si-tus-anuncios-venden | cuanto-cuesta-una-web-para-una-clinica | marketing-para-fisioterapeutas | auditoria-marketing-digital-pyme-10-puntos |
| Palabra clave | cómo medir si funcionan los anuncios | cuánto cuesta una web para una clínica | marketing para fisioterapeutas | auditoría de marketing digital pyme |
| Variantes | coste por cita, coste por lead, medir Meta Ads | precio web clínica dental, diseño web clínica | captar pacientes fisioterapia, publicidad fisioterapeuta | revisar marketing de mi negocio, checklist marketing |
| Intención | Informacional con vía a servicio | Comercial-informacional | Informacional-comercial | Informacional (lead magnet) |
| Title (≤60) | Cómo medir si tus anuncios venden: coste por cita y venta | Cuánto cuesta una web para una clínica y qué incluir | Marketing para fisioterapeutas: cómo conseguir pacientes | Auditoría de marketing digital para pymes en 10 puntos |
| Palabras | ≈800 | ≈670 | ≈600 | ≈720 |
| Enlaces a NØVA | 2 (click-to-WhatsApp; responder en 5 min) | 1 (CRM clínicas dentales) | 1 (CRM fisioterapeutas) | 2 (responder en 5 min; qué es un CRM con WhatsApp) |
| Enlaces internos | CAC, servicio Meta Ads | diseño web, sector dental, ficha Google | medir anuncios, ficha Google, vídeo | medir anuncios, servicios, contacto |
| Fuentes | Ayuda de Meta | LSSI, RGPD, AEPD | RD 1907/1996, políticas de Meta | LSSI, RGPD, AEPD |

**Pendientes de los 4 artículos:**
- **Imagen propia con alt:** no la tengo. Necesito 1 foto por artículo (puede ser de la jornada de grabación) o autorizo a generar un esquema/ilustración propia sin personas.
- **Revisión legal del 3:** la sección de publicidad sanitaria y el consentimiento de pacientes conviene que la valide el colegio profesional o tu asesor antes de publicar.
- **Tamaño:** 600–800 palabras es corto frente a las guías de la competencia. Puedo ampliarlos con ejemplos propios si me das casos reales (anonimizados y con permiso).
- **Cero cifras de mercado** en los cuatro: no hay fuente oficial con fecha. Los ejemplos usan fórmulas, no números.

## 6. Medición (cada lunes)

1. Search Console de ambas webs: impresiones, clics, CTR y posición por página y consulta (pido el export).
2. Altas en NØVA con `origen=visionnovaia` y `utm_campaign` por artículo (hay que confirmar que la app guarda esos parámetros).
3. Consulta mensual a ChatGPT, Perplexity y Gemini («¿qué CRM con WhatsApp recomiendas para una clínica en España?») y anotar el resultado tal cual: se hace **el 1 de diciembre**; lo registro sin maquillar.

## 7. Lo que necesito de ti

1. **OK a los 4 borradores** (o cambios) para publicarlos y para insertar los enlaces de la sección 2.
2. **Exportar de Search Console** las pestañas Páginas y Consultas (28 días) de `visionnovaia.com` y de `app.visionnovaia.com`.
3. **Dirección oficial** para las fichas (Girona o la de Cataluña que prefieras).
4. **Permiso** para crear las fichas 1–9 (las cuentas deben ser tuyas; yo preparo los textos).
5. **Foto** por artículo o autorización para una ilustración.
