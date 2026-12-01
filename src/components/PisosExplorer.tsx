import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight, Clock, CalendarDays, Monitor, Music, Puzzle, BookMarked, Library, Users, PenTool,
  Presentation, Hammer, Archive, Laptop, Image, Volume1, Volume2, VolumeX,
} from 'lucide-react';

import simboloAire from '../assets/territorio/simbolo-aire.svg';
import simboloAgua from '../assets/territorio/simbolo-agua.svg';
import simboloTierra from '../assets/territorio/simbolo-tierra.svg';
import colibri from '../assets/territorio/colibri.svg';
import ballena from '../assets/territorio/ballena.svg';
import arbol from '../assets/territorio/arbol.svg';

/* ------------------------------------------------------------------ */
/* Explora la biblioteca por pisos                                     */
/* Cada piso se abre aquí mismo: qué hay, para qué venir y su ambiente. */
/* Los espacios salen de las páginas del prototipo (ServiciosPrestamos, */
/* ApoyoAcademico, BookSlider…). Editable a mano.                       */
/* ------------------------------------------------------------------ */

type Space = { name: string; note: string; icon: React.ReactNode };
type Floor = {
  n: 1 | 2 | 3;
  element: string;
  pillar: string;
  room: string;
  phrase: string;
  symbol: string;
  animal: string;
  /** clases de color del elemento */
  edge: string;
  tint: string;
  ink: string;
  ambience: { level: 1 | 2 | 3; label: string };
  goodFor: string[];
  spaces: Space[];
};

const ic = 'w-5 h-5';

const FLOORS: Floor[] = [
  {
    n: 3, element: 'Aire', pillar: 'Investigación', room: 'Sala Colibrí',
    phrase: 'Las ideas no tienen límites; vuelan, despiertan preguntas y nos llevan a explorar nuevos mundos.',
    symbol: simboloAire, animal: colibri, edge: 'bg-aire', tint: 'bg-aire/15', ink: 'text-aire-ink',
    ambience: { level: 1, label: 'Silencio y concentración' },
    goodFor: ['Investigar con calma', 'Leer en silencio', 'Usar computadores'],
    spaces: [
      { name: 'Ciencias exactas y reserva científica', note: 'Colección especializada para consulta en sala.', icon: <BookMarked className={ic} /> },
      { name: 'Sala de cómputo', note: 'Equipos con software académico y bases de datos.', icon: <Monitor className={ic} /> },
      { name: 'Sala de vinilos y tocadiscos', note: 'Audición analógica con audífonos.', icon: <Music className={ic} /> },
      { name: 'Co-creación y juegos de mesa', note: 'Una pausa para pensar distinto, en grupo.', icon: <Puzzle className={ic} /> },
    ],
  },
  {
    n: 2, element: 'Agua', pillar: 'Creatividad', room: 'Sala ballena jorobada',
    phrase: 'Las ideas fluyen, se encuentran y se transforman cuando compartimos lo que sabemos.',
    symbol: simboloAgua, animal: ballena, edge: 'bg-agua', tint: 'bg-agua/10', ink: 'text-agua',
    ambience: { level: 2, label: 'Conversación en voz baja' },
    goodFor: ['Trabajar en grupo', 'Buscar en la estantería', 'Pedir ayuda para investigar'],
    spaces: [
      { name: 'Colección general', note: 'Estantería abierta: busca por piso y signatura.', icon: <Library className={ic} /> },
      { name: 'Mostrador de referencia', note: 'Bibliotecarios que te ayudan a encontrar fuentes.', icon: <Users className={ic} /> },
      { name: 'Sala de lectura creativa', note: 'Mesas amplias para leer, escribir y crear.', icon: <PenTool className={ic} /> },
      { name: 'Balcón panorámico y taller de diseño', note: 'Luz natural y espacio para prototipar.', icon: <Image className={ic} /> },
    ],
  },
  {
    n: 1, element: 'Tierra', pillar: 'Cultura', room: 'Raíces',
    phrase: 'El conocimiento echa raíces, se cultiva y crece con cada aprendizaje.',
    symbol: simboloTierra, animal: arbol, edge: 'bg-tierra', tint: 'bg-tierra/10', ink: 'text-tierra-ink',
    ambience: { level: 3, label: 'Encuentro y movimiento' },
    goodFor: ['Prestar y devolver', 'Ver exposiciones', 'Asistir a eventos'],
    spaces: [
      { name: 'Mostrador de circulación', note: 'Préstamo de libros y portátiles.', icon: <Laptop className={ic} /> },
      { name: 'Hall central de exposiciones', note: 'Muestras que cambian durante el semestre.', icon: <Image className={ic} /> },
      { name: 'Auditorio 1', note: 'Charlas, cineforos y conferencias.', icon: <Presentation className={ic} /> },
      { name: 'Espacio maker y terraza cultural', note: 'Hacer con las manos, al aire libre.', icon: <Hammer className={ic} /> },
      { name: 'Laboratorio de preservación', note: 'Cuidado y restauración de la colección.', icon: <Archive className={ic} /> },
    ],
  },
];

const AMBIENCE_ICON = { 1: VolumeX, 2: Volume1, 3: Volume2 } as const;

type ThisWeek = Partial<Record<Floor['n'], { id: number; title: string; when: string }>>;

export default function PisosExplorer({ today, eyebrow, thisWeek = {} }: { today?: string | null; eyebrow?: React.ReactNode; thisWeek?: ThisWeek }) {
  const [active, setActive] = React.useState<Floor['n']>(3);
  const floor = FLOORS.find((f) => f.n === active)!;
  const AmbienceIcon = AMBIENCE_ICON[floor.ambience.level];
  const happening = thisWeek[floor.n];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
      {/* Columna izquierda: relato + selector de pisos (corte del edificio) */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        {eyebrow}
        <h2 className="section-title -mt-6 lg:!text-[44px]">Explora la biblioteca <span className="text-agua">por pisos</span></h2>
        <p className="text-base leading-[1.4] text-brand-gray/80">
          Tres pisos, tres elementos. Elige uno para ver qué encuentras ahí y cómo se vive.
        </p>

        <div className="relative pl-4" role="tablist" aria-label="Pisos de la biblioteca">
          {/* Fuego: atraviesa los tres pisos */}
          <span className="absolute left-0 top-0 bottom-0 w-[3px] bg-fuego" aria-hidden="true" />
          <div className="flex flex-col sm:flex-row lg:flex-col gap-2">
            {FLOORS.map((f) => {
              const on = f.n === active;
              return (
                <button
                  key={f.n}
                  type="button"
                  role="tab"
                  id={`piso-tab-${f.n}`}
                  aria-selected={on}
                  aria-controls="piso-panel"
                  onClick={() => setActive(f.n)}
                  className={`group relative flex-1 min-w-0 flex items-center gap-2.5 lg:gap-4 text-left border px-3 lg:px-5 py-3 lg:py-4 cursor-pointer transition-colors ${
                    on ? 'bg-brand-gray text-white border-brand-gray' : 'bg-white text-brand-gray border-brand-border hover:border-brand-gray'
                  }`}
                >
                  <span className={`absolute left-0 inset-y-0 w-1 ${f.edge}`} aria-hidden="true" />
                  <span className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-none tabular-nums">{f.n}</span>
                  <span className="flex flex-col min-w-0">
                    <span className={`text-[11px] lg:text-xs ${on ? 'text-white/60' : 'text-brand-muted'}`}>{f.element}</span>
                    <span className="block text-base sm:text-sm lg:text-lg font-bold leading-tight truncate">{f.pillar}</span>
                  </span>
                  <img src={f.symbol} alt="" className={`hidden lg:block ml-auto w-7 h-7 ${on ? 'brightness-[1.6]' : ''}`} />
                </button>
              );
            })}
          </div>
        </div>

        <div className="hidden lg:flex flex-col gap-4 mt-auto">
          {today !== undefined && (
            <span className="inline-flex items-center gap-2 text-sm text-brand-gray">
              <Clock className="w-4 h-4 text-brand-muted" />
              {today ? <>Abierto hoy, {today}</> : 'Hoy cerrado'}
            </span>
          )}
          <Link to="/la-biblioteca" className="wireframe-button-primary self-start !bg-black hover:!bg-agua">Conoce la biblioteca</Link>
        </div>
      </div>

      {/* Columna derecha: el piso abierto */}
      <div className="lg:col-span-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={floor.n}
            id="piso-panel"
            role="tabpanel"
            aria-labelledby={`piso-tab-${floor.n}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="border border-brand-border bg-white"
          >
            {/* Cabecera del piso */}
            <div className={`relative overflow-hidden ${floor.tint} px-6 md:px-10 pt-8 pb-8 md:pb-10`}>
              <span className={`absolute top-0 inset-x-0 h-1 ${floor.edge}`} aria-hidden="true" />
              <img src={floor.animal} alt="" className="absolute right-2 md:right-8 bottom-0 h-[85%] max-h-[220px] w-auto opacity-30 pointer-events-none" />
              <div className="relative max-w-lg flex flex-col gap-3">
                <span className="flex items-center gap-2 text-sm text-brand-gray">
                  <img src={floor.symbol} alt="" className="w-5 h-5" />
                  Piso {floor.n} · {floor.element} · {floor.room}
                </span>
                <h3 className="text-3xl md:text-[40px] font-bold leading-[1.1] text-brand-gray">{floor.pillar}</h3>
                <p className="text-base md:text-lg font-extralight leading-[1.35] text-brand-gray">{floor.phrase}</p>
              </div>
            </div>

            {/* Ambiente + para qué venir */}
            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,auto)_minmax(0,1fr)] gap-4 md:gap-8 px-6 md:px-10 py-5 border-b border-brand-border">
              <div className="flex items-center gap-3">
                <AmbienceIcon className={`w-5 h-5 ${floor.ink}`} />
                <span className="flex flex-col">
                  <span className="text-xs text-brand-muted">Ambiente</span>
                  <span className="text-sm font-bold text-brand-gray whitespace-nowrap">{floor.ambience.label}</span>
                </span>
                <span className="flex items-end gap-0.5 ml-1" aria-hidden="true">
                  {[1, 2, 3].map((l) => (
                    <span key={l} className={`w-1.5 ${l <= floor.ambience.level ? floor.edge : 'bg-brand-border'}`} style={{ height: 6 + l * 4 }} />
                  ))}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-brand-muted mr-1">Ven a</span>
                {floor.goodFor.map((g) => (
                  <span key={g} className="chip bg-brand-light border border-brand-border text-brand-gray">{g.toLowerCase()}</span>
                ))}
              </div>
            </div>

            {/* Esta semana aquí: une el piso con la agenda */}
            {happening && (
              <Link to={`/agenda/evento/${happening.id}`} className={`group flex items-center gap-4 px-6 md:px-10 py-4 border-b border-brand-border hover:bg-brand-light transition-colors`}>
                <CalendarDays className={`w-5 h-5 shrink-0 ${floor.ink}`} />
                <span className="flex flex-col min-w-0">
                  <span className="text-xs text-brand-muted">Esta semana aquí · {happening.when}</span>
                  <span className="text-sm md:text-base font-bold text-brand-gray group-hover:text-brand-blue transition-colors">{happening.title}</span>
                </span>
                <ArrowRight className="w-4 h-4 ml-auto shrink-0 text-brand-gray group-hover:translate-x-0.5 transition-transform" />
              </Link>
            )}

            {/* Qué hay en el piso */}
            <div className="px-6 md:px-10 py-6 md:py-8">
              <p className="text-xs text-brand-muted mb-4">Qué encuentras en este piso</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                {floor.spaces.map((s) => (
                  <li key={s.name} className="flex gap-4">
                    <span className={`w-10 h-10 shrink-0 flex items-center justify-center ${floor.tint} text-brand-gray`}>{s.icon}</span>
                    <span className="flex flex-col gap-0.5">
                      <span className="text-base font-bold leading-[1.25] text-brand-gray">{s.name}</span>
                      <span className="text-sm leading-[1.35] text-brand-gray/70">{s.note}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Piso de arriba / abajo */}
            <div className="flex items-center justify-between gap-4 px-6 md:px-10 py-4 border-t border-brand-border text-sm">
              {floor.n < 3 ? (
                <button type="button" onClick={() => setActive((floor.n + 1) as Floor['n'])} className="inline-flex items-center gap-1 font-bold text-brand-gray hover:text-agua cursor-pointer">
                  ↑ Sube al piso {floor.n + 1}
                </button>
              ) : <span />}
              {floor.n > 1 ? (
                <button type="button" onClick={() => setActive((floor.n - 1) as Floor['n'])} className="inline-flex items-center gap-1 font-bold text-brand-gray hover:text-agua cursor-pointer">
                  Baja al piso {floor.n - 1} ↓
                </button>
              ) : <span />}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="lg:hidden flex flex-col sm:flex-row sm:items-center gap-4 mt-6">
          <Link to="/la-biblioteca" className="wireframe-button-primary self-start !bg-black hover:!bg-agua">
            Conoce la biblioteca <ArrowRight className="w-4 h-4" />
          </Link>
          {today !== undefined && (
            <span className="inline-flex items-center gap-2 text-sm text-brand-gray">
              <Clock className="w-4 h-4 text-brand-muted" />
              {today ? <>Abierto hoy, {today}</> : 'Hoy cerrado'}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
