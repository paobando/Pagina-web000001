/* ------------------------------------------------------------------ */
/* Noticias: una sola fuente para Inicio, Noticias y novedades y el    */
/* detalle. Son las publicadas en www.icesi.edu.co/biblioteca          */
/* (noviembre de 2026), con su fecha real y la más reciente primero.   */
/* ------------------------------------------------------------------ */
import { MONTHS, MONTHS_LONG } from './agenda';
import { MEDIOS } from './enlaces';

export type Noticia = {
  id: number;
  title: string;
  category: 'Recursos' | 'Servicios' | 'Actualizaciones' | 'Cultura' | 'Formación';
  /** Fecha de publicación: AAAA-MM-DD */
  fecha: string;
  /** Una línea para listados */
  excerpt: string;
  /** Entradilla del detalle */
  lead: string;
  /** Párrafos; una línea que termina en ":" abre una lista con lo que sigue */
  content: string[];
  /** Enlace a la página relacionada */
  link?: { label: string; path: string };
  /** Banner publicado en el sitio al aire */
  imagen: string;
};

export const NOTICIAS: Noticia[] = [
  {
    id: 0, category: 'Servicios', fecha: '2026-11-26',
    title: 'Horario especial de la Biblioteca en vacaciones',
    excerpt: 'Fechas y horarios de atención entre el 28 de noviembre y el 1 de febrero.',
    lead: 'Durante las vacaciones cambian los horarios de atención de la Biblioteca. Los contenidos digitales están disponibles todo el tiempo.',
    content: [
      'El 18 y del 21 al 23 de diciembre, y del 4 al 8 de enero, el edificio está cerrado por adecuaciones y la atención es virtual.',
      'Horarios:',
      '28 de noviembre: sin atención.',
      '1 al 12 de diciembre: horario habitual, excepto el jueves 3 (cierre de 3:00 a 5:00 p. m.) y el lunes 7 (cierre a las 12:00 m.).',
      '14 al 17 de diciembre: lunes a jueves de 8:00 a. m. a 6:00 p. m.',
      '18 y 21 al 23 de diciembre: atención virtual de 8:00 a. m. a 6:00 p. m.',
      '24 de diciembre al 3 de enero: sin atención.',
      '4 al 8 de enero: atención virtual de 8:00 a. m. a 6:00 p. m.',
      '12 al 29 de enero: lunes a viernes de 8:00 a. m. a 6:00 p. m.',
      'Desde el 1 de febrero de 2027: horario habitual.',
    ],
    link: { label: 'Consultar bases de datos', path: '/bases-de-datos' },
    imagen: `${MEDIOS}/2026/11/banner-1024x451.png`,
  },
  {
    id: 1, category: 'Recursos', fecha: '2026-11-26',
    title: 'WGSN: las tendencias del consumo',
    excerpt: 'Una plataforma de pronóstico de tendencias para diseño, mercadeo, comunicación e innovación.',
    lead: 'WGSN es una plataforma de pronóstico de tendencias que combina datos con el análisis de expertos.',
    content: [
      'Es útil para proyectos de diseño, mercadeo, comunicación e innovación.',
      'Tres módulos:',
      'Insight: pronósticos y análisis de consumo y cultura.',
      'Interior: diseño de interiores y espacios.',
      'City by City: consumo y estilo de vida por ciudad.',
    ],
    link: { label: 'Ir a Bases de datos', path: '/bases-de-datos' },
    imagen: `${MEDIOS}/2026/11/banner-2-1024x451.png`,
  },
  {
    id: 2, category: 'Recursos', fecha: '2026-11-24',
    title: 'Medici.tv llega a la Biblioteca: música clásica, ópera y danza en video',
    excerpt: 'Conciertos, óperas, ballets, documentales y clases magistrales desde mediados del siglo XX.',
    lead: 'Conciertos, óperas, ballets, documentales y clases magistrales, con grabaciones desde mediados del siglo XX.',
    content: [
      'También hay transmisiones en vivo que puedes volver a ver.',
      'Cómo entrar:',
      'Ingresa por Bases de datos.',
      'Busca medici.tv.',
      'Entra con tu usuario.',
    ],
    link: { label: 'Ir a Bases de datos', path: '/bases-de-datos' },
    imagen: `${MEDIOS}/2026/06/banner-1024x451.png`,
  },
  {
    id: 3, category: 'Recursos', fecha: '2026-11-24',
    title: 'BioAtlas Vet: anatomía veterinaria en 3D para estudiar y enseñar',
    excerpt: 'Ocho especies para rotar, cortar, aislar y animar desde el navegador.',
    lead: 'Un atlas de anatomía veterinaria en 3D donde puedes rotar, cortar, aislar y animar las estructuras.',
    content: [
      'Funciona en el navegador, en español, inglés y portugués, y lo encuentras en Bases de datos.',
      'Ocho especies:',
      'Canino y felino.',
      'Bovino, equino y porcino.',
      'Roedor, ave y anuro.',
    ],
    link: { label: 'Ir a Bases de datos', path: '/bases-de-datos' },
    imagen: `${MEDIOS}/2026/06/bioatlas-1024x451.png`,
  },
  {
    id: 4, category: 'Actualizaciones', fecha: '2026-11-24',
    title: 'Renovamos nuestro sitio web',
    excerpt: 'Una página más clara para quienes estudian, investigan y crean.',
    lead: 'La biblioteca tiene casa nueva en internet: una página más clara para quienes estudian, investigan y crean.',
    content: [
      'Está hecha alrededor de la investigación, la creatividad y la cultura.',
      'En un solo lugar:',
      'Bases de datos.',
      'Reservas.',
      'Acompañamiento.',
      'Clubes, exposiciones y eventos.',
    ],
    link: { label: 'Conoce quiénes somos', path: '/quienes-somos' },
    imagen: `${MEDIOS}/2026/11/banner-1-1024x451.png`,
  },
];

const partes = (n: Noticia) => {
  const [anio, mes, dia] = n.fecha.split('-').map(Number);
  return { anio, mes: mes - 1, dia };
};

/** "26 nov 2026" */
export function fechaNoticia(n: Noticia) {
  const { anio, mes, dia } = partes(n);
  return `${dia} ${MONTHS[mes]} ${anio}`;
}

/** "26 de noviembre de 2026", como en el Figma de Noticias */
export function fechaNoticiaLarga(n: Noticia) {
  const { anio, mes, dia } = partes(n);
  return `${dia} de ${MONTHS_LONG[mes].toLowerCase()} de ${anio}`;
}
