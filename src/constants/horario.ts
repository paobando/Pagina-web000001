/* ------------------------------------------------------------------ */
/* Horario especial de vacaciones: el publicado por la Biblioteca en   */
/* www.icesi.edu.co/biblioteca/cambio-horario (26 nov 2026).           */
/* Para la próxima temporada basta con cambiar TEMPORADA y FRANJAS.    */
/* ------------------------------------------------------------------ */

export type Atencion = 'abierta' | 'virtual' | 'cerrada';

export type Franja = {
  /** Primer y último día, AAAA-MM-DD (los dos incluidos) */
  desde: string;
  hasta: string;
  /** "4 al 8 de enero" */
  fechas: string;
  atencion: Atencion;
  detalle: string;
};

const FRANJAS: Franja[] = [
  { desde: '2026-12-14', hasta: '2026-12-17', fechas: '14 al 17 de diciembre', atencion: 'abierta', detalle: 'Lunes a jueves, de 8:00 a. m. a 6:00 p. m.' },
  { desde: '2026-12-18', hasta: '2026-12-23', fechas: '18 y 21 al 23 de diciembre', atencion: 'virtual', detalle: 'De 8:00 a. m. a 6:00 p. m. Edificio cerrado.' },
  { desde: '2026-12-24', hasta: '2027-01-03', fechas: '24 de diciembre al 3 de enero', atencion: 'cerrada', detalle: 'Los contenidos digitales siguen disponibles.' },
  { desde: '2027-01-04', hasta: '2027-01-08', fechas: '4 al 8 de enero', atencion: 'virtual', detalle: 'De 8:00 a. m. a 6:00 p. m. Edificio cerrado.' },
  { desde: '2027-01-12', hasta: '2027-01-29', fechas: '12 al 29 de enero', atencion: 'abierta', detalle: 'Lunes a viernes, de 8:00 a. m. a 6:00 p. m.' },
];

const TEMPORADA = { desde: '2026-12-14', hasta: '2027-01-31', regreso: 'Desde el 1 de febrero', detalleRegreso: 'Lunes a viernes, de 7:00 a. m. a 9:00 p. m., y sábados, de 7:00 a. m. a 5:00 p. m.' };

/** Días seguidos sin atención en el edificio (con los fines de semana y el festivo que quedan en medio). */
const EDIFICIO_CERRADO = { desde: '2026-12-18', hasta: '2027-01-11' };

export const ATENCION_LABEL: Record<Atencion, string> = { abierta: 'Atención en el edificio', virtual: 'Atención virtual', cerrada: 'Sin atención' };
/** La noticia con el horario día por día (constants/noticias.ts). */
export const RUTA_HORARIO_VACACIONES = '/noticia/0';

const clave = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const fecha = (iso: string) => new Date(`${iso}T12:00:00`);
const dias = (a: Date, b: Date) => Math.round((b.getTime() - a.getTime()) / 86_400_000);

/**
 * Días que hay que correr un evento para que no caiga con el edificio cerrado:
 * 0 si no toca el cierre; si lo toca, lo que falta del cierre contado desde hoy.
 */
export function diasDeCierre(hoy: Date, dia: Date) {
  if (clave(hoy) > EDIFICIO_CERRADO.hasta || clave(dia) < EDIFICIO_CERRADO.desde) return 0;
  const inicio = clave(hoy) > EDIFICIO_CERRADO.desde ? hoy : fecha(EDIFICIO_CERRADO.desde);
  return dias(inicio, fecha(EDIFICIO_CERRADO.hasta)) + 1;
}

/** En vacaciones el edificio tampoco abre los sábados. */
export const sabadoSinAtencion = (d: Date) => d.getDay() === 6 && clave(d) >= TEMPORADA.desde && clave(d) <= TEMPORADA.hasta;

export type Vacaciones = {
  /** Franja de hoy; undefined en los días que el horario publicado no menciona (fines de semana sueltos). */
  hoy?: Franja;
  /** Si hoy cae en el cierre del edificio, contando los fines de semana y el festivo de en medio */
  edificioCerrado: boolean;
  /** Lo que sigue, en orden y sin contar la franja de hoy */
  siguientes: Franja[];
  regreso: { fechas: string; detalle: string };
};

/** Horario de vacaciones para un día, o null si ese día rige el horario habitual. */
export function vacacionesEn(dia: Date): Vacaciones | null {
  const k = clave(dia);
  if (k < TEMPORADA.desde || k > TEMPORADA.hasta) return null;
  const finDeSemana = dia.getDay() === 0 || dia.getDay() === 6;
  const hoy = FRANJAS.find((f) => k >= f.desde && k <= f.hasta && (f.atencion === 'cerrada' || !finDeSemana));
  return {
    hoy,
    edificioCerrado: k >= EDIFICIO_CERRADO.desde && k <= EDIFICIO_CERRADO.hasta,
    // Un fin de semana dentro de una franja: esa misma franja es lo que sigue.
    siguientes: FRANJAS.filter((f) => f !== hoy && f.hasta > k),
    regreso: { fechas: TEMPORADA.regreso, detalle: TEMPORADA.detalleRegreso },
  };
}
