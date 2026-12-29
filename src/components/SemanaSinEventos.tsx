import type { ReactNode } from 'react';
import { ArrowRight, BookOpen, DoorOpen, Disc3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ATENCION_LABEL, RUTA_HORARIO_VACACIONES, type Atencion, type Vacaciones } from '../constants/horario';

/* Panel grande de "Esta semana" en Inicio cuando no hay un evento que destacar. */

const PANEL = 'lg:col-span-7 relative flex flex-col gap-8 border border-white/25 p-6 md:p-10';
const BOTON = 'self-start mt-auto inline-flex items-center gap-1 h-10 px-4 bg-white text-black text-sm font-bold hover:bg-brand-yellow transition-colors';

const PUNTO: Record<Atencion, string> = { abierta: 'bg-tierra', virtual: 'bg-brand-yellow', cerrada: 'border-2 border-white' };

const TITULO_HOY: Record<Atencion, string> = {
  abierta: 'Hoy te esperamos en el edificio',
  virtual: 'Hoy te atendemos en línea',
  cerrada: 'Hoy no hay atención',
};

function Fila({ punto, fechas, titulo, detalle }: { key?: string; punto: string; fechas: string; titulo: string; detalle: string }) {
  return (
    <li className="grid grid-cols-[12px_1fr] sm:grid-cols-[12px_minmax(0,5fr)_minmax(0,7fr)] gap-x-4 gap-y-0.5 py-4 border-t border-white/25">
      <span className={`w-3 h-3 mt-1.5 rounded-full ${punto}`} aria-hidden="true" />
      <span className="text-base font-bold leading-[1.4]">{fechas}</span>
      <span className="col-start-2 sm:col-start-3 text-base leading-[1.4]">
        {titulo}
        <span className="block text-sm text-white/90">{detalle}</span>
      </span>
    </li>
  );
}

/** Vacaciones: qué pasa hoy y cuándo vuelve cada tipo de atención. */
export function PanelVacaciones({ vacaciones }: { vacaciones: Vacaciones }) {
  const { hoy, siguientes, regreso } = vacaciones;
  return (
    <div className={PANEL}>
      <span className="absolute top-0 inset-x-0 h-1 bg-brand-yellow" aria-hidden="true" />
      <div className="flex flex-col gap-3">
        <h3 className="text-3xl md:text-[40px] font-bold leading-[1.15] text-balance">{hoy ? TITULO_HOY[hoy.atencion] : 'Estamos en horario de vacaciones'}</h3>
        {hoy && <p className="text-base leading-[1.4] text-white/90 max-w-xl">{hoy.detalle}</p>}
      </div>
      <ul className="border-b border-white/25" aria-label="Próximas fechas de atención">
        {siguientes.map((f) => (
          <Fila key={f.desde} punto={PUNTO[f.atencion]} fechas={f.fechas} titulo={ATENCION_LABEL[f.atencion]} detalle={f.detalle} />
        ))}
        <Fila punto={PUNTO.abierta} fechas={regreso.fechas} titulo="Horario habitual" detalle={regreso.detalle} />
      </ul>
      <Link to={RUTA_HORARIO_VACACIONES} className={BOTON}>
        Ver el horario día por día <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}

const PLANES: { titulo: string; nota: string; path: string; icon: ReactNode }[] = [
  { titulo: 'Reserva una sala', nota: 'Para estudiar solo o en grupo.', path: '/reserva-de-salas', icon: <DoorOpen className="w-6 h-6" strokeWidth={1.5} /> },
  { titulo: 'Pon un vinilo', nota: 'El tocadiscos está en el piso 3.', path: '/tocadiscos', icon: <Disc3 className="w-6 h-6" strokeWidth={1.5} /> },
  { titulo: 'Descubre qué leer', nota: 'Unas preguntas cortas y te sugerimos un libro.', path: '/cultura-y-creatividad#que-leo', icon: <BookOpen className="w-6 h-6" strokeWidth={1.5} /> },
];

/** Semana normal sin actividades: el edificio está abierto, así que se invita a usarlo. */
export function PanelSinEventos() {
  return (
    <div className={PANEL}>
      <span className="absolute top-0 inset-x-0 h-1 bg-brand-yellow" aria-hidden="true" />
      <div className="flex flex-col gap-3">
        <h3 className="text-3xl md:text-[40px] font-bold leading-[1.15] text-balance">No hay actividades programadas estos días</h3>
        <p className="text-base leading-[1.4] text-white/90 max-w-xl">Pero la Biblioteca sigue abierta. Aquí tienes tres planes que no necesitan fecha.</p>
      </div>
      <ul className="border-b border-white/25">
        {PLANES.map((p) => (
          <li key={p.path} className="border-t border-white/25">
            <Link to={p.path} className="group flex items-center gap-4 py-4 hover:text-brand-yellow transition-colors">
              <span className="shrink-0" aria-hidden="true">{p.icon}</span>
              <span className="min-w-0">
                <span className="block text-lg font-bold leading-snug">{p.titulo}</span>
                <span className="block text-sm text-white/90">{p.nota}</span>
              </span>
              <ArrowRight className="w-4 h-4 ml-auto shrink-0" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
      <Link to="/agenda" className={BOTON}>
        Ver la agenda <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
