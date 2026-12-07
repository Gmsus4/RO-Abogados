/**
 * Preguntas frecuentes.
 *
 * Preguntas generales sobre cómo trabaja el despacho, válidas para
 * cualquier trámite. Solo incluye dudas que no se resuelven ya en otra
 * sección de la página (servicios, equipo, contacto o ubicación).
 *
 * Las respuestas se apoyan en lo confirmado del despacho: su misión
 * ("claridad en costos y tiempos", "confidencial") y sus valores.
 * No agregues costos, tiempos, requisitos ni criterios de autoridades sin
 * validarlos con el despacho.
 */

export interface FaqItem {
  id: string;
  question: string;
  /** Párrafos de la respuesta (texto plano). */
  answer: string[];
}

export const faqItems: FaqItem[] = [
  {
    id: 'costo',
    question: '¿Cuánto cuesta un trámite?',
    answer: [
      'Depende de cada trámite. Escríbenos qué necesitas y te informamos el costo de tu caso: la claridad en costos es parte de nuestra misión.',
      'Algunos trámites también incluyen pagos oficiales ante la autoridad, como derechos o cuotas; pregúntanos cuáles aplican en tu caso.',
    ],
  },
  {
    id: 'tiempos',
    question: '¿Cuánto tarda un trámite?',
    answer: [
      'Depende del trámite y, en buena parte, de la autoridad que lo resuelve: la disponibilidad de citas y los plazos de respuesta no dependen del despacho.',
      'Cuando nos consultes, te explicamos los tiempos que puedes esperar en tu caso.',
    ],
  },
  {
    id: 'documentos',
    question: '¿Qué documentos necesito?',
    answer: [
      'Depende de cada trámite y de tu situación. Para empezar, basta con que nos digas qué trámite necesitas; te indicamos qué documentos reunir.',
    ],
  },
  {
    id: 'garantia',
    question: '¿Pueden garantizar el resultado de mi trámite?',
    answer: [
      'No. La decisión final corresponde a la autoridad o al consulado que resuelve el trámite, y ningún despacho puede garantizarla.',
      'Lo que sí hacemos es asesorarte y acompañarte en cada paso del proceso.',
    ],
  },
  {
    id: 'confidencialidad',
    question: '¿La información que comparto es confidencial?',
    answer: [
      'Sí. La confidencialidad es parte de nuestra misión: lo que nos cuentes sobre tu caso y los documentos que nos compartas se tratan con reserva.',
    ],
  },
];

export const faqDisclaimer =
  'La información de esta sección es general y no constituye asesoría legal personalizada. Para tu caso particular, consulta directamente con el despacho.';
