// Landings «Marketing para clínicas dentales en <ciudad>». Una intención de búsqueda = una página.
// Regla: contenido local propio y SIN cifras de población, competencia ni resultados (no hay fuente en el repo).
// Solo geografía y rasgos del lugar que no cambian; cualquier dato numérico debe llevar fuente y fecha.
export interface DentalCity {
  slug: string;
  city: string;
  /** Comarca o zona, para el texto local. */
  zone: string;
  /** Localidades cercanas desde las que también llegan pacientes. */
  near: string[];
  angleTitle: string;
  paragraphs: [string, string];
  faq: { q: string; a: string }[];
}

export const DENTAL_CITIES: DentalCity[] = [
  {
    slug: 'barcelona', city: 'Barcelona', zone: 'el Barcelonès',
    near: ['L’Hospitalet', 'Badalona', 'Sant Cugat', 'Cornellà'],
    angleTitle: 'En Barcelona no gana la clínica que más anuncia, sino la que mejor se explica.',
    paragraphs: [
      'Barcelona es el mercado donde más clínicas compiten por la misma búsqueda y los mismos anuncios. Con tanto parecido, el paciente decide por quién le transmite confianza: el doctor que habla a cámara, la clínica que enseña cómo trabaja y una respuesta rápida cuando escribe.',
      'Por eso grabamos a tu equipo en tu clínica y lo convertimos en anuncios para tratamientos concretos (implantes, ortodoncia invisible, estética dental), segmentados por barrios y municipios del área metropolitana. Sin prometer resultados clínicos ni resultados de captación.',
    ],
    faq: [
      { q: '¿Trabajáis con clínicas de Barcelona ciudad y del área metropolitana?', a: 'Sí. Podemos segmentar los anuncios por barrios y por municipios cercanos como L’Hospitalet, Badalona o Sant Cugat, según de dónde quieras recibir pacientes.' },
      { q: 'En Barcelona hay mucha competencia, ¿para qué sirve un vídeo más?', a: 'No hacemos «un vídeo más»: grabamos para un tratamiento concreto y con el doctor explicando lo que un paciente se pregunta antes de pedir cita. Eso es lo que diferencia el anuncio de los demás.' },
    ],
  },
  {
    slug: 'sitges', city: 'Sitges', zone: 'el Garraf',
    near: ['Vilanova i la Geltrú', 'Cubelles', 'Sant Pere de Ribes', 'Castelldefels'],
    angleTitle: 'Sitges mezcla vecinos de siempre, segundas residencias y pacientes que vienen de fuera.',
    paragraphs: [
      'En Sitges conviven residentes todo el año, personas con segunda vivienda y una población internacional. Esa mezcla pide contenido claro y, cuando tiene sentido, en más de un idioma, y una forma ordenada de atender a quien escribe desde otro país o en otro horario.',
      'Grabamos en tu clínica, preparamos los anuncios para el Garraf y la costa cercana y dejamos configurado el seguimiento de cada contacto, para que quien pregunta por un tratamiento no se quede sin respuesta.',
    ],
    faq: [
      { q: '¿Se pueden hacer anuncios para pacientes extranjeros residentes en Sitges?', a: 'Sí. Se pueden preparar versiones en otros idiomas y segmentar por zona. Lo acordamos antes de grabar, según el perfil de paciente que tengas.' },
      { q: '¿Grabáis fuera de Barcelona, en Sitges?', a: 'Sí, vamos a tu clínica. Estamos en El Vendrell, a poca distancia de Sitges, así que el desplazamiento no es un problema.' },
    ],
  },
  {
    slug: 'vilanova-i-la-geltru', city: 'Vilanova i la Geltrú', zone: 'el Garraf',
    near: ['Sitges', 'Cubelles', 'Canyelles', 'Vilafranca del Penedès'],
    angleTitle: 'Vilanova es la capital del Garraf: una clínica de referencia se hace visible con constancia.',
    paragraphs: [
      'Vilanova i la Geltrú es la ciudad de referencia del Garraf y recibe pacientes de municipios vecinos. Una clínica que publica de forma regular, enseña a su equipo y responde rápido genera más confianza que una que solo aparece cuando hace una promoción.',
      'Trabajamos con una jornada de rodaje en tu clínica, vídeos pensados para un tratamiento concreto y campañas en Meta dirigidas a Vilanova y su entorno. Cada mes, un informe claro de lo hecho y lo invertido.',
    ],
    faq: [
      { q: '¿Cuánto tarda en estar en marcha el primer mes en Vilanova?', a: 'Nuestro objetivo es tener, en el primer mes desde que fijamos la fecha de rodaje y tenemos acceso a tu cuenta de anuncios, los vídeos hechos y la campaña activa.' },
      { q: '¿Podéis llevar también las redes de la clínica?', a: 'Sí, como parte de la gestión mensual. Al empezar nos centramos en vídeo, campaña y seguimiento de contactos.' },
    ],
  },
  {
    slug: 'tarragona', city: 'Tarragona', zone: 'el Tarragonès y el Camp de Tarragona',
    near: ['Reus', 'Salou', 'Constantí', 'Valls'],
    angleTitle: 'Tarragona recibe pacientes de todo el Camp: la clínica tiene que verse bien antes de la primera llamada.',
    paragraphs: [
      'Como capital de la provincia, Tarragona atrae a pacientes de varias comarcas. Antes de pedir cita, mucha gente mira Instagram, Google y las reseñas de la clínica. Si lo que encuentra es un perfil abandonado o poco claro, la cita se la lleva otra.',
      'Por eso empezamos por una auditoría gratuita de cómo se ve tu clínica hoy y, si encaja, grabamos en tu consulta, lanzamos anuncios para Tarragona y su entorno y ordenamos el seguimiento de cada contacto.',
    ],
    faq: [
      { q: '¿Qué miráis en la auditoría gratuita de una clínica de Tarragona?', a: 'Cómo os encuentra un paciente (Google, Instagram y anuncios), qué contenido y reseñas tenéis y por dónde se os pueden escapar contactos. Os lo enseñamos en un informe o vídeo corto.' },
      { q: '¿Os desplazáis a Tarragona para grabar?', a: 'Sí. Es una zona cercana a nuestra base en El Vendrell.' },
    ],
  },
  {
    slug: 'reus', city: 'Reus', zone: 'el Baix Camp',
    near: ['Tarragona', 'Cambrils', 'Salou', 'Vila-seca'],
    angleTitle: 'Reus es el segundo núcleo de la provincia: mucha demanda y muchas clínicas parecidas.',
    paragraphs: [
      'Reus es el segundo núcleo urbano de la provincia de Tarragona y el centro del Baix Camp. Es un mercado con demanda propia y con clínicas muy parecidas entre sí: cambia quién se explica mejor y quién responde primero.',
      'Grabamos al doctor y al equipo en tu clínica, trabajamos un tratamiento concreto cada vez y lanzamos campañas segmentadas para Reus y los pueblos de alrededor.',
    ],
    faq: [
      { q: '¿Puedo centrar el primer mes en un solo tratamiento?', a: 'Sí, y es lo que recomendamos: implantes u ortodoncia invisible, por ejemplo. Así medimos qué funciona antes de ampliar.' },
      { q: '¿Quién paga los anuncios?', a: 'Siempre la clínica, directamente a Meta y desde su propia cuenta. Nosotros los gestionamos.' },
    ],
  },
  {
    slug: 'cambrils', city: 'Cambrils', zone: 'el Baix Camp',
    near: ['Reus', 'Salou', 'Vandellòs', 'Mont-roig del Camp'],
    angleTitle: 'En Cambrils hay población fija y temporada: el contenido y los anuncios deben moverse con ella.',
    paragraphs: [
      'Cambrils tiene vecinos todo el año y un aumento claro de población en verano. Una clínica puede aprovecharlo con campañas que se adapten a cada época y con una atención que no dependa de que recepción esté mirando el móvil.',
      'Grabamos contenido estable (tu equipo, tu forma de trabajar) que sirve todo el año, y lanzamos campañas ajustadas a la temporada. Siempre sin promesas médicas ni de resultados.',
    ],
    faq: [
      { q: '¿Se pueden pausar o ajustar los anuncios según la temporada?', a: 'Sí. Se ajusta la inversión y los mensajes según la época y lo que veamos en los informes mensuales.' },
      { q: '¿Atendéis también a clínicas de Salou o Vila-seca?', a: 'Sí, trabajamos con clínicas de toda la zona del Camp de Tarragona.' },
    ],
  },
  {
    slug: 'vilafranca-del-penedes', city: 'Vilafranca del Penedès', zone: 'el Alt Penedès',
    near: ['El Vendrell', 'Sant Sadurní d’Anoia', 'Igualada', 'Vilanova i la Geltrú'],
    angleTitle: 'Vilafranca es la capital del Alt Penedès: el boca a boca pesa y la confianza se construye a la vista.',
    paragraphs: [
      'En una ciudad media como Vilafranca, la recomendación de vecinos y familiares sigue pesando mucho. El contenido de la clínica sirve justo para eso: que quien te han recomendado te vea, te entienda y te escriba con confianza.',
      'Grabamos en tu clínica, preparamos vídeos para un tratamiento concreto y lanzamos campañas en el Alt Penedès y comarcas vecinas, con un seguimiento ordenado de cada contacto.',
    ],
    faq: [
      { q: '¿Funciona la publicidad en una ciudad pequeña?', a: 'Depende de la oferta, de la zona y de la inversión. No lo prometemos: lo medimos cada mes en contactos, coste por contacto y citas, y ajustamos.' },
      { q: '¿Estáis cerca para grabar?', a: 'Sí, Vilafranca queda muy cerca de El Vendrell, donde tenemos nuestra base.' },
    ],
  },
  {
    slug: 'el-vendrell', city: 'El Vendrell', zone: 'el Baix Penedès',
    near: ['Calafell', 'Cunit', 'Vilafranca del Penedès', 'Tarragona'],
    angleTitle: 'Estamos en El Vendrell: grabamos en tu clínica sin desplazamientos largos.',
    paragraphs: [
      'El Vendrell es nuestra base. Eso significa rodajes sin viaje, más flexibilidad de fecha y una forma de trabajar cercana con clínicas del Baix Penedès, la costa de Calafell y Cunit y los municipios de alrededor.',
      'Empezamos por una auditoría gratuita de tu clínica y, si encaja, empezamos directamente: vídeos, campaña y seguimiento de contactos. Sin letra pequeña ni promesas que no podamos cumplir.',
    ],
    faq: [
      { q: '¿Ya habéis trabajado con clínicas de la zona?', a: 'Hemos trabajado con una clínica dental como caso anterior. No inventamos casos: si quieres ver ese material y sus datos, te lo enseñamos en la auditoría.' },
      { q: '¿Se puede quedar en persona?', a: 'Sí, estamos en El Vendrell y podemos reunirnos en tu clínica o por videollamada.' },
    ],
  },
  {
    slug: 'sabadell', city: 'Sabadell', zone: 'el Vallès Occidental',
    near: ['Terrassa', 'Barberà del Vallès', 'Cerdanyola del Vallès', 'Sant Quirze del Vallès'],
    angleTitle: 'Sabadell es una ciudad grande con identidad propia: la clínica local gana por cercanía.',
    paragraphs: [
      'Sabadell es una de las grandes ciudades del Vallès Occidental y muchos de sus vecinos prefieren una clínica de confianza cercana antes que desplazarse a Barcelona. Esa cercanía es una ventaja si se comunica bien.',
      'Grabamos al doctor y al equipo en tu clínica, lanzamos anuncios para Sabadell y su entorno y ordenamos la respuesta a cada contacto.',
    ],
    faq: [
      { q: '¿Podéis segmentar por barrios de Sabadell?', a: 'Sí, se puede segmentar por zonas y municipios cercanos. Lo definimos contigo según de dónde quieras captar pacientes.' },
      { q: '¿Cuánto tiempo necesita la clínica para el rodaje?', a: 'Una jornada. Llevamos guiones preparados y dirigimos cada toma para ocupar lo mínimo posible de tu agenda.' },
    ],
  },
  {
    slug: 'terrassa', city: 'Terrassa', zone: 'el Vallès Occidental',
    near: ['Sabadell', 'Rubí', 'Viladecavalls', 'Matadepera'],
    angleTitle: 'En Terrassa la clínica que se hace ver y responde rápido se queda con la cita.',
    paragraphs: [
      'Terrassa es otra de las grandes ciudades del Vallès Occidental. Con varias clínicas ofreciendo los mismos tratamientos, el paciente se queda con la que le inspira confianza y le contesta antes.',
      'Grabamos contenido en tu clínica, lo convertimos en anuncios para un tratamiento concreto y dejamos configurado el seguimiento de los contactos que llegan.',
    ],
    faq: [
      { q: '¿Qué tratamientos se anuncian mejor?', a: 'Depende de tu clínica. Solemos empezar por implantes u ortodoncia invisible, y lo confirmamos con los datos del primer mes.' },
      { q: '¿Hay permanencia?', a: 'Lo hablamos en la auditoría gratuita, antes de empezar, con las condiciones por escrito.' },
    ],
  },
  {
    slug: 'badalona', city: 'Badalona', zone: 'el Barcelonès',
    near: ['Barcelona', 'Sant Adrià de Besòs', 'Santa Coloma de Gramenet', 'Tiana'],
    angleTitle: 'Badalona tiene su propio público: no hace falta ir a Barcelona para elegir clínica.',
    paragraphs: [
      'Badalona es la gran ciudad del norte del área metropolitana y tiene vida y demanda propias. Muchos pacientes buscan una clínica cerca de casa, y los que la encuentran visible y bien explicada la prefieren.',
      'Grabamos en tu clínica, preparamos anuncios para Badalona y los municipios vecinos y revisamos cada mes lo hecho, lo invertido y lo que ha salido.',
    ],
    faq: [
      { q: '¿Competimos con las clínicas de Barcelona?', a: 'No hace falta. Segmentamos la campaña a tu zona de influencia para llegar a pacientes que quieren una clínica cercana.' },
      { q: '¿Puedo ver ejemplos de vídeos?', a: 'Sí, en esta web enseñamos material de un caso anterior. Sin cifras que no podamos demostrar.' },
    ],
  },
  {
    slug: 'girona', city: 'Girona', zone: 'el Gironès',
    near: ['Salt', 'Sarrià de Ter', 'Banyoles', 'Figueres'],
    angleTitle: 'Girona recibe pacientes de toda la provincia: la clínica tiene que ser fácil de elegir.',
    paragraphs: [
      'Girona es la capital de la provincia y concentra a pacientes de varias comarcas. Cuando alguien viene de lejos para un tratamiento importante, necesita confiar en la clínica antes de desplazarse: ver al doctor, entender el proceso y recibir respuesta rápida.',
      'Grabamos en tu clínica, trabajamos un tratamiento concreto y lanzamos anuncios para Girona y su entorno. Nuestra empresa está registrada en la provincia de Girona.',
    ],
    faq: [
      { q: '¿Os desplazáis a Girona para el rodaje?', a: 'Sí. Lo organizamos con antelación y lo reflejamos en la propuesta.' },
      { q: '¿Se puede captar fuera de la ciudad?', a: 'Sí, podemos segmentar por comarcas y municipios de la provincia.' },
    ],
  },
  {
    slug: 'lleida', city: 'Lleida', zone: 'el Segrià y Ponent',
    near: ['Alpicat', 'Balaguer', 'Mollerussa', 'Torrefarrera'],
    angleTitle: 'Lleida atiende a una zona muy amplia: la clínica de referencia tiene que verse.',
    paragraphs: [
      'Lleida es el centro de Ponent y recibe pacientes de un territorio extenso. Para quien viene de otros pueblos, ver la clínica, al equipo y cómo trabajan antes de pedir cita reduce la duda.',
      'Grabamos en tu clínica, preparamos anuncios para Lleida y su zona de influencia y ordenamos el seguimiento de cada contacto.',
    ],
    faq: [
      { q: '¿Cubrís clínicas de Lleida?', a: 'Sí. Trabajamos en toda Cataluña y el desplazamiento se organiza con antelación.' },
      { q: '¿Cómo empezamos?', a: 'Con una auditoría gratuita de tu clínica. Si encaja, empezamos directamente.' },
    ],
  },
];

export const DENTAL_FAQ_COMMON = [
  { q: '¿Garantizáis pacientes?', a: 'No prometemos pacientes ni un coste por contacto, porque dependen de tu oferta, tu zona y tu inversión. Lo que sí aseguramos es que, en el primer mes desde que tenemos fecha de rodaje y acceso a tu cuenta de anuncios, tienes los vídeos hechos y la campaña activa; si no cumplimos, el siguiente mes no pagas la gestión.' },
  { q: '¿Quién paga los anuncios?', a: 'La clínica, directamente a Meta y desde su propia cuenta publicitaria. Nosotros los gestionamos y te contamos cada mes en qué se ha ido cada euro.' },
  { q: '¿Cumplís la normativa de publicidad sanitaria?', a: 'Evitamos promesas de resultado clínico, antes y después engañosos y cualquier mensaje que la normativa o las políticas de Meta no permitan. La publicidad sanitaria tiene reglas propias y conviene revisarla con tu asesoría.' },
  { q: '¿Qué incluye la auditoría gratuita?', a: 'Un informe o vídeo corto con cómo os encuentra un paciente (Google, Instagram y anuncios), qué contenido y reseñas tenéis y por dónde se os pueden escapar contactos. Sin compromiso.' },
];
