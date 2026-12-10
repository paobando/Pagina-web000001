/* ------------------------------------------------------------------ */
/* Noticias: una sola fuente para Inicio, Noticias y novedades y el    */
/* detalle. Fechas relativas a hoy (como la agenda) para que el        */
/* prototipo nunca muestre noticias de hace meses.                     */
/* ------------------------------------------------------------------ */
import { daysFromNow, MONTHS } from './agenda';

export type Noticia = {
  id: number;
  title: string;
  category: 'Recursos' | 'Cultura' | 'Servicios' | 'Formación';
  daysAgo: number;
  /** Una línea para listados */
  excerpt: string;
  /** Entradilla del detalle */
  lead: string;
  /** Párrafos; una línea que termina en ":" abre una lista con lo que sigue */
  content: string[];
  /** Enlace al evento o página relacionada */
  link?: { label: string; path: string };
};

export const NOTICIAS: Noticia[] = [
  {
    id: 0, category: 'Recursos', daysAgo: 2,
    title: 'Nuevas bases de datos especializadas en medicina',
    excerpt: 'Cinco plataformas nuevas para la Facultad de Ciencias de la Salud.',
    lead: 'La biblioteca suma cinco plataformas digitales especializadas para la investigación y la docencia de la Facultad de Ciencias de la Salud.',
    content: [
      'Incluyen revistas de alto impacto, atlas anatómicos interactivos y medicina basada en la evidencia. Se consultan desde el campus o desde casa con tu usuario institucional.',
      'Recursos destacados:',
      'DynaMed: herramienta clínica para decisiones rápidas en el punto de atención.',
      'LWW Health Library: textos fundamentales de medicina, videos y casos de estudio.',
      'ClinicalKey (ampliación): más cobertura en especialidades quirúrgicas.',
      "Acland's Video Atlas: anatomía humana en videos de alta definición.",
    ],
    link: { label: 'Ver bases de datos de Ciencias de la salud', path: '/ciencias-de-la-salud' },
  },
  {
    id: 1, category: 'Cultura', daysAgo: 5,
    title: 'Abre la exposición "Cartografías y memoria visual del Valle"',
    excerpt: 'Mapas y fotografías de archivo sobre cómo cambiaron Cali y el Valle.',
    lead: 'El hall del primer piso recibe durante todo el mes una muestra de mapas, documentos históricos y archivo fotográfico de la región.',
    content: [
      'La exposición recorre la transformación de Cali y el Valle del Cauca, desde la arquitectura colonial del centro hasta los paisajes cañeros.',
      'Detalles de la muestra:',
      'Ubicación: hall central, piso 1.',
      'Duración: todo el mes, en horario de biblioteca.',
      'Visita guiada: con el curador, al mediodía.',
      'Entrada libre para toda la comunidad.',
    ],
    link: { label: 'Ver en la agenda', path: '/agenda/evento/4' },
  },
  {
    id: 2, category: 'Servicios', daysAgo: 9,
    title: 'Horario especial de la biblioteca en vacaciones',
    excerpt: 'Toma nota de los cambios de horario durante las vacaciones de fin de año.',
    lead: 'Durante las vacaciones de fin de año la biblioteca atiende en horario reducido.',
    content: [
      'Los préstamos que venzan durante el cierre se renuevan automáticamente hasta el primer día hábil de enero. Las bases de datos y el repositorio siguen disponibles en línea todo el tiempo.',
      'Antes de venir:',
      'Consulta el horario vigente en el pie de página.',
      'Reserva tu sala con anticipación: hay menos salas abiertas.',
      'Si necesitas un libro con urgencia, escríbenos y lo dejamos separado.',
    ],
    link: { label: 'Reservar una sala', path: '/reserva-de-salas' },
  },
  {
    id: 3, category: 'Formación', daysAgo: 12,
    title: 'Taller: cita en APA, 7.ª edición',
    excerpt: 'Dos horas para aprender a citar y armar tu lista de referencias.',
    lead: 'Vuelve el taller más pedido del semestre: citas, referencias y gestores bibliográficos en una sola sesión práctica.',
    content: [
      'Es gratuito y abierto a estudiantes y profesores. Trae tu portátil para los ejercicios.',
      'Lo que verás:',
      'Citas directas e indirectas y cómo evitar el plagio.',
      'Estructura y orden de la lista de referencias.',
      'Mendeley y Zotero para automatizar las citas.',
    ],
    link: { label: 'Ver fecha en la agenda', path: '/agenda/evento/1' },
  },
];

/** "7 dic 2026" */
export function fechaNoticia(n: Noticia) {
  const d = daysFromNow(-n.daysAgo);
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}
