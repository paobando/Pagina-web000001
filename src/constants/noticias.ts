/* ------------------------------------------------------------------ */
/* Noticias: una sola fuente para Inicio, Noticias y novedades y el    */
/* detalle. Fechas relativas a hoy (como la agenda) para que el        */
/* prototipo nunca muestre noticias de hace meses.                     */
/* ------------------------------------------------------------------ */
import { daysFromNow, MONTHS } from './agenda';
import fotoSalud from '../assets/images/cultura/salud.jpg';
import fotoExposicion from '../assets/images/cultura/exposicion.jpg';
import fotoHall from '../assets/images/noticias/hall-edificio.jpg';
import fotoSala from '../assets/images/noticias/sala-lectura.jpg';
import ilustracionDatos from '../assets/ilustraciones/datos-investigadora.png';
import ilustracionTocadiscos from '../assets/ilustraciones/tocadiscos.png';
import ilustracionInterbibliotecario from '../assets/ilustraciones/interbibliotecario-libro.png';

export type Noticia = {
  id: number;
  title: string;
  category: 'Recursos' | 'Cultura' | 'Servicios' | 'Formación' | 'Investigación';
  daysAgo: number;
  /** Una línea para listados */
  excerpt: string;
  /** Entradilla del detalle */
  lead: string;
  /** Párrafos; una línea que termina en ":" abre una lista con lo que sigue */
  content: string[];
  /** Enlace al evento o página relacionada */
  link?: { label: string; path: string };
  /** Foto (se muestra en blanco y negro, como en el Figma) o ilustración (a color, sobre fondo claro) */
  imagen: { src: string; tipo: 'foto' | 'ilustracion' };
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
    imagen: { src: fotoSalud, tipo: 'foto' },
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
    imagen: { src: fotoExposicion, tipo: 'foto' },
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
    imagen: { src: fotoHall, tipo: 'foto' },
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
    imagen: { src: fotoSala, tipo: 'foto' },
  },
  /* Noticias 4 a 6: redactadas por Claude para llenar "Otras noticias" del Figma (pendiente de validar). */
  {
    id: 4, category: 'Investigación', daysAgo: 16,
    title: 'Publica tus datos de investigación en Datover',
    excerpt: 'El repositorio de datos de la Universidad recibe conjuntos de datos de profesores y estudiantes.',
    lead: 'Datover, el repositorio de datos de investigación de Icesi, te ayuda a guardar, citar y compartir los datos de tus proyectos.',
    content: [
      'Cada conjunto de datos recibe un identificador persistente para que otros investigadores puedan citarlo, y queda disponible con la licencia que tú elijas.',
      'Antes de publicar:',
      'Revisa que los datos no incluyan información personal sin anonimizar.',
      'Prepara un archivo que explique las variables y cómo se recogieron.',
      'Si tienes dudas, pide una asesoría en el tercer piso.',
    ],
    link: { label: 'Ir a Datover', path: '/datover' },
    imagen: { src: ilustracionDatos, tipo: 'ilustracion' },
  },
  {
    id: 5, category: 'Cultura', daysAgo: 20,
    title: 'Llegan nuevos discos al Tocadiscos',
    excerpt: 'Jazz, salsa y música colombiana se suman a la colección de LPs del tercer piso.',
    lead: 'La colección de vinilos que escuchas en el Tocadiscos crece con nuevos títulos de jazz, salsa y música colombiana.',
    content: [
      'Los discos se consultan en el catálogo público y se escuchan con audífonos en el módulo de atención del tercer piso.',
      'Para escuchar:',
      'Lleva tu carnet o tu documento de identidad.',
      'Pide el LP y los audífonos en el módulo de atención.',
      'Toma los discos por los bordes y cuida la aguja.',
    ],
    link: { label: 'Conoce el Tocadiscos', path: '/tocadiscos' },
    imagen: { src: ilustracionTocadiscos, tipo: 'ilustracion' },
  },
  {
    id: 6, category: 'Servicios', daysAgo: 26,
    title: 'Pide libros a otras bibliotecas sin costo',
    excerpt: 'Si no tenemos el libro que necesitas, lo traemos de una biblioteca aliada.',
    lead: 'Con el préstamo interbibliotecario puedes pedir libros a las bibliotecas con las que tenemos convenio, en Cali y en el resto del país.',
    content: [
      'La biblioteca gestiona la solicitud por ti y te avisa cuando el libro está listo para recoger.',
      'Ten en cuenta:',
      'No debes tener multas ni sanciones vigentes.',
      'Los préstamos nacionales tardan cerca de 10 días hábiles.',
      'Aplican las condiciones de la biblioteca que presta el libro.',
    ],
    link: { label: 'Ver préstamo interbibliotecario', path: '/prestamo-interbibliotecario' },
    imagen: { src: ilustracionInterbibliotecario, tipo: 'ilustracion' },
  },
];

/** "7 dic 2026" */
export function fechaNoticia(n: Noticia) {
  const d = daysFromNow(-n.daysAgo);
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

const MESES_LARGOS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

/** "7 de diciembre de 2026", como en el Figma de Noticias */
export function fechaNoticiaLarga(n: Noticia) {
  const d = daysFromNow(-n.daysAgo);
  return `${d.getDate()} de ${MESES_LARGOS[d.getMonth()]} de ${d.getFullYear()}`;
}
