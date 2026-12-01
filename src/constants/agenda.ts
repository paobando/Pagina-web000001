/* ------------------------------------------------------------------ */
/* Agenda compartida: una sola fuente para Inicio, Pisos, hubs y Agenda */
/* Fechas relativas a hoy para que el prototipo nunca se vea viejo.    */
/* ------------------------------------------------------------------ */

import { type Pilar, pisoDePilar } from './territorio';

export type Pillar = Pilar;

export const WEEKDAYS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
export const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
export const MONTHS_LONG = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
export const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

/** Fecha a `offset` días de hoy; si cae domingo (biblioteca cerrada) pasa al lunes. */
export function daysFromNow(offset: number) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + offset);
  if (offset >= 0 && d.getDay() === 0) d.setDate(d.getDate() + 1);
  return d;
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

/** Eventos de la semana. Ids = los de Agenda.tsx; el piso sale del pilar (tabla única en territorio.ts). */
type WeekEventData = { id: number; pillar: Pillar; title: string; offset: number; time: string; room: string };
export type WeekEvent = WeekEventData & { floor: 1 | 2 | 3; place: string };
const WEEK_DATA: WeekEventData[] = [
  { id: 2, pillar: 'cultura', title: 'Club de lectura: Voces latinoamericanas', offset: 2, time: '4:00 p.m.', room: 'Terraza cultural' },
  { id: 1, pillar: 'investigacion', title: 'Taller: cita en APA, 7.ª edición', offset: 1, time: '10:00 a.m.', room: 'Sala de co-creación' },
  { id: 5, pillar: 'creatividad', title: 'Taller: prototipa tu idea en papel', offset: 3, time: '2:00 p.m.', room: 'Taller de diseño' },
  { id: 4, pillar: 'cultura', title: 'Exposición: Patrimonio del Valle', offset: 4, time: '8:00 a.m.', room: 'Hall central' },
];
export const WEEK_EVENTS: WeekEvent[] = WEEK_DATA.map((e) => {
  const floor = pisoDePilar(e.pillar);
  return { ...e, floor, place: `Piso ${floor} · ${e.room}` };
});
export const WEEK_COUNT = 8;

/** "Miércoles 2 · 10:00 a.m." */
export function whenLabel(e: WeekEvent) {
  const d = daysFromNow(e.offset);
  return `${cap(WEEKDAYS[d.getDay()])} ${d.getDate()} · ${e.time}`;
}

/** Próximo evento de un pilar (para "Esta semana aquí" en los hubs). */
export function nextEventFor(pillar: Pillar) {
  return WEEK_EVENTS.filter((e) => e.pillar === pillar).sort((a, b) => a.offset - b.offset)[0];
}
