export const SITE = {
  name: 'Visión Nova',
  url: 'https://www.visionnovaia.com',
  tagline: 'Tu negocio en piloto automático',
  email: 'stiveng.visionnova@gmail.com',
  phoneDisplay: '+34 610 85 97 03',
  phoneE164: '+34610859703',
  whatsapp: 'https://wa.me/34610859703',
  address: { city: 'El Vendrell', postalCode: '43700', country: 'ES' },
  founder: 'Stiven González',
  calendly: 'https://calendly.com/stivengonzalezads/planifica-el-futuro-digital-de-tu-negocio-con-visionnov',
  novaEndpoint: 'https://app.visionnovaia.com/api/conectar/G5dyyHJdDKYyH4GPl9fGCJtC',
  formsubmitEndpoint: 'https://formsubmit.co/ajax/stiveng.visionnova@gmail.com',
  appUrl: 'https://app.visionnovaia.com',
  metaPartner: false, // poner a true cuando Meta apruebe la verificación
} as const;

/** URL real: conserva página, query y sector al abrir el CTA en otra pestaña. */
export function auditHref(pathname: string): string {
  // Astro prerenderiza la raíz como /index.html con build.format=file.
  const normalized = pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/';
  const path = normalized === '/index' ? '/' : normalized;
  const formPaths = [
    '/', '/contacto', '/nosotros', '/sectores/medicina-estetica', '/sectores/injerto-capilar',
    '/sectores/clinicas-dentales', '/sectores/inmobiliarias', '/sectores/reformas',
    '/agencia-marketing-barcelona', '/agencia-marketing-tarragona', '/agencia-marketing-el-vendrell',
    '/agencia-marketing-madrid', '/agencia-marketing-malaga', '/agencia-marketing-valencia',
    '/creacion-de-contenido', '/gestion-redes-sociales', '/publicidad-meta-ads', '/sistema-ia',
    '/whatsapp-business-api', '/diseno-web', '/marketing-clinicas-dentales',
  ];
  return formPaths.includes(path) || path.startsWith('/marketing-clinicas-dentales/')
    ? '#formulario' : '/contacto#formulario';
}

/** Enlace a la app de NØVA con el origen para medir altas: ?sector=…&utm_source=visionnovaia&utm_medium=…&utm_campaign=… */
export function appLink(campaign: string, opts: { path?: string; sector?: string; medium?: string } = {}): string {
  const u = new URL(opts.path ?? '/', SITE.appUrl);
  if (opts.sector) u.searchParams.set('sector', opts.sector);
  u.searchParams.set('utm_source', 'visionnovaia');
  u.searchParams.set('utm_medium', opts.medium ?? 'web');
  u.searchParams.set('utm_campaign', campaign);
  return u.toString();
}
