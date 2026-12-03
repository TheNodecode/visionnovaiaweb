export interface FaqItem { q: string; a: string }

export const GUARANTEE_FAQ: FaqItem = {
  q: '¿Garantizáis resultados?',
  a: 'No. No garantizamos clientes, citas ni resultados de los anuncios: dependen de tu negocio, tu oferta y tu inversión. Lo que hacemos es montar y mantener la cadena (grabación, anuncios, respuesta rápida y CRM) y medirla contigo cada mes, con un informe claro de qué se ha hecho, cuánto se ha invertido y qué ha salido de ahí.',
};

// Sin «¿notarán que es una IA?», «¿cuánto cuesta?» ni «¿y si la IA no sabe responder?»: en la home ya las responden las objeciones y la oferta.
export const HOME_FAQ: FaqItem[] = [
  {
    q: '¿Qué hacéis exactamente?',
    a: 'Trabajamos la captación de pacientes de tu clínica de principio a fin: grabamos a tu doctor y a tu equipo, lanzamos anuncios en Meta con esos vídeos y respondemos rápido a cada persona que escribe. Cada mes recibes un informe claro con contactos, coste por contacto y citas.',
  },
  {
    q: 'Ya tengo agencia, ¿para qué os necesito?',
    a: 'Quizá no nos necesites. Pide la auditoría gratuita y compara: te enseñamos cómo os encuentra hoy un paciente, qué anuncios y contenido tenéis y por dónde se os escapan contactos. Si tu agencia ya lo hace bien, te lo decimos.',
  },
  {
    q: 'Ya hago publicidad, ¿qué cambia?',
    a: 'A veces el cuello de botella no es traer contactos, sino lo que pasa después: que se atiendan y se sigan rápido. La auditoría lo revisa en tu clínica, sin juzgar a nadie.',
  },
  {
    q: 'No tengo tiempo para grabar.',
    a: 'Te pedimos una visita al mes, normalmente de dos o tres horas según las piezas. Llevamos los guiones escritos, dirigimos cada toma y no paramos tu agenda más de lo necesario.',
  },
  {
    q: '¿Venís de verdad a grabar a mi negocio? ¿Y si estoy fuera de Madrid o Barcelona?',
    a: 'Sí, vamos en persona. Grabamos en toda España: preparamos los guiones antes, llevamos el equipo y nos adaptamos a tu horario para no parar tu día a día.',
  },
  {
    q: '¿Quién paga la publicidad de Meta?',
    a: 'La inversión en anuncios la pagas tú, directamente a Meta, con tu propia tarjeta y en tu propia cuenta publicitaria. Nosotros la gestionamos y te contamos cada mes en qué se ha ido cada euro.',
  },
  {
    q: '¿El número de WhatsApp sigue siendo mío?',
    a: 'Sí. Trabajamos con la WhatsApp Business API oficial y el número es tuyo de principio a fin. Si algún día dejamos de trabajar juntos, el número y las conversaciones siguen contigo.',
  },
  GUARANTEE_FAQ,
];
