import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight, ArrowUp, ArrowDown, ChevronLeft, ChevronRight, Clock, Monitor, Music, BookMarked, Library, Users,
  Newspaper, Laptop, Building2, Volume1, Volume2, VolumeX, DoorOpen, Briefcase, FlaskConical,
  Database, Video, BookOpen,
} from 'lucide-react';

import simboloAire from '../assets/territorio/simbolo-aire.svg';
import simboloAgua from '../assets/territorio/simbolo-agua.svg';
import simboloTierra from '../assets/territorio/simbolo-tierra.svg';
import simboloFuego from '../assets/territorio/simbolo-fuego.svg';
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
  /** Foto real del piso (opcional). Si existe, va de fondo y el animal queda encima como sello. */
  foto?: string;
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
    symbol: simboloAire, animal: colibri, edge: 'bg-[#E4EB60]', illus: 'bg-[#E4EB60]', art: colibriAzul, chip: 'bg-[#E4EB60] text-aire-deep', ink: 'text-aire-ink',
    ambience: { level: 1, label: 'Silencio y concentración', short: 'Silencio' },
    spaces: [
      { name: 'Sala de música', note: 'Espacio dedicado a la escucha musical y colección sonora.', icon: <Music className={ic} />, path: '/tocadiscos', tag: 'música y vinilos' },
      { name: 'Puestos de atención de bases de datos', note: 'Orientación personalizada para búsquedas en bases de datos.', icon: <Database className={ic} />, path: '/bases-de-datos', tag: 'atención especializada' },
      { name: 'Colección de libros', note: 'Colección general, partituras, periódicos y revistas.', icon: <BookMarked className={ic} />, path: '/catalogo-publico', tag: 'general, partituras y prensa' },
      { name: 'Salas de estudio', note: 'Espacios para estudio y concentración.', icon: <DoorOpen className={ic} />, path: '/reserva-de-salas', tag: 'reserva de salas' },
      { name: 'Salas de video', note: 'Salas equipadas para consulta y proyección audiovisual.', icon: <Video className={ic} />, path: '/repositorio-audiovisual', tag: 'audiovisual' },
    ],
  },
  {
    n: 2, element: 'Agua', pillar: 'Creatividad', room: 'Sala Ballena Jorobada',
    phrase: 'Las ideas fluyen, se encuentran y se transforman cuando compartimos lo que sabemos.',
    symbol: simboloAgua, animal: ballena, edge: 'bg-agua', illus: 'bg-agua', art: ballenaBlanca, chip: 'bg-agua text-white', ink: 'text-agua',
    ambience: { level: 2, label: 'Conversación en voz baja', short: 'Voz baja' },
    spaces: [
      { name: 'Puesto de préstamo y devolución', note: 'Préstamo y devolución de libros, equipos de cómputo y diademas.', icon: <Laptop className={ic} />, path: '/prestamo-de-material-impreso', tag: 'libros, equipos y diademas' },
      { name: 'Sala de profes (La Idea)', note: 'Espacio dedicado para docentes en el segundo piso.', icon: <Users className={ic} />, tag: 'docentes' },
      { name: 'Sala de cómputo (Sala General)', note: 'Equipos de cómputo de uso general para estudio y trabajo.', icon: <Monitor className={ic} />, path: '/prestamo-de-recursos-moviles', tag: 'sala general' },
      { name: 'Salas de estudio', note: 'Salas disponibles para estudio individual y grupal.', icon: <DoorOpen className={ic} />, path: '/reserva-de-salas', tag: 'reserva de salas' },
      { name: 'Colección de libros', note: 'Estantería abierta con colección general y literatura.', icon: <Library className={ic} />, path: '/catalogo-publico', tag: 'general y literatura' },
      { name: 'Laboratorio United Way', note: 'Espacio de innovación y trabajo colaborativo.', icon: <FlaskConical className={ic} />, tag: 'laboratorio' },
    ],
  },
  {
    n: 1, element: 'Tierra', pillar: 'Cultura', room: 'Raíces',
    phrase: 'El conocimiento echa raíces, se cultiva y crece con cada aprendizaje.',
    symbol: simboloTierra, animal: arbol, edge: 'bg-tierra', illus: 'bg-tierra', art: arbolBlanco, chip: 'bg-tierra text-brand-gray', ink: 'text-tierra-ink',
    ambience: { level: 3, label: 'Encuentro y movimiento', short: 'Encuentro' },
    spaces: [
      { name: 'Sala Oasis', note: 'Sala de estudio más individual para concentrarte.', icon: <BookOpen className={ic} />, path: '/reserva-de-salas', tag: 'estudio individual' },
      { name: 'Sala Patrimonial', note: 'Conserva los periódicos históricos de Diarios de Occidente.', icon: <Newspaper className={ic} />, path: '/catalogo-publico', tag: 'Diarios de Occidente' },
      { name: 'Hall de biblioteca', note: 'Punto de encuentro y acceso principal en el primer piso.', icon: <Building2 className={ic} />, path: '/agenda', tag: 'encuentro y muestras' },
      { name: 'Sala de profes (El Encuentro)', note: 'Espacio dedicado para docentes en el primer piso.', icon: <Users className={ic} />, tag: 'docentes' },
      { name: 'Salas de estudio', note: 'Espacios para estudio y trabajo académico.', icon: <DoorOpen className={ic} />, path: '/reserva-de-salas', tag: 'reserva de salas' },
      { name: 'Oficinas administrativas de biblioteca', note: 'Dirección y gestión administrativa de la Biblioteca.', icon: <Briefcase className={ic} />, path: '/contacto', tag: 'administración' },
    ],
  },
];

/** "¿Qué quieres hacer?": cada intención abre su piso y resalta el espacio que sirve. */
const INTENTS: { label: string; floor: Floor['n']; space: string }[] = [
  { label: 'Estudiar individualmente', floor: 1, space: 'Sala Oasis' },
  { label: 'Consultar Diarios de Occidente', floor: 1, space: 'Sala Patrimonial' },
  { label: 'Prestar libros, equipos o diademas', floor: 2, space: 'Puesto de préstamo y devolución' },
  { label: 'Usar la sala de cómputo', floor: 2, space: 'Sala de cómputo (Sala General)' },
  { label: 'Reservar una sala de estudio', floor: 2, space: 'Salas de estudio' },
  { label: 'Consultar bases de datos', floor: 3, space: 'Puestos de atención de bases de datos' },
  { label: 'Escuchar música', floor: 3, space: 'Sala de música' },
  { label: 'Usar salas de video', floor: 3, space: 'Salas de video' },
];

const AMBIENCE_ICON = { 1: VolumeX, 2: Volume1, 3: Volume2 } as const;

export default function PisosExplorer({ today, eyebrow }: { today?: string | null; eyebrow?: React.ReactNode }) {
  const [active, setActiveFloor] = React.useState<Floor['n']>(3);
  const [intent, setIntent] = React.useState<(typeof INTENTS)[number] | null>(null);
  const intentsRef = React.useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = React.useState(false);
  const [canRight, setCanRight] = React.useState(false);

  const updateScrollState = React.useCallback(() => {
    const el = intentsRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 2);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
  }, []);

  React.useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState]);

  const slideIntents = (dir: 'left' | 'right') => {
    const el = intentsRef.current;
    if (!el) return;
    const delta = dir === 'left' ? -Math.max(240, el.clientWidth * 0.6) : Math.max(240, el.clientWidth * 0.6);
    el.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const setActive = (n: Floor['n']) => { setActiveFloor(n); setIntent(null); };
  const chooseIntent = (it: (typeof INTENTS)[number], e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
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

      {/* Slider horizontal de una sola línea para intenciones */}
      <div className="mb-8 pb-6 border-b border-brand-border">
        <div className="flex items-center justify-between gap-4 mb-3">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-muted">
            ¿Qué quieres hacer?
          </p>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => slideIntents('left')}
              disabled={!canLeft}
              aria-label="Opciones anteriores"
              className="w-8 h-8 border border-brand-border bg-white text-brand-gray hover:border-black hover:bg-black hover:text-white disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => slideIntents('right')}
              disabled={!canRight}
              aria-label="Siguientes opciones"
              className="w-8 h-8 border border-brand-border bg-white text-brand-gray hover:border-black hover:bg-black hover:text-white disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="relative">
          <div
            ref={intentsRef}
            onScroll={updateScrollState}
            className="flex flex-nowrap items-center gap-2 overflow-x-auto scroll-smooth -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
                  onClick={(e) => chooseIntent(it, e)}
                  className={`shrink-0 whitespace-nowrap h-9 px-3.5 text-sm font-bold border transition-colors cursor-pointer ${
                    on
                      ? 'bg-black text-white border-black'
                      : 'bg-white text-brand-gray border-brand-border hover:border-black'
                  }`}
                >
                  {it.label}
                </button>
              );
            })}
          </div>
          {canRight && (
            <div
              className="hidden sm:block pointer-events-none absolute top-0 right-0 bottom-1 w-10 bg-gradient-to-l from-brand-light to-transparent"
              aria-hidden="true"
            />
          )}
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
                    className={`group relative min-w-0 overflow-hidden flex flex-col lg:flex-row items-start lg:items-center gap-1.5 lg:gap-4 text-left border px-3 lg:px-5 py-3.5 lg:py-4 cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      on
                        ? 'bg-black text-white border-black'
                        : 'bg-white text-brand-gray border-brand-border hover:border-black'
                    }`}
                  >
                    <span className={`absolute left-0 inset-y-0 w-1 ${f.edge} transition-opacity duration-300`} aria-hidden="true" />
                    <span className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-none tabular-nums">
                      {f.n}
                    </span>
                    <span className="flex flex-col min-w-0 gap-0.5">
                      <span className="block text-sm lg:text-lg font-bold leading-tight truncate">
                        {f.pillar}
                      </span>
                      <span className={`hidden lg:block text-xs truncate transition-colors duration-300 ${on ? 'text-white/75' : 'text-brand-gray/65'}`}>
                        {f.room}
                      </span>
                    </span>
                    <img
                      src={f.symbol}
                      alt=""
                      className={`hidden lg:block ml-auto w-7 h-7 shrink-0 transition-all duration-300 ${on ? 'brightness-[1.6]' : ''}`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
          {/* La línea naranja necesita nombre: es el cuarto elemento, el que cruza los tres pisos */}
          <p className="flex items-start gap-2 mt-3 pl-4 text-sm text-brand-gray/80 leading-snug">
            <img src={simboloFuego} alt="" className="w-4 h-4 mt-0.5 shrink-0" />
            <span><span className="font-bold text-brand-gray">Encuentros · Fuego</span> recorre los tres pisos: la agenda, los clubes y la gente que hace la biblioteca.</span>
          </p>
        </div>

        {/* Columna derecha: ficha del piso activo */}
        <div className="lg:col-span-8 flex min-h-[750px] md:min-h-[670px] lg:min-h-[650px]">
          <div
            id="piso-panel"
            role="tabpanel"
            aria-labelledby={`piso-tab-${floor.n}`}
            className="relative w-full min-h-[750px] md:min-h-[670px] lg:min-h-[650px] flex flex-col overflow-hidden border border-brand-gray/15 bg-white shadow-card"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={floor.n}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 md:grid-cols-12 flex-1 w-full bg-white"
              >
                {/* Panel visual del elemento */}
                <div
                  className={`relative md:col-span-4 min-h-[220px] md:min-h-full p-5 flex flex-col justify-between overflow-hidden ${floor.illus}`}
                >
                  {floor.foto && (
                    <>
                      <img src={floor.foto} alt={`${floor.room}, piso ${floor.n}`} className="absolute inset-0 w-full h-full object-cover" />
                      <span className={`absolute inset-0 ${floor.illus} opacity-40 mix-blend-multiply`} aria-hidden="true" />
                    </>
                  )}
                  <div className="relative z-10 flex items-center justify-end gap-2">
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
                    <span className="font-mono uppercase tracking-wider text-xs text-brand-muted shrink-0">
                      {floor.element}
                    </span>
                  </div>
                </div>

                {/* Contenido y espacios del piso */}
                <div className="md:col-span-8 bg-white px-6 md:px-8 py-6 md:py-7 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`px-2.5 py-1 ${floor.chip} font-mono text-xs font-bold uppercase tracking-[0.18em]`}
                      >
                        Piso {floor.n}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-gray/75">
                        <AmbienceIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                        {floor.ambience.label}
                      </span>
                    </div>

                    <h3 className="mt-4 text-3xl md:text-[38px] font-bold leading-[1.1] tracking-tight text-brand-gray">
                      {floor.pillar}
                    </h3>
                    <p className="mt-2.5 text-sm text-brand-gray/75 leading-relaxed border-l-2 border-brand-border pl-3">
                      {floor.phrase}
                    </p>

                    <div className="mt-5 pt-5 border-t border-brand-gray/15">
                      {intent && (
                        <p className={`text-sm font-bold mb-3 ${floor.ink}`}>
                          Para «{intent.label.toLowerCase()}»: {intent.space}.
                        </p>
                      )}
                      <p className={`font-mono text-xs font-bold uppercase tracking-[0.2em] mb-2 ${floor.ink}`}>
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
                          const cls = `group/sp flex items-center gap-3 py-2 border-b border-brand-gray/10`;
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
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
