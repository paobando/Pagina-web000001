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
import colibriAzul from '../assets/territorio/colibri-azul.svg';
import ballenaBlanca from '../assets/territorio/ballena-blanca.svg';
import arbolBlanco from '../assets/territorio/arbol-blanco.svg';

/* ------------------------------------------------------------------ */
/* Explora la biblioteca por pisos                                     */
/* Cada piso se abre aquí mismo: qué hay y su ambiente.                */
/* ------------------------------------------------------------------ */

type Space = { name: string; note: string; icon: React.ReactNode; path?: string; /** valor corto a la derecha, estilo receta */ tag?: string };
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
  /** fondo saturado de la ilustración */
  illus: string;
  /** Ilustración recoloreada (blanco o azul) para contrastar sobre el color pleno del piso. */
  art: string;
  chip: string;
  ink: string;
  ambience: { level: 1 | 2 | 3; label: string; short: string };
  spaces: Space[];
};

const ic = 'w-5 h-5';

const FLOORS: Floor[] = [
  {
    n: 3, element: 'Aire', pillar: 'Conocimiento', room: 'Sala Colibrí',
    phrase: 'Las ideas no tienen límites; vuelan, despiertan preguntas y nos llevan a explorar nuevos mundos.',
    symbol: simboloAire, animal: colibri, edge: 'bg-aire', illus: 'bg-aire', art: colibriAzul, chip: 'bg-aire text-aire-deep', ink: 'text-aire-ink',
    ambience: { level: 1, label: 'Silencio y concentración', short: 'Silencio' },
    spaces: [
      { name: 'Ciencias exactas y reserva científica', note: 'Colección especializada para consulta en sala.', icon: <BookMarked className={ic} />, path: '/catalogo-publico', tag: 'consulta en sala' },
      { name: 'Sala de cómputo', note: 'Equipos con software académico y bases de datos.', icon: <Monitor className={ic} />, path: '/prestamo-de-recursos-moviles', tag: 'con software' },
      { name: 'Sala de vinilos y tocadiscos', note: 'Audición analógica con audífonos.', icon: <Music className={ic} />, path: '/tocadiscos', tag: 'con audífonos' },
      { name: 'Co-creación y juegos de mesa', note: 'Una pausa para pensar distinto, en grupo.', icon: <Puzzle className={ic} />, path: '/reserva-de-salas', tag: 'en grupo' },
    ],
  },
  {
    n: 2, element: 'Agua', pillar: 'Creatividad', room: 'Sala Ballena Jorobada',
    phrase: 'Las ideas fluyen, se encuentran y se transforman cuando compartimos lo que sabemos.',
    symbol: simboloAgua, animal: ballena, edge: 'bg-agua', illus: 'bg-agua', art: ballenaBlanca, chip: 'bg-agua text-white', ink: 'text-agua',
    ambience: { level: 2, label: 'Conversación en voz baja', short: 'Voz baja' },
    spaces: [
      { name: 'Colección general', note: 'Estantería abierta: busca por piso y signatura.', icon: <Library className={ic} />, path: '/catalogo-publico', tag: 'estantería abierta' },
      { name: 'Mostrador de referencia', note: 'Bibliotecarios que te ayudan a encontrar fuentes.', icon: <Users className={ic} />, path: '/formacion-y-asesoria', tag: 'te ayudamos' },
      { name: 'Sala de lectura creativa', note: 'Mesas amplias para leer, escribir y crear.', icon: <PenTool className={ic} />, path: '/reserva-de-salas', tag: 'mesas amplias' },
      { name: 'Balcón panorámico', note: 'Luz natural y vista abierta al campus para leer o trabajar.', icon: <Image className={ic} />, tag: 'luz natural' },
    ],
  },
  {
    n: 1, element: 'Tierra', pillar: 'Cultura', room: 'Raíces',
    phrase: 'El conocimiento echa raíces, se cultiva y crece con cada aprendizaje.',
    symbol: simboloTierra, animal: arbol, edge: 'bg-tierra', illus: 'bg-tierra', art: arbolBlanco, chip: 'bg-tierra text-brand-gray', ink: 'text-tierra-ink',
    ambience: { level: 3, label: 'Encuentro y movimiento', short: 'Encuentro' },
    spaces: [
      { name: 'Mostrador de circulación', note: 'Préstamo de libros y portátiles.', icon: <Laptop className={ic} />, path: '/prestamo-de-material-impreso', tag: 'libros y portátiles' },
      { name: 'Hall central de exposiciones', note: 'Muestras que cambian durante el semestre.', icon: <Image className={ic} />, path: '/agenda', tag: 'cambia cada semestre' },
      { name: 'Auditorio 1', note: 'Charlas, cineforos y conferencias.', icon: <Presentation className={ic} />, path: '/agenda', tag: 'charlas y cine' },
      { name: 'Espacio maker y terraza cultural', note: 'Hacer con las manos, al aire libre.', icon: <Hammer className={ic} />, path: '/cultura-y-creatividad', tag: 'al aire libre' },
      { name: 'Laboratorio de preservación', note: 'Cuidado y restauración de la colección.', icon: <Archive className={ic} />, tag: 'restauración' },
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
    <div className="max-w-7xl mx-auto px-4 md:px-8">
      {/* Cabecera de ancho completo alineada con el ritmo de la página */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          {eyebrow}
          <h2 className="section-title">
            Explora la biblioteca <span className="text-agua">por pisos</span>
          </h2>
          <p className="text-base leading-[1.45] text-brand-gray/80 mt-2 max-w-2xl">
            Tres pisos, tres elementos. Dinos qué quieres hacer o elige un nivel para ver sus espacios.
          </p>
        </div>

        <div className="shrink-0 flex flex-wrap items-center gap-5">
          {today !== undefined && (
            <span className="inline-flex items-center gap-2 text-sm text-brand-gray">
              <Clock className="w-4 h-4 text-brand-muted" />
              {today ? <>Abierto hoy, {today}</> : 'Hoy cerrado'}
            </span>
          )}
          <Link
            to="/la-biblioteca"
            className="inline-flex items-center gap-1 text-base text-black hover:text-brand-blue transition-colors"
          >
            Conoce la biblioteca <ArrowRight className="w-[18px] h-[18px]" />
          </Link>
        </div>
      </div>

      {/* Barra horizontal de intenciones: evita que los filtros se apilen en una columna angosta */}
      <div className="mb-8 pb-6 border-b border-brand-border">
        <p className="text-xs font-bold uppercase tracking-wider text-brand-muted mb-3">
          ¿Qué quieres hacer?
        </p>
        <div
          className="flex gap-2 overflow-x-auto sm:flex-wrap sm:overflow-visible -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="group"
          aria-label="Qué quieres hacer"
        >
          {INTENTS.map((it) => {
            const on = intent?.label === it.label;
            return (
              <button
                key={it.label}
                type="button"
                aria-pressed={on}
                onClick={() => chooseIntent(it)}
                className={`shrink-0 h-9 px-3.5 text-sm font-bold border transition-colors cursor-pointer ${
                  on
                    ? 'bg-brand-gray text-white border-brand-gray'
                    : 'bg-white text-brand-gray border-brand-border hover:border-brand-gray'
                }`}
              >
                {it.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Explorador en 12 columnas con altura equilibrada */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Columna izquierda: corte vertical del edificio (Piso 3 → 2 → 1) */}
        <div className="lg:col-span-4 flex flex-col">
          <div className="relative pl-4 flex-1 flex flex-col" role="tablist" aria-label="Pisos de la biblioteca">
            {/* Fuego: atraviesa los tres pisos */}
            <span className="absolute left-0 top-0 bottom-0 w-[3px] bg-fuego" aria-hidden="true" />
            <div className="grid grid-cols-3 lg:grid-cols-1 lg:grid-rows-3 gap-2.5 flex-1">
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
                    className={`group relative min-w-0 overflow-hidden flex flex-col lg:flex-row items-start lg:items-center gap-1.5 lg:gap-4 text-left border px-3 lg:px-5 py-3.5 lg:py-4 cursor-pointer transition-colors ${
                      on
                        ? 'bg-brand-gray text-white border-brand-gray'
                        : 'bg-white text-brand-gray border-brand-border hover:border-brand-gray'
                    }`}
                  >
                    <span className={`absolute left-0 inset-y-0 w-1 ${f.edge}`} aria-hidden="true" />
                    <span className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-none tabular-nums">
                      {f.n}
                    </span>
                    <span className="flex flex-col min-w-0 gap-0.5">
                      <span className={`text-xs ${on ? 'text-white/70' : 'text-brand-muted'}`}>
                        {f.element}
                        <span className="hidden lg:inline"> · {f.ambience.short}</span>
                      </span>
                      <span className="block text-sm lg:text-lg font-bold leading-tight truncate">
                        {f.pillar}
                      </span>
                      <span className={`hidden lg:block text-xs truncate ${on ? 'text-white/75' : 'text-brand-gray/65'}`}>
                        {f.room}
                      </span>
                    </span>
                    <img
                      src={f.symbol}
                      alt=""
                      className={`hidden lg:block ml-auto w-7 h-7 shrink-0 ${on ? 'brightness-[1.6]' : ''}`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Columna derecha: ficha del piso activo */}
        <div className="lg:col-span-8 flex min-h-[700px] md:min-h-[630px] lg:min-h-[600px]">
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
              className="w-full min-h-[700px] md:min-h-[630px] lg:min-h-[600px] flex flex-col overflow-hidden border border-brand-gray/15 bg-white shadow-card"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 flex-1">
                {/* Panel visual del elemento */}
                <div
                  className={`relative md:col-span-4 min-h-[220px] md:min-h-full p-5 flex flex-col justify-between overflow-hidden ${floor.illus}`}
                >
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 bg-white font-mono text-xs font-bold text-brand-gray tabular-nums">
                      0{floor.n}
                    </span>
                    <span className="w-9 h-9 bg-white flex items-center justify-center">
                      <img src={floor.symbol} alt="" className="w-5 h-5" />
                    </span>
                  </div>

                  <div className="relative z-10 flex-1 flex items-center justify-center py-4">
                    <img
                      src={floor.art}
                      alt=""
                      className="w-[74%] max-h-[180px] md:max-h-[220px] object-contain pointer-events-none select-none"
                    />
                  </div>

                  <div className="relative z-10 bg-white/95 px-3 py-2 flex items-center justify-between gap-2 text-xs text-brand-gray">
                    <span className="font-bold truncate">{floor.room}</span>
                    <span className="font-mono uppercase tracking-wider text-[11px] text-brand-muted shrink-0">
                      {floor.element}
                    </span>
                  </div>
                </div>

                {/* Contenido y espacios del piso */}
                <div className="md:col-span-8 bg-white px-6 md:px-8 py-6 md:py-7 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`px-2.5 py-1 ${floor.chip} font-mono text-[11px] font-bold uppercase tracking-[0.18em]`}
                      >
                        Piso {floor.n} · {floor.ambience.short}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-gray/75">
                        <AmbienceIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                        {floor.ambience.label}
                      </span>
                    </div>

                    <h3 className="mt-4 text-3xl md:text-[38px] font-bold leading-[1.1] tracking-tight text-brand-gray">
                      {floor.pillar}
                    </h3>
                    <p className="mt-2.5 text-sm text-brand-gray/75 leading-relaxed border-l-2 border-brand-border pl-3 md:min-h-[2.85rem]">
                      {floor.phrase}
                    </p>

                    <div className="mt-5 pt-5 border-t border-brand-gray/15">
                      {intent && (
                        <p className={`text-sm font-bold mb-3 ${floor.ink}`}>
                          Para «{intent.label.toLowerCase()}»: {intent.space}.
                        </p>
                      )}
                      <p className={`font-mono text-[11px] font-bold uppercase tracking-[0.2em] mb-2 ${floor.ink}`}>
                        Lo que encontrarás
                      </p>
                      <ul>
                        {floor.spaces.map((sp) => {
                          const hit = intent?.space === sp.name;
                          const row = (
                            <>
                              <span
                                className={`w-7 h-7 shrink-0 flex items-center justify-center transition-colors ${
                                  hit
                                    ? `${floor.chip}`
                                    : 'bg-brand-light text-brand-gray/70 group-hover/sp:text-brand-gray'
                                }`}
                                aria-hidden="true"
                              >
                                {sp.icon}
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className={`block text-sm md:text-[15px] leading-snug ${hit ? 'font-bold' : ''} text-brand-gray`}>
                                  {sp.name}
                                </span>
                                {hit && (
                                  <span className="block text-xs text-brand-gray/70 mt-0.5">
                                    {sp.note}
                                  </span>
                                )}
                              </span>
                              <span className="pl-2 shrink-0 font-mono text-xs text-brand-gray/70 text-right hidden sm:inline">
                                {sp.tag}
                              </span>
                              {sp.path ? (
                                <ArrowRight className="w-3.5 h-3.5 shrink-0 text-brand-gray/40 group-hover/sp:text-brand-gray group-hover/sp:translate-x-0.5 transition-all" />
                              ) : (
                                <span className="w-3.5 shrink-0" />
                              )}
                            </>
                          );
                          const cls = `group/sp flex items-center gap-3 py-2.5 border-b border-brand-gray/10`;
                          return (
                            <li key={sp.name}>
                              {sp.path ? (
                                <Link to={sp.path} className={cls}>
                                  {row}
                                </Link>
                              ) : (
                                <div className={cls}>{row}</div>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-brand-gray/15 flex items-center justify-between gap-4 text-sm">
                    {nextFloor ? (
                      <button
                        type="button"
                        onClick={() => setActive(nextFloor.n)}
                        className="inline-flex items-center gap-1.5 font-bold text-brand-gray hover:text-agua transition-colors cursor-pointer"
                      >
                        <ArrowUp className="w-4 h-4" /> Subir al piso {nextFloor.n}
                      </button>
                    ) : (
                      <span />
                    )}
                    {prevFloor ? (
                      <button
                        type="button"
                        onClick={() => setActive(prevFloor.n)}
                        className="inline-flex items-center gap-1.5 font-bold text-brand-gray hover:text-agua transition-colors cursor-pointer"
                      >
                        Bajar al piso {prevFloor.n} <ArrowDown className="w-4 h-4" />
                      </button>
                    ) : (
                      <span />
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
