import React from 'react';
import { Search, Book, Database, FileText, Calendar, ArrowRight, Newspaper, GraduationCap, ChevronDown, Video, Sparkles, DoorOpen, Clock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { SectionReveal } from '../components/UI';
import BookSlider from '../components/BookSlider';

// Identidad "Biblioteca · Territorio de saberes" (trazos extraídos del documento de marca)
import ilustracionTerritorio from '../assets/territorio/territorio.svg';
import simboloTierra from '../assets/territorio/simbolo-tierra.svg';
import simboloFuego from '../assets/territorio/simbolo-fuego.svg';
import simboloAgua from '../assets/territorio/simbolo-agua.svg';
import simboloAire from '../assets/territorio/simbolo-aire.svg';
import arbol from '../assets/territorio/arbol.svg';
import ballena from '../assets/territorio/ballena.svg';
import colibri from '../assets/territorio/colibri.svg';

/* ------------------------------------------------------------------ */
/* Contenido curado de Inicio                                          */
/* Todo es editable a mano: cada `path` debe ser una ruta real de App. */
/* Regla: máximo 3 ítems por bloque curado para no saturar.           */
/* ------------------------------------------------------------------ */

// Accesos de tarea bajo el buscador (como los "quick links" de LAPL): verbos, no destinos.
const TASK_LINKS = [
  { label: 'Mi cuenta', path: '/login' },
  { label: 'Renovar préstamos', path: '/prestamo-de-material-impreso' },
  { label: 'Reservar sala', path: '/reserva-de-salas' },
  { label: 'Pregúntale a un bibliotecario', path: '/contacto' },
];

// Horario de atención (mismo que el pie de página). 0 = domingo.
const HOURS: Record<number, string | null> = { 0: null, 1: '7:00 a.m. – 9:00 p.m.', 2: '7:00 a.m. – 9:00 p.m.', 3: '7:00 a.m. – 9:00 p.m.', 4: '7:00 a.m. – 9:00 p.m.', 5: '7:00 a.m. – 9:00 p.m.', 6: '8:00 a.m. – 5:00 p.m.' };

type Pillar = 'investigacion' | 'creatividad' | 'cultura';

/** Cada pilar vive en un piso; su color viene del elemento de ese piso. */
const PILLARS: Record<Pillar, { label: string; bar: string; dot: string; chipDark: string; symbol: string }> = {
  investigacion: { label: 'Investigación', bar: 'bg-aire', dot: 'bg-aire ring-1 ring-black/20', chipDark: 'bg-aire/15 text-aire', symbol: simboloAire },
  creatividad: { label: 'Creatividad', bar: 'bg-agua', dot: 'bg-agua', chipDark: 'bg-agua/30 text-[#B4B8F0]', symbol: simboloAgua },
  cultura: { label: 'Cultura', bar: 'bg-tierra', dot: 'bg-tierra', chipDark: 'bg-tierra/15 text-tierra', symbol: simboloTierra },
};

type CardItem = { title: string; description: string; path: string; icon: React.ReactNode; externalUrl?: string; pillar?: Pillar };

// 02 · Lee, consulta y toma prestado: tres puertas grandes, máximo 3 enlaces cada una.
const BORROW_DOORS: { pillar: Pillar; title: string; description: string; path: string; icon: React.ReactNode; links: { label: string; path: string }[] }[] = [
  {
    pillar: 'investigacion', title: 'Libros y colección física', icon: <Book className="w-6 h-6" />, path: '/catalogo-publico',
    description: 'Busca en el catálogo, pide prestado y, si no lo tenemos, lo traemos de otra universidad.',
    links: [
      { label: 'Catálogo público', path: '/catalogo-publico' },
      { label: 'Préstamo de material impreso', path: '/prestamo-de-material-impreso' },
      { label: 'Préstamo interbibliotecario', path: '/prestamo-interbibliotecario' },
    ],
  },
  {
    pillar: 'investigacion', title: 'Biblioteca digital', icon: <Database className="w-6 h-6" />, path: '/recursos-de-informacion',
    description: 'Bases de datos, libros electrónicos y la producción académica Icesi, desde donde estés.',
    links: [
      { label: 'Bases de datos', path: '/bases-de-datos' },
      { label: 'Libros electrónicos', path: '/libros-electronicos' },
      { label: 'Repositorio académico', path: '/repositorio-academico' },
    ],
  },
  {
    pillar: 'creatividad', title: 'Equipos y espacios', icon: <DoorOpen className="w-6 h-6" />, path: '/servicios-y-prestamos',
    description: 'Salas para estudiar o crear en grupo, portátiles y otros recursos para llevar.',
    links: [
      { label: 'Reserva de salas', path: '/reserva-de-salas' },
      { label: 'Portátiles y recursos móviles', path: '/prestamo-de-recursos-moviles' },
      { label: 'Todos los servicios', path: '/servicios-y-prestamos' },
    ],
  },
];

// Perfiles: ya no son una sección; viven en una línea "Yo soy…" bajo el buscador (y en el menú).
const PROFILES = [
  { label: 'Estudiante', path: '/yo-soy/estudiante' },
  { label: 'Profesor', path: '/yo-soy/profesor' },
  { label: 'Graduado', path: '/yo-soy/graduado' },
  { label: 'Visitante', path: '/la-biblioteca' },
];

// Los tres pisos del documento "Territorio de saberes": cada piso es un elemento y se asocia a un pilar.
const FLOORS = [
  { n: 3, element: 'Aire', verb: 'Explorar', pillar: 'investigacion' as Pillar, room: 'Sala Colibrí', phrase: 'Las ideas no tienen límites; vuelan, despiertan preguntas y nos llevan a explorar nuevos mundos.', edge: 'bg-aire', symbol: simboloAire, animal: colibri, path: '/catalogo-publico' },
  { n: 2, element: 'Agua', verb: 'Fluir', pillar: 'creatividad' as Pillar, room: 'Sala ballena jorobada', phrase: 'Las ideas fluyen, se encuentran y se transforman cuando compartimos lo que sabemos.', edge: 'bg-agua', symbol: simboloAgua, animal: ballena, path: '/reserva-de-salas' },
  { n: 1, element: 'Tierra', verb: 'Cultivar', pillar: 'cultura' as Pillar, room: 'Raíces', phrase: 'El conocimiento echa raíces, se cultiva y crece con cada aprendizaje.', edge: 'bg-tierra', symbol: simboloTierra, animal: arbol, path: '/cultura-y-creatividad' },
];
const FIRE = { element: 'Fuego', verb: 'Encender', phrase: 'Es la chispa que despierta la curiosidad, la pasión por aprender y el deseo de transformar nuestro entorno.', path: '/agenda' };

// "Tema del mes": 1 pieza protagonista + 2 secundarias unidas por un mismo relato.
const THEME_OF_MONTH = {
  featured: {
    kicker: 'Abierto a todos',
    title: 'Agenda cultural y académica',
    description: 'Clubes de lectura, cineforos, exposiciones y talleres. Revisa las fechas y acompáñanos, seas o no parte de Icesi.',
    path: '/agenda',
    cta: 'Ver la agenda',
  },
  items: [
    { kicker: 'Escucha', title: 'Tocadiscos y audioteca', description: 'Vinilos y un espacio de audición analógica en el piso 3.', path: '/tocadiscos', icon: <Sparkles className="w-5 h-5" /> },
    { kicker: 'Mira', title: 'Repositorio audiovisual', description: 'Conferencias, lecciones y podcasts de la comunidad Icesi.', path: '/repositorio-audiovisual', icon: <Video className="w-5 h-5" /> },
  ],
};

// 07 · Motivos de orgullo: lo que la biblioteca hace posible, contado como logro (sin cifras inventadas).
const PRIDE: { pillar: Pillar; text: string; cta: string; path: string }[] = [
  { pillar: 'investigacion', text: 'Te enseñamos a buscar, evaluar y citar fuentes, en talleres y asesorías uno a uno.', cta: 'Formación y asesoría', path: '/formacion-y-asesoria' },
  { pillar: 'creatividad', text: '¿No tenemos el libro? Lo pedimos a otra universidad por ti, sin costo.', cta: 'Préstamo interbibliotecario', path: '/prestamo-interbibliotecario' },
  { pillar: 'cultura', text: 'Las tesis y la investigación Icesi quedan abiertas para cualquiera, en el repositorio.', cta: 'Repositorio académico', path: '/repositorio-academico' },
];

// Colores de chip por tipo de evento (color al 10% de fondo, como en el prototipo).
const EVENT_PILLAR: Record<string, Pillar> = { Formación: 'investigacion', Cultura: 'cultura', Virtual: 'investigacion' };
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

export default function Inicio() {
  const navigate = useNavigate();

  const filterOptions = [
    { id: 'eds', label: 'Todo', placeholder: 'Libros, artículos, bases de datos, journals…', icon: <Search className="w-4 h-4" /> },
    { id: 'fisica', label: 'Colección física', placeholder: 'Libros, revistas y material en estanterías…', icon: <Book className="w-4 h-4" /> },
    { id: 'repositorio', label: 'Repositorio académico', placeholder: 'Tesis, investigaciones y documentos de Icesi…', icon: <FileText className="w-4 h-4" /> },
    { id: 'audiovisual', label: 'Repositorio audiovisual', placeholder: 'Conferencias, lecciones académicas y podcasts…', icon: <Video className="w-4 h-4" /> },
    { id: 'eresources', label: 'Bases de datos', placeholder: 'Bases de datos científicas y recursos electrónicos…', icon: <Database className="w-4 h-4" /> },
    { id: 'google', label: 'Google Académico', placeholder: 'Artículos científicos en Google Académico…', icon: <GraduationCap className="w-4 h-4" /> },
    { id: 'publicaciones', label: 'Revistas', placeholder: 'Revistas, journals y publicaciones científicas…', icon: <Newspaper className="w-4 h-4" /> },
  ];

  const [selectedFilter, setSelectedFilter] = React.useState(filterOptions[0]);
  const [isDropdownOpen, setIsDropdownOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedFilter.id === 'audiovisual') { navigate('/repositorio-audiovisual'); return; }
    if (selectedFilter.id === 'repositorio') { navigate('/repositorio-academico'); return; }
    if (selectedFilter.id === 'fisica') { navigate('/catalogo-publico'); return; }
    if (selectedFilter.id === 'eresources') { navigate('/bases-de-datos'); return; }
    if (selectedFilter.id === 'google') {
      window.open(`https://scholar.google.com/scholar?q=${encodeURIComponent(searchQuery)}`, '_blank');
      return;
    }
    navigate(searchQuery.trim() ? `/buscar-todo?q=${encodeURIComponent(searchQuery)}` : '/buscar-todo');
  };

  // Los ids coinciden con los de NoticiaDetalle para que cada tarjeta abra su propia noticia.
  const news = [
    { id: 0, title: 'Nuevas bases de datos especializadas en medicina', date: '02 mayo, 2026', category: 'Recursos', excerpt: 'Cinco nuevas plataformas digitales para fortalecer la investigación y la docencia de la Facultad de Ciencias de la Salud.' },
    { id: 1, title: 'Exposición fotográfica: Caminos del Valle', date: '28 abril, 2026', category: 'Cultura', excerpt: 'La geografía y arquitectura del Valle del Cauca a través del lente de nuestros estudiantes de artes y diseño.' },
    { id: 2, title: 'Horarios especiales por temporada de exámenes', date: '25 abril, 2026', category: 'Servicios', excerpt: 'Para apoyar el estudio intensivo del cierre de semestre, la biblioteca amplía su horario nocturno.' },
  ];

  // Agenda por pilar: el próximo evento de cada piso (ids = los de Agenda.tsx).
  const pillarEvents: { pillar: Pillar; id: number; title: string; date: string; month: string; time: string }[] = [
    { pillar: 'investigacion', id: 1, title: 'Taller: Citación Normas APA 7ma edición', date: '22', month: 'mayo', time: '10:00 a.m.' },
    { pillar: 'creatividad', id: 4, title: 'Exposición: Patrimonio del Valle', date: '2', month: 'junio', time: '8:00 a.m.' },
    { pillar: 'cultura', id: 2, title: 'Club de lectura: Voces Latinoamericanas', date: '24', month: 'mayo', time: '4:00 p.m.' },
  ];

  const today = HOURS[new Date().getDay()];

  return (
    <div className="flex flex-col">
      {/* 01 · Portada — Biblioteca · Territorio de saberes */}
      <section className="relative bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 relative z-10">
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
              <span className="underline decoration-aire decoration-2 underline-offset-[6px]">Investigación</span>,{' '}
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

            <ul className="mt-4 grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
              {TASK_LINKS.map(({ label, path }) => (
                <li key={path}>
                  <Link to={path} className="h-10 px-3.5 flex items-center justify-between sm:justify-start gap-1.5 text-sm font-bold text-brand-gray bg-brand-light border border-brand-border hover:bg-agua hover:text-white hover:border-agua transition-colors">
                    {label} <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-6 gap-y-2 text-sm text-brand-gray">
              <span className="inline-flex items-center gap-2">
                <Clock className="w-4 h-4 text-brand-muted" />
                {today ? <><span className="font-bold">Abierto hoy</span> {today}</> : <span className="font-bold">Hoy cerrado</span>}
                <Link to="/la-biblioteca" className="text-brand-blue underline underline-offset-4 hover:text-black">Horarios</Link>
              </span>
              <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-brand-muted">Yo soy:</span>
                {PROFILES.map((p, i) => (
                  <React.Fragment key={p.path}>
                    {i > 0 && <span className="text-brand-border" aria-hidden="true">·</span>}
                    <Link to={p.path} className="font-bold hover:text-agua transition-colors">{p.label}</Link>
                  </React.Fragment>
                ))}
              </span>
            </div>
          </motion.div>
          </div>
          <div className="hidden lg:block lg:col-span-5" aria-hidden="true">
            <img src={ilustracionTerritorio} alt="" className="w-full max-w-[440px] ml-auto opacity-35" />
          </div>
        </div>
      </section>

      {/* 02 · Lee, consulta y toma prestado — tres puertas + títulos del tema del mes */}
      <section className="bg-brand-light pt-16 md:pt-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-3xl mb-10 md:mb-12">
            <Eyebrow n="02">Lo esencial</Eyebrow>
            <h2 className="section-title">
              Lee, consulta y <span className="text-brand-purple">toma prestado</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 xl:gap-6">
            {BORROW_DOORS.map((d) => (
              <div key={d.path} className="group relative bg-white shadow-card hover:shadow-lg transition-shadow flex flex-col">
                <span className={`absolute top-0 inset-x-0 h-1 ${PILLARS[d.pillar].bar}`} aria-hidden="true" />
                <div className="p-6 md:p-8 flex flex-col gap-4 flex-grow">
                  <div className="flex items-start justify-between gap-4">
                    <span className="w-[52px] h-[52px] bg-brand-border/20 text-brand-gray flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-colors">
                      {d.icon}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-black/70">
                      <img src={PILLARS[d.pillar].symbol} alt="" className="w-4 h-4" />
                      {PILLARS[d.pillar].label}
                    </span>
                  </div>
                  <Link to={d.path} className="text-2xl font-bold leading-[1.2] text-black hover:text-brand-blue transition-colors">{d.title}</Link>
                  <p className="text-base leading-[1.35] text-black/70">{d.description}</p>
                </div>
                <ul className="border-t border-brand-border">
                  {d.links.map((l) => (
                    <li key={l.path}>
                      <Link to={l.path} className="group/l flex items-center justify-between gap-4 px-6 md:px-8 py-3 border-b border-brand-border last:border-b-0 text-sm font-bold text-brand-gray hover:text-brand-blue hover:bg-brand-light transition-colors">
                        {l.label} <ArrowRight className="w-4 h-4 shrink-0 group-hover/l:translate-x-1 transition-transform" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <BookSlider
          className="pt-14 pb-16 md:pb-20"
          eyebrow={<p className="eyebrow text-brand-gray">Para leer este mes</p>}
          title={<>Títulos <span className="text-brand-blue">destacados</span></>}
          description="Novedades, recomendados del tema del mes y lo más pedido por la comunidad."
        />
      </section>

      {/* 03 · Tema del mes — spotlight curado: 1 protagonista + 2 pasos */}
      <SectionReveal className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-3xl mb-10 md:mb-12">
            <Eyebrow n="03">Tema del mes</Eyebrow>
            <h2 className="section-title">
              Leer, crear, <span className="text-brand-blue">conversar</span>
            </h2>
            <p className="text-base leading-[1.3] text-brand-gray/80 mt-4 max-w-2xl">
              La biblioteca también es escenario: clubes, vinilos, conferencias y talleres para la comunidad Icesi y para quien nos visite.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <Link
              to={THEME_OF_MONTH.featured.path}
              className="lg:col-span-7 group flex flex-col justify-end min-h-[300px] p-8 md:p-12 bg-brand-blue text-white"
            >
              <span className="chip self-start bg-fuego text-black font-bold mb-4">{THEME_OF_MONTH.featured.kicker}</span>
              <h3 className="text-[28px] md:text-[32px] font-bold leading-[1.3] mb-3 max-w-md">{THEME_OF_MONTH.featured.title}</h3>
              <p className="text-base leading-[1.3] text-white/80 max-w-md mb-8">{THEME_OF_MONTH.featured.description}</p>
              <span className="self-start inline-flex items-center gap-1 h-10 px-4 bg-white text-black text-sm font-bold group-hover:bg-brand-yellow transition-colors">
                {THEME_OF_MONTH.featured.cta} <ArrowRight className="w-4 h-4" />
              </span>
            </Link>

            <div className="lg:col-span-5 grid grid-cols-1 gap-6">
              {THEME_OF_MONTH.items.map((item) => (
                <Link key={item.path} to={item.path} className="group flex gap-5 p-6 md:p-8 bg-white shadow-card hover:shadow-lg transition-shadow">
                  <span className="w-[52px] h-[52px] bg-brand-border/20 text-brand-gray flex items-center justify-center shrink-0 group-hover:bg-brand-blue group-hover:text-white transition-colors">
                    {item.icon}
                  </span>
                  <span className="flex flex-col gap-1">
                    <span className="text-sm text-brand-muted">{item.kicker}</span>
                    <span className="text-lg font-bold leading-[1.3] text-black group-hover:text-brand-blue transition-colors">{item.title}</span>
                    <span className="text-base leading-[1.3] text-black/60">{item.description}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* 04 · Visítanos por pisos — nuestro «Encuentra tu sucursal»: un edificio, tres pisos, tres elementos */}
      <SectionReveal className="bg-white py-16 md:py-24 border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <Eyebrow n="04">Territorio de saberes</Eyebrow>
            <h2 className="section-title -mt-6 lg:!text-[44px]">Explora la biblioteca <span className="text-agua">por pisos</span></h2>
            <p className="text-base md:text-lg leading-[1.3] text-brand-gray/80">
              Ven y conoce la Biblioteca Icesi, donde el aire, el agua, la tierra y el fuego se convierten en metáforas del conocimiento y de las diferentes formas de redescubrir el Valle del Cauca.
            </p>
            <ul className="border-t border-brand-border">
              {[
                { label: '¿Cómo encuentro un libro en la estantería abierta?', path: '/preguntas-frecuentes' },
                { label: 'Préstamos: libros, portátiles y salas', path: '/prestamo-de-material-impreso' },
                { label: 'Reserva un espacio para tu proyecto', path: '/reserva-de-salas' },
              ].map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className="group flex items-center justify-between gap-4 py-3.5 border-b border-brand-border text-sm font-bold text-brand-gray hover:text-agua transition-colors">
                    {l.label} <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <Link to="/la-biblioteca" className="wireframe-button-primary self-start !bg-black hover:!bg-agua">Conoce la biblioteca</Link>
              <span className="inline-flex items-center gap-2 text-sm text-brand-gray">
                <Clock className="w-4 h-4 text-brand-muted" />
                {today ? <>Abierto hoy, {today}</> : 'Hoy cerrado'}
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 relative pl-5 md:pl-7">
            {/* Fuego: línea fina que atraviesa los tres pisos */}
            <span className="absolute left-0 top-0 bottom-12 w-[3px] bg-fuego" aria-hidden="true" />
            <ol className="flex flex-col gap-3">
              {FLOORS.map((f) => (
                <li key={f.n}>
                  <Link to={f.path} className="group relative flex items-center gap-4 md:gap-6 bg-white border border-brand-border hover:shadow-card transition-shadow pl-5 md:pl-7 pr-4 md:pr-6 py-5 overflow-hidden">
                    <span className={`absolute left-0 inset-y-0 w-1 ${f.edge}`} aria-hidden="true" />
                    <img src={f.symbol} alt="" className="w-9 h-9 md:w-11 md:h-11 shrink-0" />
                    <span className="relative z-10 flex flex-col gap-1 min-w-0 sm:pr-24 md:pr-32">
                      <span className="text-[11px] md:text-xs text-brand-muted">Piso {f.n} · {f.element} · {f.room}</span>
                      <span className="text-xl md:text-2xl font-bold leading-[1.2] text-brand-gray group-hover:text-agua transition-colors">{PILLARS[f.pillar].label}</span>
                      <span className="hidden md:block text-sm leading-[1.3] text-brand-gray/70">{f.phrase}</span>
                    </span>
                    <img src={f.animal} alt="" className="hidden sm:block absolute right-4 md:right-6 bottom-2 h-[78%] w-auto max-w-[120px] object-contain object-bottom opacity-25 group-hover:opacity-60 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ol>
            <p className="mt-4 flex items-start gap-2 text-xs leading-[1.4] text-brand-gray/80">
              <img src={simboloFuego} alt="" className="w-4 h-4 mt-px shrink-0" />
              <span><span className="font-bold text-fuego-ink">Fuego · transversal.</span> {FIRE.phrase}</span>
            </p>
          </div>
        </div>
      </SectionReveal>

      {/* 05 · Agenda por pilar — puertas por piso, como los "eventos por público" de LAPL */}
      <SectionReveal className="bg-black text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
            <div>
              <Eyebrow n="05" dark>Agenda</Eyebrow>
              <h2 className="section-title !text-white">Encuentra tu <span className="text-fuego">próximo plan</span></h2>
            </div>
            <Link to="/agenda" className="shrink-0 inline-flex items-center gap-1 text-base text-white hover:text-brand-yellow transition-colors">
              Ver calendario completo <ArrowRight className="w-[18px] h-[18px]" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {pillarEvents.map((e) => (
              <Link key={e.id} to={`/agenda/evento/${e.id}`} className="group relative flex flex-col gap-6 border border-brand-gray-400 hover:border-white p-6 transition-colors">
                <span className={`absolute top-0 inset-x-0 h-1 ${PILLARS[e.pillar].bar}`} aria-hidden="true" />
                <span className="flex items-center justify-between gap-3">
                  <span className={`chip ${PILLARS[e.pillar].chipDark}`}>{PILLARS[e.pillar].label}</span>
                  <img src={PILLARS[e.pillar].symbol} alt="" className={`w-7 h-7 ${e.pillar === 'creatividad' ? 'brightness-[2.4]' : 'opacity-80'}`} />
                </span>
                <span className="flex items-end gap-3">
                  <span className="text-5xl font-bold leading-none tabular-nums">{e.date}</span>
                  <span className="text-sm leading-tight text-white/70 pb-1">{e.month}<br />{e.time}</span>
                </span>
                <span className="text-lg font-bold leading-[1.3] group-hover:text-brand-yellow transition-colors flex-grow">{e.title}</span>
                <span className="inline-flex items-center gap-1 text-sm text-brand-gray-200 group-hover:text-white transition-colors">
                  Más de {PILLARS[e.pillar].label.toLowerCase()} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
            <Link to="/agenda" className="group flex flex-col justify-between gap-6 bg-fuego text-black p-6 hover:bg-brand-yellow transition-colors">
              <img src={simboloFuego} alt="" className="w-8 h-8 brightness-0" />
              <span className="flex flex-col gap-2">
                <span className="text-2xl font-bold leading-[1.2]">Toda la agenda</span>
                <span className="text-sm leading-[1.35]">{FIRE.phrase}</span>
              </span>
              <span className="inline-flex items-center gap-1 text-sm font-bold">
                Ver calendario <Calendar className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </SectionReveal>

      {/* 06 · Historias — noticias y novedades, separadas de la agenda */}
      <SectionReveal className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-end justify-between gap-4 pb-8 mb-8 border-b border-brand-border">
            <div>
              <Eyebrow n="06">Historias</Eyebrow>
              <h2 className="section-title">Noticias y actualidad</h2>
            </div>
            <Link to="/noticias-y-novedades" className="shrink-0 inline-flex items-center gap-1 text-base text-black hover:text-brand-blue transition-colors">
              Ver todas <ArrowRight className="w-[18px] h-[18px]" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
            {news.map((item) => (
              <Link key={item.id} to={`/noticia/${item.id}`} className="group flex flex-col gap-4">
                <div className="relative aspect-[16/10] bg-brand-gray flex items-center justify-center overflow-hidden">
                  <span className="text-white/20 font-bold text-lg">Imagen</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-2 text-base font-bold text-brand-blue">{NEWS_PILLAR[item.category] && <span className={`w-2.5 h-2.5 ${PILLARS[NEWS_PILLAR[item.category]!].dot}`} title={PILLARS[NEWS_PILLAR[item.category]!].label} />}{item.category}</span>
                  <span className="text-sm text-brand-muted">•</span>
                  <span className="text-sm text-brand-muted">{item.date}</span>
                </div>
                <h3 className="text-xl md:text-2xl font-bold leading-[1.3] text-brand-gray group-hover:text-brand-blue transition-colors">{item.title}</h3>
                <p className="text-base leading-[1.35] text-brand-gray/80">{item.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* 07 · Motivos de orgullo — cierre: lo que la biblioteca hace posible */}
      <SectionReveal className="bg-brand-light py-16 md:py-20 border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-3xl mb-10 md:mb-12">
            <Eyebrow n="07">Motivos de orgullo</Eyebrow>
            <h2 className="section-title">Lo que hacemos <span className="text-brand-green">posible</span></h2>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRIDE.map((p) => (
              <li key={p.path} className="relative bg-white p-6 md:p-8 flex flex-col justify-between gap-8 shadow-card">
                <span className={`absolute top-0 inset-x-0 h-1 ${PILLARS[p.pillar].bar}`} aria-hidden="true" />
                <p className="text-xl md:text-2xl font-bold leading-[1.3] text-brand-gray">{p.text}</p>
                <Link to={p.path} className="self-start inline-flex items-center gap-1 text-sm font-bold text-brand-blue hover:text-black transition-colors">
                  {p.cta} <ArrowRight className="w-4 h-4" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-12 text-center text-base text-brand-gray">
            ¿No encuentras lo que buscas?{' '}
            <Link to="/contacto" className="font-bold text-brand-blue underline underline-offset-4 hover:text-black transition-colors">
              Habla con un bibliotecario
            </Link>
          </p>
        </div>
      </SectionReveal>
    </div>
  );
}
