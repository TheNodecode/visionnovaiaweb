export type CitySlug =
  | 'agencia-marketing-madrid'
  | 'agencia-marketing-barcelona'
  | 'agencia-marketing-valencia'
  | 'agencia-marketing-malaga'
  | 'agencia-marketing-tarragona'
  | 'agencia-marketing-el-vendrell';

export type CityPage = {
  slug: CitySlug;
  city: string;
  seoTitle: string;
  seoDescription: string;
  hero: { eyebrow: string; title: string; titleAccent?: string; lead: string; bullets: string[] };
  localAngle: { title: string; paragraphs: string[] }; // 2–3 párrafos genuinamente locales
  sectorsHighlight: string[]; // slugs de sectores con peso en esa ciudad
  faq: { q: string; a: string }[]; // 4–5, específicas de la ciudad
  /** La oferta y el primer mes vistos desde esa ciudad (el rodaje implica viajar desde El Vendrell). */
    sales: {
      offerTitleHtml: string;
      offerLead: string;
      grabacion: string; // resultado de la jornada de grabación en esa ciudad
      ads: string; // resultado de las campañas en esa ciudad
      week2: { title: string; text: string };
      note: string; // nota del primer mes con el viaje
      proofTitleHtml: string;
      proofLead: string;
    };
  };
  
  export const CITIES: CityPage[] = [
    {
      slug: 'agencia-marketing-madrid',
      city: 'Madrid',
      seoTitle: 'Agencia de marketing en Madrid con IA | Visión Nova',
      seoDescription:
        'Agencia de marketing en Madrid: grabamos en tu negocio, lanzamos tus anuncios en Meta y una IA filtra cada contacto para que solo hables con quien compra.',
      hero: {
        eyebrow: 'Agencia de marketing en Madrid',
        title: 'Marketing en Madrid para destacar',
        titleAccent: 'donde todos compiten por la misma atención.',
        lead: 'En Madrid casi cualquier servicio tiene a otro negocio parecido a pocas calles. Grabamos contenido que solo puede ser tuyo, lo convertimos en anuncios para tu zona y dejamos a la IA atendiendo los mensajes antes de que el cliente pruebe suerte en otra parte.',
        bullets: ['Jornada de grabación pactada con tu agenda', 'Anuncios segmentados por barrio y zona', 'WhatsApp con una IA configurada para contestar en menos de 60 s'],
      },
      localAngle: {
        title: 'Lo que cambia cuando tu negocio está en Madrid',
        paragraphs: [
          'Madrid concentra una de las mayores ofertas de clínicas, centros de estética e inmobiliarias de España, y eso se nota en Instagram: el mismo cliente ve en una tarde los anuncios de cinco negocios que ofrecen lo mismo. Ganar esa comparación no depende de gastar más, sino de que tu vídeo transmita confianza en los primeros segundos y de contestar antes que nadie.',
          'También es una ciudad grande para moverse. Un anuncio que llega a toda la Comunidad atrae a gente que nunca cruzará la ciudad por tu servicio. Por eso trabajamos con radios y zonas concretas alrededor de tu negocio y dejamos que la IA confirme, en la primera conversación, que el contacto puede venir.',
          'En una ciudad donde cada minuto de tu equipo cuenta, el sistema está pensado para que nadie pierda la mañana con contactos que no van a comprar: la IA hace las preguntas incómodas y tu agenda se llena de citas con sentido.',
        ],
      },
    sales: {
      offerTitleHtml: 'Marketing a medida <span class="text-gold">en Madrid.</span>',
      offerLead: 'Lo mismo que montamos en cualquier ciudad, ajustado a cómo se compite en Madrid: rodaje en tu negocio, anuncios por barrio y una IA que contesta antes de que el cliente pruebe con el de la calle de al lado.',
      grabacion: 'Viajamos a tu negocio en Madrid una vez al mes y grabamos en un solo día, con los guiones escritos y el plan de rodaje cerrado contigo.',
      ads: 'Campañas limitadas a los barrios y radios de donde de verdad salen tus clientes, en lugar de a toda la Comunidad.',
      week2: { title: 'Viajamos a Madrid a grabar', text: 'Organizamos el viaje desde El Vendrell con antelación y elegimos contigo el día de menos movimiento. Grabamos en tu local y dirigimos cada toma.' },
      note: 'Plazos orientativos: dependen de la fecha que cerremos para viajar a Madrid y de la revisión de los anuncios por parte de Meta.',
      proofTitleHtml: 'El mismo trabajo, <span class="text-gold">en tu negocio de Madrid.</span>',
      proofLead: 'Son anuncios y vídeos reales de una clínica dental (caso anterior). Es el tipo de material que grabaríamos en tu local madrileño.',
    },
    sectorsHighlight: ['clinicas-dentales', 'medicina-estetica', 'inmobiliarias'],
    faq: [
      { q: '¿Tenéis oficina en Madrid?', a: 'No. Trabajamos desde El Vendrell y viajamos a Madrid para rodar. Campañas, IA y CRM se gestionan en remoto, y el seguimiento contigo lo hacemos por videollamada.' },
      { q: '¿Podéis anunciar solo en mi barrio o en mi zona de Madrid?', a: 'Sí. Ajustamos el área de los anuncios a un radio alrededor de tu negocio o a zonas concretas, para no pagar por contactos de puntas opuestas de la Comunidad que difícilmente se acercarán.' },
      { q: 'En Madrid hay muchísima competencia en mi sector. ¿Merece la pena?', a: 'Precisamente ahí es donde más se nota. Cuando todos anuncian lo mismo, gana quien muestra a su equipo real y quien responde primero. Las dos cosas son el centro de nuestro sistema.' },
      { q: '¿Cada cuánto venís a grabar a Madrid?', a: 'Una vez al mes. Elegimos juntos un día de menos movimiento en tu negocio para que el rodaje no choque con tus horas punta.' },
    ],
  },
  {
    slug: 'agencia-marketing-barcelona',
    city: 'Barcelona',
    seoTitle: 'Agencia de marketing para clínicas en Barcelona | Visión Nova',
    seoDescription:
      'Marketing para clínicas estéticas y dentales en Barcelona: rodaje mensual, Meta Ads, landing de tratamiento y seguimiento de consultas con NØVA.',
    hero: {
      eyebrow: 'Marketing sanitario · Barcelona',
      title: 'Agencia de marketing para clínicas en Barcelona.',
      titleAccent: 'Del anuncio a la cita.',
      lead: 'Para clínicas de medicina estética y dentales de Barcelona que quieren trabajar la captación con su propio equipo en cámara, anuncios por tratamiento y seguimiento de cada consulta por WhatsApp.',
      bullets: ['Guiones, rodaje mensual y edición', 'Meta Ads y landing por tratamiento', 'Seguimiento de contactos y citas en NØVA'],
    },
    localAngle: {
      title: 'Captación de pacientes en Barcelona y su área metropolitana',
      paragraphs: [
        'Si tu clínica está en el Eixample, Sarrià o Les Corts, la campaña no tiene por qué cubrir toda Barcelona. Revisamos de dónde llegan tus pacientes actuales, qué horarios de valoración ofreces y qué área tiene sentido para el tratamiento que quieras promocionar.',
        'El catalán, el castellano y otros idiomas pueden ser importantes para tu clínica. Antes del rodaje acordamos los idiomas de cada pieza, quién explica el tratamiento y qué respuestas puede ofrecer recepción. Las dudas clínicas siempre las resuelve vuestro equipo sanitario.',
        'Desde nuestra base en El Vendrell coordinamos una jornada mensual en tu clínica de Barcelona o su área metropolitana. El resto del servicio se gestiona en remoto: aprobación de guiones, campañas, página del tratamiento y revisión de consultas y citas.',
      ],
    },
    sales: {
      offerTitleHtml: 'NØVA Scale <span class="text-gold">en Barcelona.</span>',
      offerLead: 'Empezamos con un tratamiento prioritario de tu clínica. Conectamos contenido real, publicidad en Instagram y Facebook, una página específica y el seguimiento por WhatsApp. Periodo inicial de 90 días.',
      grabacion: 'Una visita mensual de grabación a tu clínica de Barcelona con guiones preparados y edición de las piezas acordadas.',
      ads: 'Campañas de Meta Ads adaptadas a la zona de captación de tu clínica y al tratamiento elegido.',
      week2: { title: 'Rodaje en tu clínica de Barcelona', text: 'Acordamos la fecha, los guiones y quién sale en cámara. Llegamos desde El Vendrell y grabamos las piezas previstas.' },
      note: 'Plazos orientativos: dependen de la fecha de rodaje, de los accesos y de la revisión de anuncios por Meta.',
      proofTitleHtml: 'Producción real, <span class="text-gold">no una maqueta.</span>',
      proofLead: 'Anuncios y vídeos de una clínica dental (caso anterior). Muestran cómo grabamos y editamos, no son resultados de medicina estética ni un caso local de Barcelona.',
    },
    sectorsHighlight: ['medicina-estetica', 'clinicas-dentales'],
    faq: [
      { q: '¿Qué incluye la agencia de marketing para clínicas en Barcelona?', a: 'En NØVA Scale incluimos una visita mensual de grabación con guiones y edición, Meta Ads, una landing del tratamiento, seguimiento en WhatsApp y NØVA, preparación inicial y revisión mensual de contactos, citas y asistencias.' },
      { q: '¿Podéis grabar en catalán?', a: 'Antes de grabar acordamos contigo en qué idioma va cada pieza y quién sale en cámara. Confirmamos qué podemos preparar en catalán y castellano.' },
      { q: '¿Tenéis oficina en Barcelona?', a: 'Nuestra base está en El Vendrell. Viajamos a la clínica de Barcelona o municipios cercanos para el rodaje contratado y coordinamos el resto en remoto.' },
      { q: '¿Qué se paga aparte de la mensualidad?', a: 'La inversión publicitaria, las plantillas de WhatsApp, los desplazamientos y las ampliaciones. Publicación orgánica, agente de voz, Google Ads e integraciones especiales se presupuestan si los necesitas.' },
      { q: '¿Garantizáis pacientes o ventas?', a: 'No. No garantizamos pacientes, facturación, coste por contacto ni resultados médicos. La garantía de medicina estética se refiere a entregar los vídeos acordados y activar la campaña en el plazo indicado.' },
    ],
  },
  {
    slug: 'agencia-marketing-valencia',
    city: 'Valencia',
    seoTitle: 'Agencia de marketing en Valencia: vídeo, Ads e IA',
    seoDescription:
      'Agencia de marketing en Valencia: grabamos en tu negocio, lanzamos tus Meta Ads y la IA está configurada para responder a tus contactos en menos de 60 s.',
    hero: {
      eyebrow: 'Agencia de marketing en Valencia',
      title: 'Marketing en Valencia para negocios',
      titleAccent: 'que quieren crecer sin contratar más.',
      lead: 'Valencia se ha convertido en una ciudad muy buscada para vivir, y eso trae clientes nuevos que todavía no conocen a nadie. Llegamos a tu negocio a grabar, ponemos tus vídeos delante de esa gente con anuncios en Meta y la IA atiende los mensajes mientras tu equipo sigue con su trabajo.',
      bullets: ['Grabación en la ciudad o en l’Horta', 'Anuncios para quien acaba de llegar', 'Cada contacto filtrado en NØVA'],
    },
    localAngle: {
      title: 'Lo que vemos en el mercado de Valencia',
      paragraphs: [
        'Mucha gente se ha mudado a Valencia en los últimos años, tanto desde otras ciudades españolas como desde el extranjero. Son clientes que necesitan dentista, clínica, reforma o vivienda y que no tienen a quién pedir una recomendación: eligen por lo que ven en redes y por quién les responde antes.',
        'Ese movimiento también ha activado la compraventa de viviendas y las reformas. Para una inmobiliaria o una empresa de reformas, la diferencia entre cerrar o no muchas veces está en atender rápido al contacto del anuncio y separar a quien solo mira de quien tiene fecha y presupuesto.',
        'En reformas y vivienda, el vídeo pesa más que en casi cualquier otro sector: enseñar una obra terminada, un piso por dentro o al equipo trabajando convence más que cualquier texto. Por eso, en Valencia, buena parte del contenido que grabamos está pensado para que el cliente vea el resultado antes de llamar.',
      ],
    },
    sales: {
      offerTitleHtml: 'Marketing a medida <span class="text-gold">en Valencia.</span>',
      offerLead: 'Ajustado a una ciudad que no para de recibir gente nueva: contenido que enseña tu negocio a quien todavía no conoce a nadie, anuncios para la ciudad y l’Horta y un filtro que separa a quien tiene fecha y presupuesto.',
      grabacion: 'Viajamos a Valencia una vez al mes y grabamos en tu local, ya sea en la ciudad o en cualquier municipio de l’Horta.',
      ads: 'Anuncios para los barrios y pueblos de donde salen tus clientes, incluida la gente que acaba de mudarse y busca de cero.',
      week2: { title: 'Viajamos a Valencia a grabar', text: 'Cerramos la fecha con antelación, preparamos el viaje y grabamos en tu negocio en una sola jornada, con guion y sin parar tu día.' },
      note: 'Plazos orientativos: dependen de la fecha del viaje a Valencia y de la revisión de los anuncios por parte de Meta.',
      proofTitleHtml: 'Así trabajamos <span class="text-gold">con un cliente de verdad.</span>',
      proofLead: 'Son piezas reales de una clínica dental (caso anterior). En Valencia, el rodaje y los anuncios serían los de tu negocio.',
    },
    sectorsHighlight: ['inmobiliarias', 'reformas', 'clinicas-dentales'],
    faq: [
      { q: '¿Grabáis en pueblos del área metropolitana de Valencia?', a: 'Sí. Tanto si estás en el centro como en un municipio de l’Horta, el rodaje se hace en tu local y los anuncios se ajustan a los barrios y pueblos de donde salen tus clientes.' },
      { q: 'Tengo una inmobiliaria en Valencia. ¿Cómo filtra la IA a los compradores?', a: 'Pregunta lo que preguntaría tu agente: si buscan para vivir o invertir, en qué zona, en qué plazo y si tienen la financiación encaminada. Así, a tu equipo le llegan las visitas que tienen sentido, con esos datos ya recogidos.' },
      { q: '¿Podéis atender también a clientes extranjeros?', a: 'Si una parte de tus contactos llega de fuera, nos lo cuentas al empezar y preparamos la IA y los guiones teniendo en cuenta a ese público. Nada se activa sin que lo hayas revisado tú.' },
      { q: '¿Cuánto tarda en estar todo funcionando?', a: 'Depende de lo que haya que montar en tu caso: cuentas, número de WhatsApp, primera grabación. En la llamada te damos un calendario realista con cada paso.' },
    ],
  },
  {
    slug: 'agencia-marketing-malaga',
    city: 'Málaga',
    seoTitle: 'Agencia de marketing en Málaga y Costa del Sol',
    seoDescription:
      'Agencia de marketing en Málaga y la Costa del Sol: contenido grabado en tu negocio, anuncios en Meta y una IA que atiende a tus contactos a cualquier hora.',
    hero: {
      eyebrow: 'Agencia de marketing en Málaga',
      title: 'Marketing en Málaga para un cliente',
      titleAccent: 'que escribe a cualquier hora, también desde fuera.',
      lead: 'En Málaga y la Costa del Sol tu próximo cliente puede vivir aquí todo el año, pasar media temporada o estar mirando casa desde otro país. Grabamos en tu negocio, lanzamos anuncios en Meta para cada perfil y la IA les responde al momento, aunque te escriban a medianoche.',
      bullets: ['De Málaga capital a toda la costa', 'Atención inmediata a cualquier hora', 'Agente de voz pensado para coger llamadas 24/7'],
    },
    localAngle: {
      title: 'Málaga no se parece a ninguna otra plaza',
      paragraphs: [
        'La provincia combina una ciudad que no deja de crecer con una costa llena de residentes internacionales. Para una clínica, una inmobiliaria o una empresa de reformas, eso significa contactos en varios idiomas y en husos horarios distintos: si nadie contesta hasta el día siguiente, esa persona ya ha hablado con otro.',
        'El mercado inmobiliario de la Costa del Sol atrae a muchos compradores de fuera que escriben antes de viajar. La IA les responde al instante, pregunta plazo, zona y financiación, y deja a tu equipo solo las visitas con intención real.',
        'Además, aquí el calendario manda: hay meses de mucho movimiento y otros más tranquilos. Planificamos contigo qué contar y cuánto invertir en cada época, en lugar de repetir la misma campaña los doce meses.',
      ],
    },
    sales: {
      offerTitleHtml: 'Marketing a medida <span class="text-gold">en Málaga.</span>',
      offerLead: 'Pensado para la Costa del Sol: un rodaje que puede ir de Málaga capital a cualquier punto de la costa, campañas que siguen la temporada y una IA que contesta a quien escribe desde otro país a medianoche.',
      grabacion: 'Viajamos a Málaga o a la costa una vez al mes y grabamos en tu negocio, centrando el contenido en lo que toca contar cada temporada.',
      ads: 'Campañas que se ajustan a los meses fuertes y a los tranquilos, para residentes y para quien te busca desde fuera.',
      week2: { title: 'Viajamos a la Costa del Sol', text: 'Organizamos el viaje desde El Vendrell con margen y grabamos en tu local, en la capital o en la costa, en un único día.' },
      note: 'Plazos orientativos: dependen de la fecha del viaje a Málaga y de la revisión de Meta. En temporada alta conviene reservar el rodaje con más antelación.',
      proofTitleHtml: 'Material real, <span class="text-gold">sin vídeos de stock.</span>',
      proofLead: 'Anuncios y vídeos del doctor de una clínica dental (caso anterior). Así se ve nuestro trabajo cuando sale publicado en Instagram.',
    },
    sectorsHighlight: ['inmobiliarias', 'medicina-estetica', 'reformas'],
    faq: [
      { q: '¿Grabáis también en Marbella, Estepona o el resto de la costa?', a: 'Sí. Rodamos en Málaga capital y en cualquier municipio de la Costa del Sol, desde la Axarquía hasta Manilva.' },
      { q: 'Muchos de mis clientes escriben en inglés. ¿La IA puede atenderlos?', a: 'Lo configuramos según tu clientela. Si te escriben en inglés, preparamos a la IA con tu información aprobada en ese idioma y lo probamos contigo antes de activarlo; si una conversación necesita a una persona, te avisa al instante.' },
      { q: '¿Qué pasa con los compradores que contactan desde otro país?', a: 'Les atendemos igual de rápido: la IA responde aunque en España sea de noche, recoge sus datos y sus fechas de viaje y te los deja ordenados en NØVA para que prepares la visita.' },
      { q: '¿Vale la pena si mi negocio es de temporada?', a: 'Sí, siempre que lo planifiquemos. Concentramos la grabación y la inversión en los meses que importan y la IA sigue atendiendo durante todo el año, para que no pierdas los contactos que llegan fuera de temporada.' },
    ],
  },
  {
    slug: 'agencia-marketing-tarragona',
    city: 'Tarragona',
    seoTitle: 'Agencia de marketing para clínicas en Tarragona | Visión Nova',
    seoDescription:
      'Marketing para clínicas estéticas y dentales en Tarragona, Reus y la costa: vídeos propios, Meta Ads, landing de tratamiento y seguimiento en NØVA.',
    hero: {
      eyebrow: 'Marketing sanitario · Tarragona',
      title: 'Agencia de marketing para clínicas en Tarragona.',
      titleAccent: 'Contenido, anuncios y seguimiento.',
      lead: 'Desde El Vendrell trabajamos con clínicas de medicina estética y dentales de Tarragona, Reus y la costa. Grabamos a tu equipo y conectamos cada campaña con la página del tratamiento y el seguimiento de consultas.',
      bullets: ['Visita mensual de grabación en tu clínica', 'Campañas de Meta Ads por zona', 'WhatsApp, NØVA y revisión de citas'],
    },
    localAngle: {
      title: 'Captación de pacientes en Tarragona, el Camp y la costa',
      paragraphs: [
        'Una clínica de Tarragona ciudad no siempre comparte área de captación con otra de Reus, Salou o Cambrils. En la auditoría revisamos de qué municipios llegan tus pacientes, los horarios de valoración y hasta dónde tiene sentido ampliar cada campaña de acuerdo con el tratamiento.',
        'Si recibes consultas de residentes de segunda vivienda o visitantes, conviene adaptar la campaña y su calendario a las fechas en que tendrán disponibilidad para acudir. Diferenciamos la información del anuncio de las preguntas que debe responder recepción y dejamos las cuestiones médicas al equipo sanitario.',
        'Con base en El Vendrell, organizamos el rodaje mensual en tu clínica del Camp o de la costa con los guiones previamente aprobados. Aprovechamos la sesión para explicar el tratamiento, mostrar al equipo y recoger las tomas necesarias para los anuncios acordados.',
      ],
    },
    sales: {
      offerTitleHtml: 'NØVA Scale <span class="text-gold">en Tarragona.</span>',
      offerLead: 'Un tratamiento prioritario, una jornada de grabación al mes, una campaña y una forma de seguir cada consulta por WhatsApp hasta la cita. Periodo inicial de 90 días.',
      grabacion: 'Una visita mensual de grabación en tu clínica de Tarragona, Reus o la costa, con guiones y edición de las piezas acordadas.',
      ads: 'Campañas por tratamiento, ajustadas a los municipios y al área de captación que tenga sentido para tu clínica.',
      week2: { title: 'Rodaje en tu clínica de Tarragona', text: 'Cerramos la fecha, viajamos desde El Vendrell y grabamos en tu clínica los guiones aprobados.' },
      note: 'Plazos orientativos: dependen de la fecha de rodaje, de los accesos y de la revisión de anuncios por Meta.',
      proofTitleHtml: 'Así se ve <span class="text-gold">nuestro trabajo.</span>',
      proofLead: 'Vídeos y anuncios de una clínica dental (caso anterior). Enseñan nuestro proceso de producción, no son resultados de medicina estética ni un caso local de Tarragona.',
    },
    sectorsHighlight: ['medicina-estetica', 'clinicas-dentales'],
    faq: [
      { q: '¿Grabáis en clínicas de Reus, Salou y Cambrils?', a: 'Sí. Podemos acordar la visita mensual en Tarragona, Reus, Salou, Cambrils, Valls o el Baix Penedès. El resto del servicio lo coordinamos a distancia.' },
      { q: '¿Cómo elegís el área de los anuncios?', a: 'Revisamos el tratamiento, de dónde llegan los pacientes de tu clínica y qué municipios tienen sentido. No es necesario anunciar en toda la provincia.' },
      { q: '¿Qué incluye NØVA Scale?', a: 'Guiones, una jornada mensual de grabación, edición, Meta Ads, página para el tratamiento, seguimiento en WhatsApp y NØVA, preparación inicial y revisión mensual de contactos, citas y asistencias.' },
      { q: '¿Qué presupuesto debemos reservar aparte?', a: 'Inversión publicitaria, plantillas de WhatsApp, desplazamientos y ampliaciones. La publicación orgánica, agente de voz, Google Ads e integraciones especiales se presupuestan aparte si los necesitas.' },
      { q: '¿Garantizáis pacientes o ventas?', a: 'No. No garantizamos pacientes, facturación, coste por contacto ni resultados médicos. La garantía de medicina estética cubre la entrega de los vídeos acordados y la activación de la campaña en el plazo indicado.' },
    ],
  },
  {
    slug: 'agencia-marketing-el-vendrell',
    city: 'El Vendrell',
    seoTitle: 'Agencia de marketing en El Vendrell | Visión Nova',
    seoDescription:
      'Agencia de marketing para negocios de El Vendrell y el Baix Penedès: vídeo grabado en tu local, redes, anuncios en Meta y una IA que filtra cada contacto.',
    hero: {
      eyebrow: 'Agencia de marketing en El Vendrell',
      title: 'Marketing en El Vendrell y el Baix Penedès',
      titleAccent: 'para negocios que viven de la gente de aquí.',
      lead: 'El Vendrell queda entre Barcelona y Tarragona, con la costa a un paso y una clientela que mezcla vecinos, residentes de segunda vivienda y visitantes. Grabamos contenido real en tu negocio, lo movemos con anuncios en tu zona y dejamos a una IA preguntando antes de que el contacto llegue a ti.',
      bullets: ['Contenido grabado en tu negocio del Baix Penedès', 'Anuncios cerca de ti: Calafell, Coma-ruga, Sant Vicenç', 'IA que filtra los contactos antes de tu llamada'],
    },
    localAngle: {
      title: 'El Vendrell, a medio camino de todo',
      paragraphs: [
        'Estar entre Barcelona y Tarragona, con la AP-7 y la estación de Sant Vicenç de Calders cerca, hace que tu clientela pueda venir de varios municipios. Eso es una oportunidad, pero también significa que a un cliente le basta una tarde de Instagram para comparar tu negocio con otro de la comarca.',
        'Muchos negocios de la zona dependen de gente que reside aquí todo el año y de quienes llegan en verano o fines de semana a las poblaciones de la costa. Nos adaptamos a ese ritmo: el anuncio y la atención no pueden ser los mismos en febrero que en agosto.',
        'En una comarca donde casi todos se conocen, lo que distingue a un negocio es enseñar a su equipo de verdad y contestar rápido a quien escribe. Eso es lo que montamos contigo.',
      ],
    },
    sales: {
      offerTitleHtml: 'Marketing a medida <span class="text-gold">en El Vendrell.</span>',
      offerLead: 'Para negocios del Baix Penedès y la costa: rodaje en tu local, anuncios para la comarca y una IA que atiende cada mensaje y separa a quien va en serio del que solo curiosea.',
      grabacion: 'Una jornada al mes en tu negocio de El Vendrell o de cualquier pueblo del Baix Penedès, con guiones y plan de rodaje acordados antes.',
      ads: 'Anuncios para El Vendrell, Calafell, Cunit, Coma-ruga y los municipios de los que de verdad salen tus clientes, no para toda la provincia.',
      week2: { title: 'Viajamos al Baix Penedès a grabar', text: 'Fijamos contigo la fecha con antelación, viajamos desde El Vendrell y grabamos en tu local con los guiones ya aprobados.' },
      note: 'Plazos orientativos: dependen de la fecha de rodaje en El Vendrell y de la revisión de los anuncios por parte de Meta.',
      proofTitleHtml: 'Así se ve el trabajo, <span class="text-gold">no un catálogo.</span>',
      proofLead: 'Anuncios y vídeos de una clínica dental (caso anterior). Es el tipo de material que grabaríamos en tu negocio de El Vendrell.',
    },
    sectorsHighlight: ['inmobiliarias', 'reformas', 'clinicas-dentales'],
    faq: [
      { q: '¿Trabajáis con negocios de El Vendrell y de pueblos cercanos?', a: 'Sí. Grabamos en El Vendrell, Calafell, Cunit, Coma-ruga, Albinyana y cualquier municipio del Baix Penedès o de la costa, además de Tarragona y Barcelona.' },
      { q: '¿Qué tipo de negocios encajan mejor?', a: 'Clínicas dentales y estéticas, inmobiliarias y empresas de reformas que ya facturan, tienen equipo y quieren crecer sin contratar más personal. Si tu caso es otro, en la llamada te decimos con claridad si podemos ayudarte.' },
      { q: '¿Cómo funciona si mi negocio vive del verano y los fines de semana?', a: 'Lo planificamos con calendario: reforzamos contenido y anuncios en los meses fuertes y dejamos la atención con IA y el CRM funcionando el resto del año para que no se pierda ningún contacto.' },
      { q: '¿Tengo que desplazarme a vuestras oficinas?', a: 'No. Vamos nosotros a grabar a tu negocio y el resto del trabajo se coordina a distancia: llamadas, aprobación de guiones, informes y NØVA.' },
    ],
  },
];
