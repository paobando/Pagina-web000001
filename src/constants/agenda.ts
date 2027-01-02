/* ------------------------------------------------------------------ */
/* Agenda compartida: una sola fuente para Inicio, Pisos, hubs y Agenda */
/* Fechas relativas a hoy para que el prototipo nunca se vea viejo.    */
/* ------------------------------------------------------------------ */

import { diasDeCierre, sabadoSinAtencion } from './horario';
import { type Pilar, pisoDePilar } from './territorio';

export type Pillar = Pilar;

export const WEEKDAYS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
export const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
export const MONTHS_LONG = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
export const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

/**
 * Fecha a `offset` días de hoy. Salta el cierre de vacaciones (constants/horario.ts) para que ningún
 * evento de ejemplo caiga con el edificio cerrado; si cae domingo
 * (o sábado en vacaciones) pasa al lunes.
 */
export function daysFromNow(offset: number) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  const hoy = new Date(d);
  d.setDate(d.getDate() + offset);
  if (offset >= 0) d.setDate(d.getDate() + diasDeCierre(hoy, d));
  if (offset >= 0 && sabadoSinAtencion(d)) d.setDate(d.getDate() + 2);
  if (offset >= 0 && d.getDay() === 0) d.setDate(d.getDate() + 1);
  return d;
}

/** Días reales que faltan para `daysFromNow(offset)`: más que `offset` si en medio hay un cierre. */
export function daysUntil(offset: number) {
  const hoy = new Date();
  hoy.setHours(12, 0, 0, 0);
  return Math.round((daysFromNow(offset).getTime() - hoy.getTime()) / 86_400_000);
}

// Horario numérico (24 h). 0 = domingo.
export const OPEN_HOURS: Record<number, [number, number] | null> = { 0: null, 1: [7, 21], 2: [7, 21], 3: [7, 21], 4: [7, 21], 5: [7, 21], 6: [8, 17] };

function formatHour(h: number) {
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:00 ${h < 12 ? 'a.m.' : 'p.m.'}`;
}

/** Estado de la biblioteca ahora: abierta (y a qué hora cierra) o cuándo vuelve a abrir. */
export function openStatus(now: Date): { open: boolean; text: string } {
  const today = OPEN_HOURS[now.getDay()];
  const hour = now.getHours() + now.getMinutes() / 60;
  if (today && hour >= today[0] && hour < today[1]) return { open: true, text: `Abierto ahora · cierra a las ${formatHour(today[1])}` };
  if (today && hour < today[0]) return { open: false, text: `Cerrado · abre hoy a las ${formatHour(today[0])}` };
  for (let i = 1; i <= 7; i++) {
    const d = (now.getDay() + i) % 7;
    const h = OPEN_HOURS[d];
    if (h) return { open: false, text: `Cerrado · abre ${i === 1 ? 'mañana' : `el ${WEEKDAYS[d]}`} a las ${formatHour(h[0])}` };
  }
  return { open: false, text: 'Cerrado' };
}

/**
 * Agenda única del sitio. Inicio, Agenda, Cultura y creatividad y los hubs leen de aquí,
 * así una fecha, una sala o un título nunca se contradicen entre páginas.
 * El piso sale del pilar (tabla única en territorio.ts) salvo que el evento diga otro (`floor`).
 */
export type AgendaEvent = {
  id: number;
  pillar: Pillar;
  /** Título corto (calendario) y completo (tarjetas) */
  title: string;
  fullTitle: string;
  offset: number;
  /** "10:00 a.m." para tarjetas; `range` en formato AM/PM para el .ics */
  time: string;
  range: string;
  room: string;
  floor?: 1 | 2 | 3;
  online?: boolean;
  /** Categoría que se ve en Cultura y Agenda (Exposiciones, Música, Talleres…) */
  category: string;
  desc: string;
  spots?: string;
  /** Texto que reemplaza la fecha cuando el evento ya está abierto (exposiciones) */
  ongoing?: string;
  bullets?: string[];
  detailsExtra?: string;
  /** Sesión de uno de los clubes de Cultura y creatividad (filtra la agenda cultural por club). */
  club?: ClubId;
};

/** Los cuatro clubes de Cultura y creatividad. */
export type ClubId = 'lectura' | 'juegos' | 'textil' | 'dibujo';

export const EVENTS: AgendaEvent[] = [
  {
    id: 4, pillar: 'cultura', offset: 0, category: 'Exposiciones',
    title: 'Exposición', fullTitle: 'Exposición: Cartografías y memoria visual del Valle',
    time: '8:00 a.m.', range: '08:00 AM - 08:00 PM', room: 'Hall central', ongoing: 'Todo el mes',
    desc: 'Mapas, documentos históricos y archivo fotográfico sobre cómo se transformaron Cali y el Valle.',
    spots: 'Acceso libre',
    bullets: [
      'Arquitectura colonial del centro de Cali en fotografías de archivo.',
      'Mapas recuperados de archivos municipales del Valle del Cauca.',
      'Visita guiada por el curador al mediodía.',
      'Acceso libre para toda la comunidad.',
    ],
    detailsExtra: 'La muestra está abierta en horario de biblioteca durante todo el mes, en el hall del primer piso.',
  },
  {
    id: 1, pillar: 'investigacion', offset: 1, category: 'Formación',
    title: 'Taller: APA 7ma', fullTitle: 'Taller: cita en APA, 7.ª edición',
    time: '10:00 a.m.', range: '10:00 AM - 12:00 PM', room: 'Sala de co-creación',
    desc: 'Aprende a realizar citas y referencias bibliográficas según los últimos lineamientos de la American Psychological Association.',
    spots: '30 cupos',
    bullets: [
      'Principios éticos de la investigación y prevención del plagio.',
      'Tipos de citas: directas (cortas y largas) e indirectas (parafraseo).',
      'Estructura general y orden de la lista de referencias final.',
      'Uso de gestores bibliográficos básicos (Mendeley, Zotero) para automatización.',
    ],
    detailsExtra: 'Se recomienda traer portátil para los ejercicios. Al final se entrega una guía rápida con los ejemplos más comunes de citación.',
  },
  {
    id: 2, pillar: 'cultura', offset: 2, category: 'Clubes', club: 'lectura',
    title: 'Club lectura', fullTitle: 'Club de lectura: Voces latinoamericanas',
    time: '6:00 p.m.', range: '06:00 PM - 07:30 PM', room: 'Terraza cultural',
    desc: 'Conversatorio amigable sobre la obra "Distancia de rescate" de Samanta Schweblin.',
    spots: 'Entrada libre',
    bullets: [
      'Introducción al realismo mágico contemporáneo y literatura de tensión.',
      'Análisis de la atmósfera psicológica y las voces narradoras del texto.',
      'Discusión abierta sobre maternidad y advertencias ecológicas.',
      'Espacio para café, té y conversación entre lectores.',
    ],
    detailsExtra: 'La lectura previa es opcional pero recomendada. Hay ejemplares físicos listos para préstamo y acceso digital.',
  },
  {
    id: 6, pillar: 'cultura', offset: 2, floor: 3, category: 'Música',
    title: 'Audición guiada', fullTitle: 'Audición analógica guiada: 50 años de "The Dark Side of the Moon"',
    time: '5:00 p.m.', range: '05:00 PM - 06:30 PM', room: 'Sala de música',
    desc: 'Escucha completa en tornamesas de alta fidelidad con comentarios sobre innovación sonora y masterización.',
    spots: '22 cupos',
  },
  {
    id: 5, pillar: 'creatividad', offset: 3, category: 'Talleres',
    title: 'Prototipado', fullTitle: 'Taller: prototipa tu idea en papel',
    time: '2:00 p.m.', range: '02:00 PM - 04:00 PM', room: 'Taller de diseño',
    desc: 'Convierte una idea en algo que se pueda tocar: bocetos, maquetas rápidas y prueba con usuarios en dos horas.',
    spots: '20 cupos',
    bullets: [
      'Del problema al boceto en 15 minutos.',
      'Maquetas en papel y cartón para probar antes de construir.',
      'Cómo pedir retroalimentación útil a tus compañeros.',
      'Materiales incluidos; solo trae tu idea.',
    ],
    detailsExtra: 'No necesitas experiencia previa en diseño.',
  },
  {
    id: 7, pillar: 'cultura', offset: 3, category: 'Talleres',
    title: 'Encuadernación', fullTitle: 'Taller de encuadernación artesanal japonesa (Watoji)',
    time: '3:00 p.m.', range: '03:00 PM - 05:30 PM', room: 'Sala Patrimonial',
    desc: 'Aprende las 4 costuras tradicionales japonesas para armar tus propias bitácoras. Materiales incluidos.',
    spots: '18 cupos',
  },
  {
    id: 8, pillar: 'cultura', offset: 5, floor: 3, category: 'Cineforo',
    title: 'Cineforo', fullTitle: 'Cineforo: "El abrazo de la serpiente" + conversatorio',
    time: '4:00 p.m.', range: '04:00 PM - 07:00 PM', room: 'Salas de video',
    desc: 'Proyección de la película colombiana y panel con docentes de Antropología y Humanidades.',
    spots: '90 cupos',
  },
  {
    id: 3, pillar: 'investigacion', offset: 6, category: 'Virtual', online: true,
    title: 'Webinar: Búsqueda', fullTitle: 'Webinar: búsqueda avanzada en bases de datos',
    time: '2:00 p.m.', range: '02:00 PM - 03:30 PM', room: 'En línea (Zoom)',
    desc: 'Optimiza tus búsquedas en bases de datos científicas mediante el uso de operadores booleanos y tesauros avanzados.',
    bullets: [
      'Construcción lógica de ecuaciones de búsqueda de alta precisión.',
      'Búsqueda avanzada en Scopus, WoS e IEEE.',
      'Filtros por país, área temática y año de publicación.',
      'Configuración de alertas periódicas.',
    ],
    detailsExtra: 'Seminario 100 % en línea con moderadores en vivo. El enlace de Zoom llega por correo una hora antes.',
  },
  {
    id: 9, pillar: 'cultura', offset: 8, floor: 2, category: 'Conversatorios',
    title: 'Conversatorio', fullTitle: 'Conversatorio: el libro en la era de los algoritmos',
    time: '10:30 a.m.', range: '10:30 AM - 12:00 PM', room: 'Colección de libros',
    desc: 'Diálogo sobre el libro impreso, el audiolibro y cómo leemos hoy, con editores independientes.',
    spots: 'Entrada libre',
  },
  {
    id: 10, pillar: 'cultura', offset: 1, category: 'Clubes', club: 'juegos',
    title: 'Club juegos', fullTitle: 'Club de juegos: tarde de mesa',
    time: '2:00 p.m.', range: '02:00 PM - 04:30 PM', room: 'Terraza cultural',
    desc: 'Juegos de mesa y de rol para crear historias y conocer gente nueva. No necesitas saber las reglas: te enseñamos.',
    spots: 'Entrada libre',
  },
  {
    id: 11, pillar: 'cultura', offset: 4, floor: 2, category: 'Clubes', club: 'textil',
    title: 'Club textil', fullTitle: 'Club textil: bordado libre',
    time: '11:00 a.m.', range: '11:00 AM - 01:00 PM', room: 'Laboratorio United Way',
    desc: 'Trae tu tela o usa la nuestra. Hay bastidores, agujas e hilos para quien llegue.',
    spots: 'Entrada libre',
  },
  {
    id: 12, pillar: 'cultura', offset: 6, category: 'Clubes', club: 'dibujo',
    title: 'Club dibujo', fullTitle: 'Club de dibujo: aprender a dibujar ojos',
    time: '3:00 p.m.', range: '03:00 PM - 05:00 PM', room: 'Hall central',
    desc: 'Sesión práctica para pasar de la observación al trazo. Trae tu libreta; nosotros ponemos los lápices.',
    spots: 'Entrada libre',
  },
];

export type WeekEvent = AgendaEvent & { floor: 1 | 2 | 3 | undefined; place: string };
const withPlace = (e: AgendaEvent): WeekEvent => {
  const floor = e.online ? undefined : (e.floor ?? pisoDePilar(e.pillar));
  return { ...e, floor, place: floor ? `Piso ${floor} · ${e.room}` : e.room };
};
/** Todos los eventos, ordenados por fecha, con su lugar ("Piso 1 · Hall central"). */
export const ALL_AGENDA: WeekEvent[] = [...EVENTS].sort((a, b) => a.offset - b.offset || a.id - b.id).map(withPlace);
/** Lo que pasa en los próximos 7 días (lo que cuenta "Ver las N actividades de la semana"). */
const THIS_WEEK = ALL_AGENDA.filter((e) => e.offset <= 6 && daysUntil(e.offset) <= 7);
export const WEEK_COUNT = THIS_WEEK.length;
/** Inicio: el destacado (club de lectura, abierto a todos) primero y luego lo más próximo. */
const destacadoPrimero = (lista: WeekEvent[]) => [
  ...lista.filter((e) => e.id === 2),
  ...lista.filter((e) => e.id !== 2 && !e.ongoing),
];
/** Vacío en vacaciones o cuando no hay actividades cerca: Inicio muestra entonces otro panel. */
export const WEEK_EVENTS: WeekEvent[] = destacadoPrimero(THIS_WEEK);
/** Los eventos de ejemplo sin mirar la fecha: solo para la vista previa `?estado=eventos` de Inicio. */
export const SAMPLE_WEEK: WeekEvent[] = destacadoPrimero(ALL_AGENDA.filter((e) => e.offset <= 6));
export const eventById = (id: number) => ALL_AGENDA.find((e) => e.id === id);

/** "Miércoles 2 · 10:00 a.m." */
export function whenLabel(e: WeekEvent) {
  const d = daysFromNow(e.offset);
  return `${cap(WEEKDAYS[d.getDay()])} ${d.getDate()} · ${e.time}`;
}

/** Próximo evento de un pilar (para "Esta semana aquí" en los hubs). */
export function nextEventFor(pillar: Pillar) {
  return WEEK_EVENTS.filter((e) => e.pillar === pillar).sort((a, b) => a.offset - b.offset)[0];
}
