import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight, ArrowUp, ArrowDown, Clock, Monitor, Music, Puzzle, BookMarked, Library, Users, PenTool,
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
/* Cada piso se abre aquí mismo: qué hay y su ambiente.                */
/* ------------------------------------------------------------------ */

type Space = { name: string; note: string; icon: React.ReactNode; path?: string };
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
  spaces: Space[];
};

const ic = 'w-5 h-5';

const FLOORS: Floor[] = [
  {
    n: 3, element: 'Aire', pillar: 'Investigación', room: 'Sala Colibrí',
    phrase: 'Las ideas no tienen límites; vuelan, despiertan preguntas y nos llevan a explorar nuevos mundos.',
    symbol: simboloAire, animal: colibri, edge: 'bg-aire', tint: 'bg-aire/15', ink: 'text-aire-ink',
    ambience: { level: 1, label: 'Silencio y concentración' },
    spaces: [
      { name: 'Ciencias exactas y reserva científica', note: 'Colección especializada para consulta en sala.', icon: <BookMarked className={ic} />, path: '/catalogo-publico' },
      { name: 'Sala de cómputo', note: 'Equipos con software académico y bases de datos.', icon: <Monitor className={ic} />, path: '/prestamo-de-recursos-moviles' },
      { name: 'Sala de vinilos y tocadiscos', note: 'Audición analógica con audífonos.', icon: <Music className={ic} />, path: '/tocadiscos' },
      { name: 'Co-creación y juegos de mesa', note: 'Una pausa para pensar distinto, en grupo.', icon: <Puzzle className={ic} />, path: '/reserva-de-salas' },
    ],
  },
  {
    n: 2, element: 'Agua', pillar: 'Creatividad', room: 'Sala Ballena Jorobada',
    phrase: 'Las ideas fluyen, se encuentran y se transforman cuando compartimos lo que sabemos.',
    symbol: simboloAgua, animal: ballena, edge: 'bg-agua', tint: 'bg-agua/10', ink: 'text-agua',
    ambience: { level: 2, label: 'Conversación en voz baja' },
    spaces: [
      { name: 'Colección general', note: 'Estantería abierta: busca por piso y signatura.', icon: <Library className={ic} />, path: '/catalogo-publico' },
      { name: 'Mostrador de referencia', note: 'Bibliotecarios que te ayudan a encontrar fuentes.', icon: <Users className={ic} />, path: '/formacion-y-asesoria' },
      { name: 'Sala de lectura creativa', note: 'Mesas amplias para leer, escribir y crear.', icon: <PenTool className={ic} />, path: '/reserva-de-salas' },
      { name: 'Balcón panorámico', note: 'Luz natural y vista abierta al campus para leer o trabajar.', icon: <Image className={ic} /> },
    ],
  },
  {
    n: 1, element: 'Tierra', pillar: 'Cultura', room: 'Raíces',
    phrase: 'El conocimiento echa raíces, se cultiva y crece con cada aprendizaje.',
    symbol: simboloTierra, animal: arbol, edge: 'bg-tierra', tint: 'bg-tierra/10', ink: 'text-tierra-ink',
    ambience: { level: 3, label: 'Encuentro y movimiento' },
    spaces: [
      { name: 'Mostrador de circulación', note: 'Préstamo de libros y portátiles.', icon: <Laptop className={ic} />, path: '/prestamo-de-material-impreso' },
      { name: 'Hall central de exposiciones', note: 'Muestras que cambian durante el semestre.', icon: <Image className={ic} />, path: '/agenda' },
      { name: 'Auditorio 1', note: 'Charlas, cineforos y conferencias.', icon: <Presentation className={ic} />, path: '/agenda' },
      { name: 'Espacio maker y terraza cultural', note: 'Hacer con las manos, al aire libre.', icon: <Hammer className={ic} />, path: '/cultura-y-creatividad' },
      { name: 'Laboratorio de preservación', note: 'Cuidado y restauración de la colección.', icon: <Archive className={ic} /> },
    ],
  },
];

/** "¿Qué quieres hacer?": cada intención abre su piso y resalta el espacio que sirve. */
const INTENTS: { label: string; floor: Floor['n']; space: string }[] = [
  { label: 'Estudiar en silencio', floor: 3, space: 'Ciencias exactas y reserva científica' },
  { label: 'Usar un computador', floor: 3, space: 'Sala de cómputo' },
  { label: 'Escuchar vinilos', floor: 3, space: 'Sala de vinilos y tocadiscos' },
  { label: 'Trabajar en grupo', floor: 2, space: 'Sala de lectura creativa' },
  { label: 'Pedir ayuda para investigar', floor: 2, space: 'Mostrador de referencia' },
  { label: 'Prestar un libro', floor: 1, space: 'Mostrador de circulación' },
  { label: 'Ver una exposición', floor: 1, space: 'Hall central de exposiciones' },
];

const AMBIENCE_ICON = { 1: VolumeX, 2: Volume1, 3: Volume2 } as const;

export default function PisosExplorer({ today, eyebrow }: { today?: string | null; eyebrow?: React.ReactNode }) {
  const [active, setActiveFloor] = React.useState<Floor['n']>(3);
  const [intent, setIntent] = React.useState<(typeof INTENTS)[number] | null>(null);
  const setActive = (n: Floor['n']) => { setActiveFloor(n); setIntent(null); };
  const chooseIntent = (it: (typeof INTENTS)[number]) => {
    if (intent?.label === it.label) { setIntent(null); return; }
    setActiveFloor(it.floor); setIntent(it);
  };
  const floor = FLOORS.find((f) => f.n === active)!;
  const nextFloor = FLOORS.find((f) => f.n === floor.n + 1);
  const prevFloor = FLOORS.find((f) => f.n === floor.n - 1);
  const AmbienceIcon = AMBIENCE_ICON[floor.ambience.level];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
      {/* Columna izquierda: relato + selector de pisos (corte del edificio) */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        {eyebrow}
        <h2 className="section-title -mt-6 lg:!text-[44px]">Explora la biblioteca <span className="text-agua">por pisos</span></h2>
        <p className="text-base leading-[1.45] text-brand-gray/80">
          Tres pisos, tres elementos. Dinos qué quieres hacer y te llevamos al piso indicado.
        </p>

        <div>
          <p className="text-sm font-bold text-brand-gray mb-2">¿Qué quieres hacer?</p>
          <div className="flex gap-2 overflow-x-auto lg:flex-wrap lg:overflow-visible -mx-4 px-4 lg:mx-0 lg:px-0 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="group" aria-label="Qué quieres hacer">
            {INTENTS.map((it) => {
              const on = intent?.label === it.label;
              return (
                <button
                  key={it.label}
                  type="button"
                  aria-pressed={on}
                  onClick={() => chooseIntent(it)}
                  className={`shrink-0 h-9 px-3 text-sm font-bold border transition-colors cursor-pointer ${on ? 'bg-brand-gray text-white border-brand-gray' : 'bg-white text-brand-gray border-brand-border hover:border-brand-gray'}`}
                >
                  {it.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative pl-4" role="tablist" aria-label="Pisos de la biblioteca">
          {/* Fuego: atraviesa los tres pisos */}
          <span className="absolute left-0 top-0 bottom-0 w-[3px] bg-fuego" aria-hidden="true" />
          <div className="grid grid-cols-3 lg:grid-cols-1 gap-2">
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
                  className={`group relative min-w-0 flex flex-col lg:flex-row items-start lg:items-center gap-1 lg:gap-4 text-left border px-3 lg:px-5 py-3 lg:py-4 cursor-pointer transition-colors ${
                    on ? 'bg-brand-gray text-white border-brand-gray' : 'bg-white text-brand-gray border-brand-border hover:border-brand-gray'
                  }`}
                >
                  <span className={`absolute left-0 inset-y-0 w-1 ${f.edge}`} aria-hidden="true" />
                  <span className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-none tabular-nums">{f.n}</span>
                  <span className="flex flex-col min-w-0">
                    <span className={`text-xs ${on ? 'text-white/65' : 'text-brand-muted'}`}>{f.element}</span>
                    <span className="block text-sm lg:text-lg font-bold leading-tight truncate">{f.pillar}</span>
                  </span>
                  <img src={f.symbol} alt="" className={`hidden lg:block ml-auto w-7 h-7 ${on ? 'brightness-[1.6]' : ''}`} />
                </button>
              );
            })}
          </div>
        </div>

        <div className="hidden lg:flex flex-col gap-4 pt-2">
          {today !== undefined && (
            <span className="inline-flex items-center gap-2 text-sm text-brand-gray">
              <Clock className="w-4 h-4 text-brand-muted" />
              {today ? <>Abierto hoy, {today}</> : 'Hoy cerrado'}
            </span>
          )}
          <Link to="/la-biblioteca" className="wireframe-button-primary self-start !bg-black hover:!bg-agua">
            Conoce la biblioteca <ArrowRight className="w-4 h-4" />
          </Link>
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
            className="border border-brand-border bg-white shadow-card"
          >
            {/* Cabecera del piso */}
            <div className={`relative overflow-hidden ${floor.tint} px-5 md:px-10 pt-6 md:pt-8 pb-6 md:pb-10`}>
              <span className={`absolute top-0 inset-x-0 h-1 ${floor.edge}`} aria-hidden="true" />
              <img src={floor.animal} alt="" className="absolute right-3 md:right-8 bottom-1 h-[82%] max-h-[205px] w-auto opacity-25 pointer-events-none select-none" />
              <div className="relative max-w-xl md:pr-28 flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <img src={floor.symbol} alt="" className="w-5 h-5" />
                  <span className={`font-bold uppercase tracking-wider ${floor.ink}`}>
                    Piso {floor.n} · {floor.element}
                  </span>
                  <span className="text-brand-muted" aria-hidden="true">·</span>
                  <span className="font-semibold text-brand-gray">{floor.room}</span>
                </div>
                <h3 className="text-2xl md:text-[42px] font-bold leading-[1.1] tracking-tight text-brand-gray">{floor.pillar}</h3>
                <p className="hidden sm:block text-base md:text-lg font-normal leading-[1.45] text-brand-gray/85">{floor.phrase}</p>
              </div>
            </div>

            {/* Ambiente y resumen de espacios */}
            <div className="flex flex-wrap items-center justify-between gap-4 px-5 md:px-10 py-3 md:py-4 border-y border-brand-border bg-white">
              <div className="flex items-center gap-3">
                <AmbienceIcon className={`w-5 h-5 ${floor.ink}`} />
                <span className="flex flex-col">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-brand-muted">Ambiente</span>
                  <span className="text-sm font-bold text-brand-gray">{floor.ambience.label}</span>
                </span>
                <span className="flex items-end gap-0.5 ml-1" aria-hidden="true">
                  {[1, 2, 3].map((l) => (
                    <span key={l} className={`w-1.5 ${l <= floor.ambience.level ? floor.edge : 'bg-brand-border'}`} style={{ height: 6 + l * 4 }} />
                  ))}
                </span>
              </div>
              <span className="hidden sm:inline text-xs font-bold uppercase tracking-wider text-brand-muted">
                {floor.spaces.length} espacios en este piso
              </span>
            </div>

            {/* Qué hay en el piso */}
            <div className="px-5 md:px-10 py-5 md:py-8">
              {intent && (
                <p className={`text-sm font-bold mb-4 ${floor.ink}`}>Para «{intent.label.toLowerCase()}», ve al piso {floor.n}: {intent.space}.</p>
              )}
              <p className="text-xs font-bold uppercase tracking-wider text-brand-muted mb-4">Qué encuentras en este piso</p>
              <ul className="grid grid-cols-2 gap-2 sm:gap-4">
                {floor.spaces.map((s, idx) => {
                  const hit = intent?.space === s.name;
                  const body = (
                    <>
                      <span className={`w-9 h-9 sm:w-10 sm:h-10 shrink-0 flex items-center justify-center ${floor.tint} ${floor.ink}`}>{s.icon}</span>
                      <span className="flex flex-col gap-0.5 min-w-0">
                        <span className="text-sm sm:text-base font-bold leading-[1.25] text-brand-gray">{s.name}</span>
                        <span className="hidden sm:block text-sm leading-[1.4] text-brand-gray/75">{s.note}</span>
                        {s.path && <span className="text-xs sm:text-sm font-bold text-brand-blue inline-flex items-center gap-1 mt-0.5">Ver <ArrowRight className="w-3.5 h-3.5 group-hover/sp:translate-x-0.5 transition-transform" /></span>}
                      </span>
                    </>
                  );
                  const cls = `group/sp flex flex-col sm:flex-row items-start gap-2 sm:gap-3.5 p-3 sm:p-3.5 border h-full transition-colors ${hit ? 'border-brand-gray bg-white ring-2 ring-offset-1 ring-brand-gray' : 'border-brand-border/80 bg-brand-light/40'} ${s.path ? 'hover:border-brand-gray' : ''}`;
                  return (
                    <li key={s.name} className={floor.spaces.length % 2 === 1 && idx === floor.spaces.length - 1 ? 'col-span-2' : ''}>
                      {s.path ? <Link to={s.path} className={cls}>{body}</Link> : <div className={cls}>{body}</div>}
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Piso de arriba / abajo */}
            <div className="flex items-center justify-between gap-4 px-6 md:px-10 py-4 border-t border-brand-border bg-brand-light/40 text-sm">
              {nextFloor ? (
                <button type="button" onClick={() => setActive(nextFloor.n)} className="inline-flex items-center gap-1.5 font-bold text-brand-gray hover:text-agua transition-colors cursor-pointer">
                  <ArrowUp className="w-4 h-4" /> Piso {nextFloor.n} · {nextFloor.pillar}
                </button>
              ) : <span />}
              {prevFloor ? (
                <button type="button" onClick={() => setActive(prevFloor.n)} className="inline-flex items-center gap-1.5 font-bold text-brand-gray hover:text-agua transition-colors cursor-pointer">
                  Piso {prevFloor.n} · {prevFloor.pillar} <ArrowDown className="w-4 h-4" />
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
