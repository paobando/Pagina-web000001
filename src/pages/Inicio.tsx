import React from 'react';
import { Search, Book, Database, FileText, ArrowRight, Newspaper, GraduationCap, ChevronDown, DoorOpen, Laptop, ExternalLink, Quote, Music, CalendarDays, Film } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { SectionReveal } from '../components/UI';
import BookSlider, { BookCover, findBook } from '../components/BookSlider';
import PisosExplorer from '../components/PisosExplorer';
import { PanelSinEventos, PanelVacaciones } from '../components/SemanaSinEventos';
import { NOTICIAS, fechaNoticia } from '../constants/noticias';
import { abrirBusqueda, urlBusqueda, type FuenteBusqueda } from '../constants/enlaces';
import { type Pillar, WEEKDAYS, MONTHS, cap, daysFromNow, WEEK_EVENTS, WEEK_COUNT, SAMPLE_WEEK } from '../constants/agenda';
import { RUTA_HORARIO_VACACIONES, vacacionesEn } from '../constants/horario';

// Identidad "Biblioteca · Territorio de saberes" (trazos extraídos del documento de marca)
import ilustracionTerritorio from '../assets/territorio/territorio.svg';
import simboloTierra from '../assets/territorio/simbolo-tierra.svg';
import simboloFuego from '../assets/territorio/simbolo-fuego.svg';
import simboloAgua from '../assets/territorio/simbolo-agua.svg';
import simboloAire from '../assets/territorio/simbolo-aire.svg';

/* ------------------------------------------------------------------ */
/* Contenido curado de Inicio                                          */
/* Todo es editable a mano: cada `path` debe ser una ruta real de App. */
/* Regla: máximo 3 ítems por bloque curado para no saturar.           */
/* ------------------------------------------------------------------ */


/* Recomendados de la semana: se mezclan con la agenda para que siempre haya algo que hacer,
   aunque no puedas ir a un evento. Máximo uno por tipo. Contenido de ejemplo con títulos reales. */
type RecoKind = 'ir' | 'leer' | 'ver' | 'escuchar' | 'articulo';
const RECO_FILTERS: { id: RecoKind | 'todo'; label: string }[] = [
  { id: 'todo', label: 'Todo' },
  { id: 'ir', label: 'Para ir' },
  { id: 'leer', label: 'Para leer' },
  { id: 'ver', label: 'Para ver' },
  { id: 'escuchar', label: 'Para escuchar' },
  { id: 'articulo', label: 'Para pensar' },
];
const RECO_LABEL: Record<RecoKind, string> = { ir: 'Evento', leer: 'Libro', ver: 'Película', escuchar: 'Vinilo', articulo: 'Artículo' };
const MOVIES = [
  {
    title: 'Los viajes del viento',
    meta: 'Ciro Guerra · 2009',
    note: 'Recomienda el Club de cine · disponible en Salas de video (Piso 3).',
    path: 'https://www.youtube.com/watch?v=8vr5lVGCpj0',
    accent: '#2B5B84',
  },
  {
    title: 'El abrazo de la serpiente',
    meta: 'Ciro Guerra · 2015 · Cineforo esta semana',
    note: 'Proyección y conversatorio en Piso 3 · Salas de video.',
    path: '/agenda/evento/8',
    accent: '#1F7A45',
  },
  {
    title: 'La estrategia del caracol',
    meta: 'Sergio Cabrera · 1993',
    note: 'Clásico del cine colombiano para ver en sala con tus compañeros.',
    path: '/repositorio-audiovisual',
    accent: '#B83A10',
  },
];
const MUSIC = {
  title: 'Cielo de tambores', artist: 'Grupo Niche · 1990', by: 'Recomienda Camila, sala de vinilos',
  note: 'Salsa caleña para estudiar con ritmo. Pídelo en el tocadiscos del piso 3.', path: 'https://open.spotify.com/intl-es/track/7d96r6zJJVM6eMeioysMq0?si=0597ad231df14422', color: '#B83A10',
};
const ARTICLE = {
  title: 'Estudios Gerenciales: el número más reciente', source: 'Revista de la Universidad Icesi · acceso abierto', by: 'Recomienda el equipo de investigación',
  note: 'Investigación en gestión y economía hecha aquí, para leer en línea en 10 minutos.', path: 'https://www.icesi.edu.co/revistas/index.php/estudios_gerenciales/es/issue/archive',
};

/** Con el edificio cerrado solo se recomienda lo que se puede abrir desde casa (recursos reales de la Biblioteca). */
const DESDE_CASA: { kind: RecoKind; tipo?: string; title: string; meta: string; note: string; path: string; bar: string; color: string }[] = [
  { kind: 'escuchar', tipo: 'Conciertos', title: 'Medici.tv', meta: 'Música clásica, ópera y danza en video', note: 'Entra por Bases de datos con tu usuario.', path: '/noticia/2', bar: 'bg-tierra', color: '#1F7A45' },
  { kind: 'ver', title: MOVIES[0].title, meta: MOVIES[0].meta, note: 'Recomienda el Club de cine · en YouTube', path: MOVIES[0].path, bar: 'bg-[#B4B8F0]', color: MOVIES[0].accent },
  { kind: 'articulo', title: ARTICLE.title, meta: ARTICLE.source, note: ARTICLE.by, path: ARTICLE.path, bar: 'bg-brand-yellow', color: '#27272A' },
  { kind: 'escuchar', tipo: 'Música', title: MUSIC.title, meta: MUSIC.artist, note: 'En Spotify', path: MUSIC.path, bar: 'bg-tierra', color: MUSIC.color },
  { kind: 'articulo', tipo: 'Tendencias', title: 'WGSN: las tendencias del consumo', meta: 'Diseño, mercadeo, comunicación e innovación', note: 'Entra por Bases de datos con tu usuario.', path: '/noticia/1', bar: 'bg-brand-yellow', color: '#27272A' },
];
const RECO_ICON = { ir: CalendarDays, leer: Book, ver: Film, escuchar: Music, articulo: FileText };

/** Cada pilar vive en un piso; su color viene del elemento de ese piso. */
const PILLARS: Record<Pillar, { label: string; bar: string; dot: string; chipDark: string; symbol: string }> = {
  investigacion: { label: 'Conocimiento', bar: 'bg-aire', dot: 'bg-aire ring-1 ring-black/20', chipDark: 'bg-aire/15 text-aire', symbol: simboloAire },
  creatividad: { label: 'Creatividad', bar: 'bg-agua', dot: 'bg-agua', chipDark: 'bg-agua/30 text-[#B4B8F0]', symbol: simboloAgua },
  cultura: { label: 'Cultura', bar: 'bg-tierra', dot: 'bg-tierra', chipDark: 'bg-tierra/15 text-tierra', symbol: simboloTierra },
};

/** Variantes luminosas de cada piso sobre el fondo azul institucional (#5454E9). */
const FLOOR_BAR_ON_BLUE: Record<Pillar, string> = {
  investigacion: 'bg-brand-yellow',
  creatividad: 'bg-[#B4B8F0]',
  cultura: 'bg-tierra',
};

// 02 · Lee, consulta y toma prestado: cuadritos cortos al estilo LAPL (ícono + 1–2 palabras).
const BORROW_TILES: { label: string; path: string; externalUrl?: string; icon: React.ReactNode }[] = [
  { label: 'Catálogo', path: '/catalogo-publico', externalUrl: 'https://biblioteca2.icesi.edu.co/cgi-olib/', icon: <Book className="w-6 h-6" strokeWidth={1.5} /> },
  { label: 'Bases de datos', path: '/bases-de-datos', icon: <Database className="w-6 h-6" strokeWidth={1.5} /> },
  { label: 'Repositorio', path: '/repositorio-academico', icon: <FileText className="w-6 h-6" strokeWidth={1.5} /> },
  { label: 'Salas', path: '/reserva-de-salas', icon: <DoorOpen className="w-6 h-6" strokeWidth={1.5} /> },
  { label: 'Portátiles', path: '/prestamo-de-recursos-moviles', icon: <Laptop className="w-6 h-6" strokeWidth={1.5} /> },
  { label: 'Formación', path: '/formacion-y-asesoria', icon: <GraduationCap className="w-6 h-6" strokeWidth={1.5} /> },
];

const FEATURED_STORY = {
  description: 'Cada 15 días leemos y conversamos sobre autores de la región. No necesitas haber terminado el libro ni ser parte de Icesi.',
  quote: 'Llegué buscando un libro para una clase y me quedé por las conversaciones del jueves.',
  who: 'Valentina, estudiante de Diseño',
};

const NEWS_PILLAR: Record<string, Pillar | undefined> = { Recursos: 'investigacion', Cultura: 'cultura' };

/* ------------------------------------------------------------------ */
/* Piezas reutilizables                                                */
/* ------------------------------------------------------------------ */

/** Texto sobre el título (ExtraLight 24px) con el número de capítulo del recorrido. */
function Eyebrow({ n, children, dark = false, className = '' }: { n?: string; children: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <p className={`eyebrow ${dark ? 'text-white' : 'text-brand-gray'} ${className}`}>
      {n && <span className={`text-xs md:text-sm font-bold tabular-nums mr-2 align-middle ${dark ? 'text-brand-yellow' : 'text-brand-blue'}`}>{n}</span>}
      {children}
    </p>
  );
}

/** Una fila de recomendado: miniatura + tipo + título + quién lo recomienda. */
function RecoRow({ to, kind, tipo = RECO_LABEL[kind], title, meta, note, bar, children }: { to: string; kind: RecoKind; tipo?: string; title: string; meta: string; note: string; bar: string; children: React.ReactNode }) {
  const Icon = RECO_ICON[kind];
  const clase = 'group relative flex items-center gap-4 border border-white/25 hover:border-black hover:bg-black p-3.5 transition-colors';
  const contenido = (
    <>
      <span className={`absolute left-0 inset-y-0 w-1 ${bar}`} aria-hidden="true" />
      <span className="shrink-0 flex items-center justify-center w-14">{children}</span>
      <span className="flex flex-col gap-0.5 min-w-0">
        <span className="flex items-center gap-1.5 text-xs font-bold text-white/85"><Icon className="w-3.5 h-3.5" aria-hidden="true" />{tipo}</span>
        <span className="text-base font-bold leading-snug group-hover:text-brand-yellow transition-colors">{title}</span>
        <span className="text-sm text-white/90 truncate">{meta}</span>
        <span className="text-xs text-white/80 truncate">{note}</span>
      </span>
      <ArrowRight className="w-4 h-4 ml-auto shrink-0 text-white/60 group-hover:text-white" aria-hidden="true" />
    </>
  );
  return to.startsWith('http') ? (
    <a href={to} target="_blank" rel="noreferrer" className={clase}>
      {contenido}
      <span className="sr-only">(abre en otra pestaña)</span>
    </a>
  ) : (
    <Link to={to} className={clase}>
      {contenido}
    </Link>
  );
}

export default function Inicio() {
  // Mismas fuentes y direcciones del buscador del sitio al aire (constants/enlaces.ts).
  const filterOptions: { id: FuenteBusqueda; label: string; placeholder: string; icon: React.ReactNode }[] = [
    { id: 'todo', label: 'Todo', placeholder: 'Libros, artículos, bases de datos, journals…', icon: <Search className="w-4 h-4" /> },
    { id: 'coleccion', label: 'Colección biblioteca', placeholder: 'Libros, revistas y material de la biblioteca…', icon: <Book className="w-4 h-4" /> },
    { id: 'repositorio', label: 'Repositorio académico', placeholder: 'Tesis, investigaciones y documentos de Icesi…', icon: <FileText className="w-4 h-4" /> },
    { id: 'datos', label: 'Datos de investigación', placeholder: 'Conjuntos de datos publicados por Icesi…', icon: <Database className="w-4 h-4" /> },
    { id: 'revistas', label: 'Revistas', placeholder: 'Revistas, journals y publicaciones científicas…', icon: <Newspaper className="w-4 h-4" /> },
    { id: 'google', label: 'Google Académico', placeholder: 'Artículos científicos en Google Académico…', icon: <GraduationCap className="w-4 h-4" /> },
  ];

  const [selectedFilter, setSelectedFilter] = React.useState(filterOptions[0]);
  const [isDropdownOpen, setIsDropdownOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');

  const searchInput = React.useRef<HTMLInputElement>(null);
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!abrirBusqueda(selectedFilter.id, searchQuery)) searchInput.current?.focus();
  };

  // Noticias: misma fuente que Noticias y novedades y el detalle (constants/noticias.ts)
  const news = NOTICIAS.slice(0, 3);

  // "Esta semana" cambia sola según la fecha: con eventos, sin eventos o en vacaciones.
  // `?estado=eventos|sin-eventos|vacaciones` fuerza una versión para poder revisarlas todas.
  const estadoForzado = useSearchParams()[0].get('estado');
  const vacaciones =
    estadoForzado === 'eventos' || estadoForzado === 'sin-eventos'
      ? null
      : (vacacionesEn(new Date()) ?? (estadoForzado === 'vacaciones' ? vacacionesEn(new Date(2026, 11, 29, 12)) : null));
  // Con el edificio cerrado manda el horario, y todo lo recomendado se abre desde casa.
  const desdeCasa = !!vacaciones?.edificioCerrado;
  const weekEvents =
    estadoForzado === 'eventos' ? SAMPLE_WEEK : estadoForzado === 'sin-eventos' || estadoForzado === 'vacaciones' || desdeCasa ? [] : WEEK_EVENTS;
  const [featured, nextEvent] = weekEvents;
  const nextDate = nextEvent && daysFromNow(nextEvent.offset);
  const weekCount = estadoForzado === 'eventos' ? SAMPLE_WEEK.length : WEEK_COUNT;
  const book = findBook('La hipótesis del amor')!;
  const [recoFilter, setRecoFilter] = React.useState<RecoKind | 'todo'>('todo');
  const show = (k: RecoKind) => recoFilter === 'todo' || recoFilter === k;
  const featuredDate = featured && daysFromNow(featured.offset);
  const recoFilters = RECO_FILTERS.filter((f) => f.id === 'todo' || (f.id === 'ir' ? !!nextEvent : !desdeCasa || DESDE_CASA.some((r) => r.kind === f.id)));
  // La película del cineforo solo se recomienda si el cineforo está en la agenda de la semana.
  const movies = featured ? MOVIES : MOVIES.filter((m) => !m.path.startsWith('/agenda'));

  return (
    <div className="flex flex-col">
      {/* 01 · Portada — Biblioteca · Territorio de saberes */}
      <section className="relative bg-white border-b border-brand-border">
        <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-16">
          {/* El territorio completo: ballena, árbol, colibrí y persona. Solo donde sobra espacio, para no bajar el buscador en móvil. */}
          <motion.img
            src={ilustracionTerritorio}
            alt=""
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="hidden lg:block absolute right-8 inset-y-0 my-auto h-[92%] w-auto max-w-[34%] object-contain pointer-events-none"
          />
          <div className="max-w-3xl relative z-10">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm md:text-base text-brand-gray mb-4">
              <span className="font-bold text-agua">Biblioteca</span>
              <span className="flex items-center gap-1" aria-hidden="true">
                {[simboloTierra, simboloFuego, simboloAgua, simboloAire].map((src, i) => (
                  <img key={i} src={src} alt="" className="h-4 md:h-5 w-auto" />
                ))}
              </span>
              <span className="font-extralight">Territorio de saberes</span>
            </p>
            <h1 className="text-[34px] sm:text-5xl md:text-[56px] font-bold text-brand-gray leading-[1.15] mb-5 text-balance">
              ¿Qué quieres encontrar hoy?
            </h1>
            <p className="text-lg md:text-xl font-extralight leading-[1.4] text-brand-gray max-w-xl mb-8">
              <span className="underline decoration-brand-yellow decoration-2 underline-offset-[6px]">Conocimiento</span>,{' '}
              <span className="underline decoration-tierra decoration-2 underline-offset-[6px]">cultura</span> y{' '}
              <span className="underline decoration-agua decoration-2 underline-offset-[6px]">creatividad</span>, abiertas a todos.
            </p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="relative max-w-2xl z-40"
          >
            <form onSubmit={handleSearchSubmit} className="relative flex bg-white items-stretch h-14 md:h-16 border border-brand-border shadow-card">
              {/* Selector de fuente */}
              <div className="relative flex items-stretch shrink-0">
                <button
                  type="button"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  aria-expanded={isDropdownOpen}
                  className="px-4 md:px-5 flex items-center gap-1.5 text-sm font-bold text-brand-blue hover:bg-brand-light transition-colors cursor-pointer select-none"
                >
                  <span className="max-w-[90px] md:max-w-none truncate">{selectedFilter.label}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {isDropdownOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setIsDropdownOpen(false)} />
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 mt-1 w-[260px] bg-white shadow-card p-2 text-left z-50"
                      >
                        {filterOptions.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => { setSelectedFilter(opt); setIsDropdownOpen(false); }}
                            className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm text-left cursor-pointer transition-colors ${
                              selectedFilter.id === opt.id ? 'bg-brand-blue/10 text-brand-blue font-bold' : 'text-brand-gray hover:bg-brand-light'
                            }`}
                          >
                            <span className="text-brand-muted">{opt.icon}</span>
                            {opt.label}
                          </button>
                        ))}
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              <div className="w-px my-3 bg-brand-border shrink-0" />

              <input
                ref={searchInput}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={selectedFilter.placeholder}
                aria-label="Buscar en la biblioteca"
                className="flex-grow min-w-0 px-4 text-sm md:text-base text-brand-gray bg-transparent placeholder:text-brand-gray-200 focus:outline-none"
              />

              <button
                type="submit"
                aria-label="Buscar"
                className="w-14 md:w-16 bg-brand-blue hover:bg-brand-blue/90 text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
          </div>
        </div>
      </section>

      {/* 02 · Lee, consulta y toma prestado — cuadritos cortos */}
      <section className="bg-brand-light py-14 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-8">
            <div>
              <Eyebrow>Lo esencial</Eyebrow>
              <h2 className="section-title">
                Encuentra, reserva y <span className="text-brand-purple">aprende</span>
              </h2>
            </div>
            <Link to="/servicios-y-prestamos" className="shrink-0 inline-flex items-center gap-1 text-base text-black hover:text-brand-blue transition-colors">
              Todos los servicios <ArrowRight className="w-[18px] h-[18px]" />
            </Link>
          </div>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
            {BORROW_TILES.map((t) => (
              <li key={t.path}>
                {t.externalUrl ? (
                  <a href={t.externalUrl} target="_blank" rel="noopener noreferrer" className="group h-full flex flex-col items-start gap-6 bg-white shadow-card hover:shadow-lg hover:bg-brand-blue hover:text-white p-5 transition-all">
                    <span className="text-brand-gray group-hover:text-white transition-colors">{t.icon}</span>
                    <span className="flex items-center justify-between gap-2 w-full text-base font-bold leading-[1.2]">
                      {t.label} <ExternalLink className="w-4 h-4 shrink-0 opacity-40 group-hover:opacity-100 transition-all" />
                    </span>
                  </a>
                ) : (
                  <Link to={t.path} className="group h-full flex flex-col items-start gap-6 bg-white shadow-card hover:shadow-lg hover:bg-brand-blue hover:text-white p-5 transition-all">
                    <span className="text-brand-gray group-hover:text-white transition-colors">{t.icon}</span>
                    <span className="flex items-center justify-between gap-2 w-full text-base font-bold leading-[1.2]">
                      {t.label} <ArrowRight className="w-4 h-4 shrink-0 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                    </span>
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Esta semana — un evento destacado + recomendados mezclados (evento, libro, vinilo, artículo) */}
      <SectionReveal className="bg-brand-blue text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <Eyebrow dark>{!featured && vacaciones ? 'En vacaciones' : 'Esta semana'}</Eyebrow>
              <h2 className="section-title !text-white">
                {featured ? <>Algo para ir, leer, ver </> : desdeCasa ? <>Explora la Biblioteca </> : <>Algo para leer, ver </>}
                <span className="text-brand-yellow">{desdeCasa ? 'desde casa' : 'o escuchar'}</span>
              </h2>
            </div>
            {featured && (
              <div className="shrink-0 flex flex-col md:items-end gap-1">
                {vacaciones && (
                  <Link to={RUTA_HORARIO_VACACIONES} className="inline-flex items-center gap-1 text-base font-bold text-brand-yellow hover:text-white transition-colors">
                    Consulta el horario de vacaciones <ArrowRight className="w-[18px] h-[18px]" />
                  </Link>
                )}
                <Link to="/agenda" className="inline-flex items-center gap-1 text-base text-white hover:text-brand-yellow transition-colors">
                  {weekCount === 1 ? 'Ver la actividad de la semana' : `Ver las ${weekCount} actividades de la semana`} <ArrowRight className="w-[18px] h-[18px]" />
                </Link>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Destacado: un evento, el horario de vacaciones o planes sin fecha */}
            {!featured && (vacaciones ? <PanelVacaciones vacaciones={vacaciones} /> : <PanelSinEventos />)}
            {featured && <Link to={`/agenda/evento/${featured.id}`} className="group lg:col-span-7 relative flex flex-col gap-6 border border-white/25 hover:border-black hover:bg-black p-6 md:p-10 transition-colors">
              <span className={`absolute top-0 inset-x-0 h-1 ${FLOOR_BAR_ON_BLUE[featured.pillar]}`} aria-hidden="true" />
              <span className="flex items-center justify-between gap-3">
                <span className="chip bg-brand-yellow text-black font-bold">Abierto a todos</span>
              </span>
              <span className="flex items-end gap-4">
                <span className="text-6xl md:text-7xl font-bold leading-none tabular-nums">{featuredDate.getDate()}</span>
                <span className="text-base leading-tight text-white/90 pb-1.5">{cap(WEEKDAYS[featuredDate.getDay()])}<br />{featured.time}</span>
              </span>
              <span className="flex flex-col gap-3">
                <span className="text-2xl md:text-[32px] font-bold leading-[1.2] group-hover:text-brand-yellow transition-colors">{featured.fullTitle}</span>
                <span className="text-base leading-[1.4] text-white/90 max-w-xl">{FEATURED_STORY.description}</span>
              </span>
              <span className="hidden md:flex gap-3 border-l-2 border-tierra pl-4 max-w-xl">
                <Quote className="w-5 h-5 shrink-0 text-tierra mt-0.5" aria-hidden="true" />
                <span className="flex flex-col gap-1">
                  <span className="text-lg font-extralight leading-[1.35]">{FEATURED_STORY.quote}</span>
                  <span className="text-sm text-white/85">{FEATURED_STORY.who}</span>
                </span>
              </span>
              <span className="self-start mt-auto inline-flex items-center gap-1 h-10 px-4 bg-white text-black text-sm font-bold group-hover:bg-brand-yellow transition-colors">
                Quiero ir <ArrowRight className="w-4 h-4" />
              </span>
            </Link>}

            {/* Recomendados mezclados */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="flex flex-nowrap items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="group" aria-label="Filtrar recomendados">
                {recoFilters.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={recoFilter === f.id}
                    onClick={() => setRecoFilter(f.id)}
                    className={`h-8 px-2 xl:px-2.5 text-xs xl:text-[13px] font-bold border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${recoFilter === f.id ? 'bg-white text-black border-white' : 'border-white/30 text-white/90 hover:border-white hover:text-white'}`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <ul className="flex flex-col gap-2.5">
                {desdeCasa && DESDE_CASA.filter((r) => show(r.kind)).map((r, i) => {
                  const Icono = RECO_ICON[r.kind];
                  return (
                    <li key={r.title} className={recoFilter === 'todo' && i > 2 ? 'hidden md:block' : undefined}>
                      <RecoRow to={r.path} kind={r.kind} tipo={r.tipo} title={r.title} meta={r.meta} note={r.note} bar={r.bar}>
                        <span className="w-14 h-14 flex items-center justify-center border border-white/25" style={{ backgroundColor: r.color }} aria-hidden="true">
                          <Icono className="w-6 h-6 text-white" strokeWidth={1.75} />
                        </span>
                      </RecoRow>
                    </li>
                  );
                })}
                {nextEvent && show('ir') && (
                  <li>
                    <RecoRow to={`/agenda/evento/${nextEvent.id}`} kind="ir" title={nextEvent.fullTitle} meta={`${cap(WEEKDAYS[nextDate.getDay()])} ${nextDate.getDate()} · ${nextEvent.time}`} note={nextEvent.place} bar={FLOOR_BAR_ON_BLUE[nextEvent.pillar]}>
                      <span className="w-14 h-14 flex flex-col items-center justify-center border border-white/25">
                        <span className="text-2xl font-bold leading-none tabular-nums">{nextDate.getDate()}</span>
                        <span className="text-xs text-white/85">{MONTHS[nextDate.getMonth()]}</span>
                      </span>
                    </RecoRow>
                  </li>
                )}
                {!desdeCasa && show('leer') && (
                  <li>
                    <RecoRow to={urlBusqueda('todo', `${book.title} ${book.author}`)} kind="leer" title={book.title} meta={book.author} note={`Novedad en ${book.categoryLabel}`} bar="bg-brand-yellow">
                      <span className="block w-10 [&>div]:mb-0 [&>div]:shadow-none"><BookCover book={book} /></span>
                    </RecoRow>
                  </li>
                )}
                {!desdeCasa && show('ver') && (recoFilter === 'ver' ? movies : [movies[0]]).map((movie) => (
                  <li key={movie.title}>
                    <RecoRow to={movie.path} kind="ver" title={movie.title} meta={movie.meta} note={movie.note} bar="bg-[#B4B8F0]">
                      <span className="w-14 h-14 flex items-center justify-center border border-white/25 relative overflow-hidden" style={{ backgroundColor: movie.accent }} aria-hidden="true">
                        <span className="absolute inset-y-1 left-1 w-1 border-y border-white/40 opacity-60" />
                        <span className="absolute inset-y-1 right-1 w-1 border-y border-white/40 opacity-60" />
                        <Film className="w-6 h-6 text-white" strokeWidth={1.75} />
                      </span>
                    </RecoRow>
                  </li>
                ))}
                {!desdeCasa && show('escuchar') && (
                  <li className={recoFilter === 'todo' ? 'hidden md:block' : undefined}>
                    <RecoRow to={MUSIC.path} kind="escuchar" title={MUSIC.title} meta={MUSIC.artist} note={MUSIC.by} bar="bg-tierra">
                      <span className="w-14 h-14 rounded-full flex items-center justify-center" style={{ background: `radial-gradient(circle, ${MUSIC.color} 0 30%, #111 31% 100%)` }} aria-hidden="true">
                        <span className="w-2 h-2 rounded-full bg-black" />
                      </span>
                    </RecoRow>
                  </li>
                )}
                {!desdeCasa && show('articulo') && (
                  <li className={recoFilter === 'todo' ? 'hidden md:block' : undefined}>
                    <RecoRow to={ARTICLE.path} kind="articulo" title={ARTICLE.title} meta={ARTICLE.source} note={ARTICLE.by} bar="bg-[#B4B8F0]">
                      <span className="w-14 h-14 flex items-center justify-center bg-white text-black"><FileText className="w-6 h-6" /></span>
                    </RecoRow>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Para leer — sube: es lo que más invita a quedarse. Chips de ánimo + recomendaciones con nombre */}
      <BookSlider
        className="py-16 md:py-20 bg-white"
        eyebrow={<Eyebrow>Para leer</Eyebrow>}
        title={<>Lo nuevo en los <span className="text-brand-blue">estantes</span></>}
      />

      {/* Visítanos por pisos — cada piso se abre aquí mismo y dice qué pasa esta semana */}
      <SectionReveal className="bg-brand-light py-16 md:py-24 border-y border-brand-border">
        <PisosExplorer eyebrow={<Eyebrow>Territorio de saberes</Eyebrow>} />
      </SectionReveal>

      {/* Noticias — lista compacta, sin recuadros de imagen vacíos */}
      <SectionReveal className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <Eyebrow>Historias</Eyebrow>
              <h2 className="section-title">Noticias</h2>
            </div>
            <Link to="/noticias-y-novedades" className="shrink-0 inline-flex items-center gap-1 text-base text-black hover:text-brand-blue transition-colors">
              Ver todas <ArrowRight className="w-[18px] h-[18px]" />
            </Link>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-0 md:gap-6">
            {news.map((item) => {
              const pillar = NEWS_PILLAR[item.category];
              return (
                <li key={item.id}>
                  <Link to={`/noticia/${item.id}`} className="group h-full flex flex-col gap-2 py-5 md:pt-5 border-t border-brand-border">
                    <span className="flex items-center gap-2 text-sm">
                      <span className={`w-2.5 h-2.5 ${pillar ? PILLARS[pillar].dot : 'bg-brand-blue'}`} aria-hidden="true" />
                      <span className="font-bold text-brand-gray">{item.category}</span>
                      <span className="text-brand-muted">· {fechaNoticia(item)}</span>
                    </span>
                    <h3 className="text-lg md:text-xl font-bold leading-[1.3] text-brand-gray group-hover:text-brand-blue transition-colors">{item.title}</h3>
                    <p className="text-base leading-[1.35] text-brand-gray/80">{item.excerpt}</p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </SectionReveal>
    </div>
  );
}
