/**
 * Preguntas frecuentes.
 *
 * Las respuestas se limitan a información confirmada. No agregues costos,
 * tiempos, requisitos ni criterios de autoridades sin validarlos con el
 * despacho. Las respuestas que mencionan contactos o dirección se arman a
 * partir de `site.ts` para no duplicar datos.
 *
 * Solo incluye dudas que no se resuelven ya en otra sección de la página.
 */

import { shortAddress, team } from './site';

export interface FaqItem {
  id: string;
  question: string;
  /** Párrafos de la respuesta (texto plano). */
  answer: string[];
}

const teamNames = team.map((member) => `la ${member.name}`).join(' o con ');

export const faqItems: FaqItem[] = [
  {
    id: 'tipos-de-tramite',
    question: '¿Qué tipo de trámites puedo consultar con el despacho?',
    answer: [
      // Si cambian las categorías en services.ts, actualiza también esta frase.
      'Trabajamos en cuatro áreas: pasaporte y documentos; visas y trámites consulares; trámites notariales, y trámites administrativos y catastrales.',
      'Si tu trámite no aparece en la lista de servicios, pregúntanos: tenemos un amplio catálogo.',
    ],
  },
  {
    id: 'contacto',
    question: '¿Cómo puedo contactar al despacho?',
    answer: [
      `Por WhatsApp, con ${teamNames}; sus números están en la sección de contacto.`,
      'También puedes agendar una cita desde nuestra agenda en línea.',
    ],
  },
  {
    id: 'ubicacion',
    question: '¿Dónde se encuentra el despacho?',
    answer: [
      `El despacho se encuentra en ${shortAddress}.`,
      'En la sección de contacto puedes abrir la ubicación en Google Maps. Si tienes dudas sobre cómo llegar, escríbenos por WhatsApp.',
    ],
  },
  {
    id: 'informacion-previa',
    question: '¿Qué información debo tener a la mano antes de realizar una consulta?',
    answer: [
      'Para comenzar, basta con que nos digas qué trámite necesitas y nos cuentes brevemente tu situación.',
      'Los documentos y requisitos dependen de cada trámite, por lo que deben consultarse directamente con el despacho.',
    ],
  },
];

export const faqDisclaimer =
  'La información de esta sección es general y no constituye asesoría legal personalizada. Para tu caso particular, consulta directamente con el despacho.';
