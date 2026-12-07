/**
 * Datos centrales del sitio.
 *
 * Todo dato de contacto, nombre o dirección debe vivir aquí y solo aquí.
 * Los componentes leen estos valores; no repitas números ni direcciones en ellos.
 */

export type ContactId = 'berenice' | 'ibeth';

export interface TeamMember {
  id: ContactId;
  /** Nombre con título profesional, tal como se publica. */
  name: string;
  /** Nombre corto para botones ("Escribir a Berenice"). */
  firstName: string;
  initials: string;
  description: string;
  /** Número en formato internacional, solo dígitos (para wa.me). */
  whatsapp: string;
  /** Número formateado para mostrarse en pantalla. */
  phoneDisplay: string;
  /**
   * PENDIENTE: retrato real. Cuando exista, importa la imagen desde
   * `src/assets/images/` y asígnala aquí; el componente Team la mostrará
   * en lugar de las iniciales.
   *
   * Ejemplo:
   *   import fotoBerenice from '../assets/images/berenice-ruiz.jpg';
   *   photo: { src: fotoBerenice, alt: 'Lic. Berenice Ruiz' }
   */
  photo?: { src: ImageMetadata; alt: string };
}

export const site = {
  name: 'Ruiz / Olmos – Despacho Jurídico',
  /** Marca tipográfica temporal. Sustituir por el logotipo real cuando exista. */
  brand: {
    primary: 'RUIZ / OLMOS',
    secondary: 'DESPACHO JURÍDICO',
  },
  seo: {
    title: 'Ruiz / Olmos | Despacho Jurídico',
    description:
      'Despacho jurídico en San Juanito de Escobedo, Jalisco. Asesoría y gestión de trámites de pasaporte y visa, consulares, notariales, administrativos y catastrales.',
  },
  lang: 'es-MX',
  ogLocale: 'es_MX',
  /**
   * PENDIENTE: dominio definitivo (p. ej. 'https://www.ejemplo.mx').
   * Al definirlo, configúralo también como `site` en astro.config.mjs para
   * habilitar canonical, URLs absolutas de Open Graph y sitemap.
   */
  url: undefined as string | undefined,
  address: {
    street: 'Vicente Guerrero No. 49',
    locality: 'San Juanito de Escobedo',
    region: 'Jalisco',
    country: 'México',
    countryCode: 'MX',
  },
} as const;

export const team: TeamMember[] = [
  {
    id: 'berenice',
    name: 'Lic. Berenice Ruiz',
    firstName: 'Berenice',
    initials: 'BR',
    description:
      'Atención integral, confidencial y con seguimiento personalizado en cada expediente.',
    whatsapp: '523321842691',
    phoneDisplay: '+52 33 2184 2691',
  },
  {
    id: 'ibeth',
    name: 'Lic. Ibeth Olmos',
    firstName: 'Ibeth',
    initials: 'IO',
    description:
      'Te acompaña con claridad y paciencia en cada paso de tu trámite, hasta que quede resuelto.',
    whatsapp: '523861047941',
    phoneDisplay: '+52 386 104 7941',
  },
];

/**
 * Comportamiento de los botones generales de WhatsApp
 * (header, hero, botón flotante, "Preguntar por otro trámite" y
 * "Hacer una pregunta").
 *
 * - 'section': llevan a la sección del equipo (`sectionHref`), donde cada
 *   abogada tiene su botón. Es la opción elegida: no se abre una ventana
 *   para preguntar con quién hablar.
 * - 'chooser': abren un selector para que la persona elija con qué abogada
 *   hablar, con un mensaje prellenado según el botón.
 * - 'direct': enlazan directamente con `primaryContactId`.
 *
 * Los botones individuales de cada abogada siempre enlazan a su número.
 */
export const whatsappConfig: {
  routing: 'section' | 'chooser' | 'direct';
  sectionHref: string;
  primaryContactId: ContactId;
  defaultMessage: string;
} = {
  routing: 'section',
  sectionHref: '#equipo',
  primaryContactId: 'berenice',
  defaultMessage: 'Hola, quiero información sobre sus servicios.',
};

/**
 * Agenda de citas en línea (Google Calendar, página de reservas del despacho).
 * Tomada del botón "AGENDAR CITA" del sitio de referencia.
 */
export const appointment = {
  url: 'https://calendar.app.google/d7HDcvA5WoB1zGUw5',
  label: 'Agendar cita',
};

export const navigation = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Equipo', href: '#equipo' },
  { label: 'Contacto', href: '#contacto' },
] as const;

/** Mismo orden que las secciones de la página (Preguntas frecuentes va antes de Contacto). */
export const footerNavigation = [
  ...navigation.filter((item) => item.href !== '#contacto'),
  { label: 'Preguntas frecuentes', href: '#preguntas' },
  ...navigation.filter((item) => item.href === '#contacto'),
];

/* ---------- Utilidades derivadas ---------- */

export const fullAddress = `${site.address.street}, ${site.address.locality}, ${site.address.region}, ${site.address.country}`;
export const shortAddress = `${site.address.street}, ${site.address.locality}, ${site.address.region}`;

/** Enlace externo a Google Maps con búsqueda por dirección (sin coordenadas). */
export const mapsLinkUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;

/**
 * Mapa integrado mediante búsqueda por dirección. No usa coordenadas.
 * Si en el futuro se valida la ficha exacta del despacho en Google Maps,
 * sustituye esta URL por la URL de inserción oficial de esa ficha.
 */
export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&hl=es&z=17&output=embed`;

export function whatsappUrl(number: string, message: string = whatsappConfig.defaultMessage): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function getContact(id: ContactId): TeamMember {
  const contact = team.find((member) => member.id === id);
  if (!contact) throw new Error(`Contacto no encontrado: ${id}`);
  return contact;
}

export const primaryContact = getContact(whatsappConfig.primaryContactId);

export const whatsappMessages = {
  general: whatsappConfig.defaultMessage,
  other: 'Hola, quiero preguntar por un trámite que no aparece en su lista.',
};
