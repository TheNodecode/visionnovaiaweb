// La oferta de NovaScale: qué incluye, el primer mes, las objeciones y qué pasa al reservar.
// Cada bloque tiene su versión base aquí; las páginas de sector, servicio y ciudad pasan
// variaciones con tailorOffer()/tailorList() sin copiar la lista entera.
// Reglas: sin precios de NovaScale, sin cifras de clientes y la IA siempre «está configurada para…».
import type { IconName } from '../components/ui/icon-names';

/** Nota de resultados: no se garantizan clientes, citas ni resultados publicitarios. */
export const RESULTS_NOTE = 'No garantizamos clientes, citas ni resultados de los anuncios: dependen de tu negocio, tu oferta y tu inversión. Lo que montamos y medimos contigo cada mes es la cadena completa: grabación, anuncios, respuesta rápida y CRM.';
/** Explicación del rodaje mensual; se conserva el identificador para los componentes existentes. */
export const SCARCITY_TEXT = 'Vamos a tu clínica una vez al mes. Normalmente grabamos las piezas acordadas en una sesión de dos o tres horas, según lo que toque preparar.';
export const PRICE_NOTE = 'Precio: propuesta a medida tras tu auditoría gratuita.';

export type OfferId = 'grabacion' | 'redes' | 'ads' | 'whatsapp' | 'voz' | 'crm' | 'web' | 'informe' | 'aviso';

export interface OfferItem {
  id: OfferId;
  icon: IconName;
  /** Lo que es. */
  title: string;
  /** Lo que te llevas (resultado concreto, no el nombre de la función). */
  outcome: string;
  /** Detalle corto en etiquetas (opcional). */
  tags?: string[];
}

export const OFFER_ITEMS: OfferItem[] = [
  {
    id: 'grabacion', icon: 'camera',
    title: 'Una visita de grabación al mes en tu negocio',
    outcome: 'Te llevas los vídeos del mes hechos: guiones escritos para tu sector, filmmaker en tu local y edición en vertical lista para publicar.',
    tags: ['Guiones', 'Filmmaker', 'Edición'],
  },
  {
    id: 'redes', icon: 'users',
    title: 'Gestión de redes sociales (según propuesta)',
    outcome: 'Publicamos con un calendario que acordamos contigo, con tu cara y tu local. Quien te busca antes de llamar encuentra un negocio vivo, no una cuenta abandonada.',
  },
  {
    id: 'ads', icon: 'megaphone',
    title: 'Campañas de Meta Ads con tus vídeos',
    outcome: 'Tus propios vídeos convertidos en anuncios para la gente de tu zona que encaja con tu cliente. La inversión va directa a Meta, en tu cuenta y con tu tarjeta.',
  },
  {
    id: 'whatsapp', icon: 'chat',
    title: 'WhatsApp con IA para organizar y responder consultas',
    outcome: 'Puede atender consultas también fuera del horario, con la configuración aprobada. La IA está configurada para preguntar lo que preguntarías tú y separar a quien va en serio de quien solo mira.',
  },
  {
    id: 'voz', icon: 'phone',
    title: 'Agente de voz 24/7 (según propuesta)',
    outcome: 'Las llamadas que hoy se pierden a la hora de comer, de noche o con el equipo ocupado las coge el agente de voz: está configurado para atenderlas, filtrarlas y dejarlas apuntadas en el CRM.',
  },
  {
    id: 'crm', icon: 'crm',
    title: 'NØVA con cada contacto en su ficha',
    outcome: 'Cada contacto en una sola pantalla: de qué anuncio viene, qué ha preguntado y en qué punto está. Se acabaron las libretas y los chats perdidos.',
  },
  {
    id: 'web', icon: 'globe',
    title: 'Página o web optimizada (según propuesta)',
    outcome: 'Una web rápida, pensada para que la visita que llega del anuncio acabe escribiéndote. El alcance se define por escrito antes de contratar.',
  },
  {
    id: 'informe', icon: 'chart',
    title: 'Informe mensual claro',
    outcome: 'Qué hemos hecho, cuánto se ha invertido en anuncios y qué ha salido de ahí. Una página, sin jerga y sin gráficos de relleno.',
  },
  {
    id: 'aviso', icon: 'bolt',
    title: 'Aviso al instante cuando un cliente necesita a una persona',
    outcome: 'Está configurada para no improvisar: cuando una conversación necesita a una persona, te avisa al momento y tomas tú el control.',
  },
];

export interface TailorOptions<Id extends string, T> {
  /** Solo estos, en este orden. */
  only?: Id[];
  /** Quitar estos. */
  omit?: Id[];
  /** Cambiar campos de algunos (p. ej. el resultado adaptado a un sector). */
  patch?: Partial<Record<Id, Partial<Omit<T, 'id'>>>>;
}

/** Variante de la oferta para una página concreta, sin tocar la base. */
export function tailorOffer(base: OfferItem[], opts: TailorOptions<OfferId, OfferItem> = {}): OfferItem[] {
  const byId = new Map(base.map((it) => [it.id, it]));
  const picked = opts.only ? opts.only.map((id) => byId.get(id)).filter((x): x is OfferItem => !!x) : base;
  return picked
    .filter((it) => !opts.omit?.includes(it.id))
    .map((it) => (opts.patch?.[it.id] ? { ...it, ...opts.patch[it.id], id: it.id } : { ...it }));
}

/** Alcance de NØVA Scale para las páginas de clínica. No incluye publicación orgánica, voz ni Google Ads. */
export const SCALE_INCLUDED = [
  'Preparación inicial incluida en la mensualidad',
  'Acceso a NØVA y seguimiento de consultas por WhatsApp',
  'Inversión publicitaria, plantillas de WhatsApp, desplazamientos y ampliaciones aparte',
];
export const SCALE_STEPS: { icon: IconName; title: string; text: string }[] = [
  { icon: 'camera', title: 'Rodamos', text: 'Una visita al mes con guiones preparados y edición de las piezas acordadas para un tratamiento prioritario.' },
  { icon: 'megaphone', title: 'Anunciamos', text: 'Tus vídeos en Instagram y Facebook, con una página para el tratamiento que promocionamos.' },
  { icon: 'chat', title: 'Seguimos', text: 'Las consultas de la campaña quedan registradas y se gestionan por WhatsApp y NØVA.' },
  { icon: 'calendar', title: 'Citamos', text: 'Tu recepción atiende los avisos y registra citas y asistencias. Las dudas médicas las resuelve tu equipo.' },
  { icon: 'chart', title: 'Medimos', text: 'Revisión mensual de contactos, citas y asistencias; sin promesas de pacientes, ventas ni coste por contacto.' },
];

export interface Week { title: string; text: string; deliverable: string }

export const FIRST_MONTH: Week[] = [
  {
    title: 'Arranque: auditoría y guiones',
    text: 'En la reunión de arranque revisamos tus redes, tus anuncios si ya los tienes y cómo se atiende hoy a quien escribe o llama. Con eso escribimos los guiones de la primera grabación.',
    deliverable: 'Guiones aprobados por ti',
  },
  {
    title: 'Grabación en tu negocio',
    text: 'Vamos a tu local con el equipo. Tú y tu equipo dais la cara; nosotros llevamos el guion y dirigimos cada toma.',
    deliverable: 'Los vídeos del mes, editados',
  },
  {
    title: 'Lanzamos anuncios, activamos la IA y el CRM',
    text: 'Las campañas salen con tus vídeos. Activamos el WhatsApp con IA y NØVA según el alcance acordado. El agente de voz se añade si lo has contratado.',
    deliverable: 'Desde aquí empieza a medirse el sistema',
  },
  {
    title: 'Seguimiento y primer informe',
    text: 'Tu equipo empieza a hablar con contactos que ya han pasado el filtro. Cerramos la semana con el primer informe: qué funciona y qué ajustamos.',
    deliverable: 'Tu primer informe mensual',
  },
];

/** Cronograma específico del programa, separado de la oferta histórica de otros servicios. */
export const SCALE_WEEKS: Week[] = [
  { title: 'Auditoría y guiones', text: 'Elegimos un tratamiento prioritario, revisamos cómo recibes las consultas y preparamos el rodaje.', deliverable: 'Guiones aprobados por ti' },
  { title: 'Grabación en tu clínica', text: 'Vamos con el equipo y los guiones; dirigimos las tomas previstas.', deliverable: 'Vídeos acordados, editados' },
  { title: 'Meta Ads, página y NØVA', text: 'Preparamos la página para el tratamiento, configuramos la campaña y organizamos el seguimiento por WhatsApp y NØVA.', deliverable: 'Campaña y seguimiento preparados' },
  { title: 'Revisión de consultas y citas', text: 'Revisamos contigo los contactos, las citas y las asistencias registradas y decidimos qué ajustar.', deliverable: 'Revisión mensual' },
];

/** Sustituye por posición solo los campos que cambian (p. ej. la semana 2 de una ciudad con desplazamiento). */
export function tailorList<T extends object>(base: T[], patch: (Partial<T> | undefined)[] = []): T[] {
  return base.map((it, i) => (patch[i] ? { ...it, ...patch[i] } : { ...it }));
}

export interface Objection { q: string; short: string; a: string }

export const OBJECTIONS: Objection[] = [
  {
    q: 'Ya hago publicidad.',
    short: 'Perfecto: el problema ya no es traer contactos, es no perderlos.',
    a: 'Lo que casi nadie mide es cuántos se pierden después: el que escribe a las diez de la noche, el que llama con el equipo ocupado, el que pregunta y nadie le vuelve a escribir. Nosotros grabamos el contenido de los anuncios y montamos el filtro que atiende a cada contacto al momento.',
  },
  {
    q: 'Ya tengo agencia.',
    short: 'La mayoría entrega anuncios y un informe. Lo que pasa con el contacto ya no es cosa suya.',
    a: 'Nosotros llevamos la cadena entera: grabación, anuncios, una IA que responde por WhatsApp con la información que tu clínica apruebe, y un CRM que permite seguir las consultas. Lo medimos en contactos, citas y asistencias registradas, no solo en clics.',
  },
  {
    q: 'No tengo tiempo para grabar.',
    short: 'Te pedimos una visita al mes, normalmente de dos o tres horas, y solo te necesitamos en tus tomas.',
    a: 'Llegamos con los guiones escritos y dirigimos cada toma. Tú solo haces lo que ya haces cada día: explicar tu trabajo. El resto del mes no tienes que pensar en contenido.',
  },
  {
    q: '¿Mis clientes notarán que es una IA?',
    short: 'Notarán que les contestan al momento, a cualquier hora y con datos de tu negocio.',
    a: 'La configuramos con tu tono y tus respuestas reales, y definimos cuándo debe derivar las consultas a tu equipo. Antes de activar la atención, revisamos las respuestas y las situaciones que requieren criterio humano.',
  },
  {
    q: '¿Y si no funciona?',
    short: 'Nadie puede prometer resultados de anuncios; lo que sí hacemos es medirlo contigo.',
    a: `${RESULTS_NOTE} Cada mes recibes un informe claro de qué se ha hecho, cuánto se ha invertido y qué ha salido de ahí.`,
  },
  {
    q: '¿Por qué no me dais precio en la web?',
    short: 'Porque no vendemos un paquete de estantería.',
    a: 'La inversión depende del tratamiento, las piezas de vídeo, la ubicación y el alcance de la campaña. Tras la auditoría gratuita recibes por escrito la mensualidad, las piezas acordadas y los costes aparte, para comparar y decidir antes de contratar.',
  },
];

export interface Step { title: string; text: string }

export const AFTER_BOOKING: Step[] = [
  {
    title: 'Auditoría gratuita de tu negocio',
    text: 'Revisamos tus anuncios, tu contenido y cómo recibes las consultas. Te explicamos qué mejoraríamos y si podemos ayudarte.',
  },
  {
    title: 'Propuesta cerrada, sin letra pequeña',
    text: 'Qué incluye, cuánto cuesta y qué se paga aparte. Todo por escrito, para que decidas con calma.',
  },
  {
    title: 'Si te encaja, ponemos fecha',
    text: 'Acordamos el rodaje y los accesos, y empezamos por los guiones.',
  },
];

// Garantía aprobada para NØVA Scale (medicina estética), no para el resto de ofertas.
export const SCALE_GUARANTEE_START = 'desde el rodaje o desde que recibamos acceso a tu cuenta publicitaria, lo que ocurra más tarde';
export const SCALE_GUARANTEE_WAIVER = 'Si no cumplimos, no cobramos la gestión del mes siguiente.';
export const SCALE_GUARANTEE_COPY = `En 30 días naturales ${SCALE_GUARANTEE_START}, entregamos los vídeos acordados y activamos la campaña. ${SCALE_GUARANTEE_WAIVER}`;
