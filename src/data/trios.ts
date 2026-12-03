// Piezas que acompañan al detrás de cámaras en cada portada.
const dental = (id: string, label: string, alt: string) => ({ poster: `/img/cem/cem-${id}.webp`, video: `/video/cem/cem-${id}.mp4`, label, alt });
const photo = (id: string, alt: string) => ({ poster: `/img/estetica/${id}.webp`, label: 'Estética', alt });

export const TRIOS = {
  home: { left: dental('hueso', 'Dental', 'Anuncio en vídeo de una clínica dental, caso anterior'), right: photo('aparato', 'Foto ilustrativa de un tratamiento facial'), caption: 'Rodaje real · pieza dental de un caso anterior · foto de estética ilustrativa' },
  estetica: { left: photo('masaje', 'Foto ilustrativa de un tratamiento facial'), right: photo('aparato', 'Foto ilustrativa de un tratamiento con aparatología'), caption: 'Rodaje real · las fotos de estética son ilustrativas' },
  dental: { left: dental('hueso', 'Anuncio', 'Anuncio en vídeo de una clínica dental, caso anterior'), right: dental('despacho', 'El doctor', 'El doctor de una clínica dental habla a cámara, caso anterior'), caption: 'Rodaje real y anuncios de una clínica dental, caso anterior' },
};
