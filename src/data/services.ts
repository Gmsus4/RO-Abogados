/**
 * Servicios del despacho.
 *
 * Las categorías y los trámites se conservan tal como aparecen en el sitio
 * de referencia (solo con ortografía corregida). No agregues, elimines ni
 * sustituyas servicios sin confirmación del despacho.
 */

export type ServiceIcon = 'passport' | 'visa' | 'notarial' | 'land';

export interface ServiceCategory {
  id: string;
  number: string;
  title: string;
  icon: ServiceIcon;
  services: string[];
}

export const servicesIntro = {
  eyebrow: 'Servicios',
  title: 'Trámites de vida y familia',
  text: 'Gestionamos tus documentos personales y familiares más importantes, así como trámites notariales, administrativos y catastrales.',
  notFound: 'Pregúntanos: tenemos un amplio catálogo.',
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'pasaporte-documentos',
    number: '01',
    title: 'Pasaporte / Documentos',
    icon: 'passport',
    services: [
      'Trámites de pasaporte',
      'Renovación de pasaporte mexicano',
      'Renovación de pasaporte americano',
    ],
  },
  {
    id: 'visas-consulares',
    number: '02',
    title: 'Visas / Trámites consulares',
    icon: 'visa',
    services: [
      'Trámites de visa',
      'Renovación de visa',
      'Doble nacionalidad',
      'Asesoría para trámites en consulado',
    ],
  },
  {
    id: 'notarial',
    number: '03',
    title: 'Notarial',
    icon: 'notarial',
    services: [
      'Trámites notariales',
      'Poderes notariales',
      'Escrituras',
      'Contratos',
      'Compraventas',
    ],
  },
  {
    id: 'administrativo-catastral',
    number: '04',
    title: 'Administrativo / Catastral',
    icon: 'land',
    services: [
      'Asesoría y trámites jurídicos',
      'Constancias del SAT',
      'CURP',
      'Levantamientos topográficos',
      'Fusiones y subdivisiones',
      'Deslindes y planos',
      'Lotificaciones',
      'Avalúos',
    ],
  },
];
