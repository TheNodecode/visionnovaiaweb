---
title: "Plantilla UTM para campañas de una clínica estética"
description: "Aprende a nombrar campañas y enlaces con parámetros UTM, evitando datos personales y conservando el origen cuando resulta verificable."
date: 2026-12-24
author: "stiven"
tags: ["Medicina estética", "Medición"]
readTime: 3
answer: "Usa una convención de fuente, medio, campaña y pieza. Nunca pongas datos personales ni clínicos en URLs, y verifica que el origen se conserva."
related: ["/sectores/medicina-estetica"]
readNext: ["como-medir-si-tus-anuncios-venden"]
cta:
  title: "Revisa el origen de tus consultas"
  lead: "Examinamos el recorrido registrado y cómo interpretar el informe sin atribuciones inventadas."
  button: "Solicitar auditoría gratuita"
---

Dos campañas pueden enlazar a la misma página de valoración. Si las nombramos de manera inconsistente, al cabo de unas semanas puede resultar difícil distinguir qué tráfico procede de cada actividad. Los parámetros UTM ayudan a identificar enlaces sin convertirlos en fichas de pacientes.

## Establece un vocabulario compartido

Define cómo se escribe cada fuente, medio y campaña. Por ejemplo, para un enlace de anuncio que lleva a una página administrativa podrías emplear utm_source=instagram, utm_medium=paid_social y utm_campaign=valoracion_dic. El contenido puede identificar una variante mediante utm_content=version_a.

Utiliza nombres acordados, letras minúsculas y separadores consistentes. Nunca incluyas teléfonos, nombres, motivos médicos ni detalles de un tratamiento personal en un parámetro de URL. Las URLs pueden quedar en historiales y herramientas de medición.

Puedes consultar el [creador de URLs de Google Analytics](https://support.google.com/analytics/answer/10917952?hl=es) para conocer el propósito de los parámetros. Una etiqueta no garantiza, por sí sola, que la herramienta de destino registre correctamente el recorrido.

## Crea un registro antes de distribuir

Prepara una tabla con objetivo, enlace de destino, etiquetas, fecha, canal previsto y responsable. Cuando una campaña cambie, conserva el registro anterior y añade la variante.

Abre cada enlace en un entorno autorizado y comprueba que la página carga. Si se redirige, verifica qué ocurre con las etiquetas sin enviar formularios reales. El destino debe continuar funcionando con los parámetros adicionales.

## Lee los resultados con límites

El origen registrado en una visita no demuestra necesariamente qué anuncio causó una contratación. Puede haber recorridos entre dispositivos, visitas posteriores y otros canales. Si recepción no dispone de un vínculo verificable, marca el origen como desconocido.

Nunca rellenes a mano una etiqueta para atribuir un contacto a una campaña por intuición. La mejora del registro es una tarea distinta de la mejora de los anuncios.

## Modelo de nomenclatura usable

Ejemplo ficticio de un registro listo para copiar, sin enlazar una campaña activa:

| Destino | Fuente | Medio | Campaña | Variante |
|---|---|---|---|---|
| Página de valoración | meta | paid_social | valoracion_local | pieza_a |
| Página de valoración | meta | paid_social | valoracion_local | pieza_b |
| Página de valoración | instagram | organic_social | perfil | enlace_perfil |

Antes de activar nada, registra estos valores en una hoja con responsable, destino, fecha y versión. No utilices teléfono, nombre, tratamiento solicitado por una persona, síntomas o identificadores personales en URL o parámetros de analítica. Comprueba en un entorno de prueba que los parámetros llegan hasta el evento comercial autorizado, y que un enlace posterior no los sobrescribe sin criterio. Cuando falte origen, conserva desconocido.

Lectura complementaria: [guía de Visión Nova sobre este punto](/blog/como-medir-si-tus-anuncios-venden).

En la [auditoría de captación de clínicas estéticas](/sectores/medicina-estetica) revisamos qué información ya recoge el sistema de la clínica y cómo hacerla útil para decidir sobre inversión.
