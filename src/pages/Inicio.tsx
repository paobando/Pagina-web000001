import React from 'react';
import { Search, Book, Database, FileText, ArrowRight, Newspaper, GraduationCap, ChevronDown, Video, DoorOpen, Laptop, ExternalLink, Quote } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { SectionReveal } from '../components/UI';
import BookSlider from '../components/BookSlider';
import PisosExplorer from '../components/PisosExplorer';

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

type Pillar = 'investigacion' | 'creatividad' | 'cultura';

/** Cada pilar vive en un piso; su color viene del elemento de ese piso. */
const PILLARS: Record<Pillar, { label: string; bar: string; dot: string; chipDark: string; symbol: string }> = {
  investigacion: { label: 'Investigación', bar: 'bg-aire', dot: 'bg-aire ring-1 ring-black/20', chipDark: 'bg-aire/15 text-aire', symbol: simboloAire },
  creatividad: { label: 'Creatividad', bar: 'bg-agua', dot: 'bg-agua', chipDark: 'bg-agua/30 text-[#B4B8F0]', symbol: simboloAgua },
  cultura: { label: 'Cultura', bar: 'bg-tierra', dot: 'bg-tierra', chipDark: 'bg-tierra/15 text-tierra', symbol: simboloTierra },
};

// 02 · Lee, consulta y toma prestado: cuadritos cortos al estilo LAPL (ícono + 1–2 palabras).
const BORROW_TILES: { label: string; path: string; externalUrl?: string; icon: React.ReactNode }[] = [
  { label: 'Catálogo', path: '/catalogo-publico', externalUrl: 'https://biblioteca2.icesi.edu.co/cgi-olib/', icon: <Book className="w-6 h-6" strokeWidth={1.5} /> },
  { label: 'Bases de datos', path: '/bases-de-datos', icon: <Database className="w-6 h-6" strokeWidth={1.5} /> },
  { label: 'Repositorio', path: '/repositorio-academico', icon: <FileText className="w-6 h-6" strokeWidth={1.5} /> },
  { label: 'Salas', path: '/reserva-de-salas', icon: <DoorOpen className="w-6 h-6" strokeWidth={1.5} /> },
  { label: 'Portátiles', path: '/prestamo-de-recursos-moviles', icon: <Laptop className="w-6 h-6" strokeWidth={1.5} /> },
];

// Horario numérico para el estado en vivo del hero (horas de 24 h). 0 = domingo.
const OPEN_HOURS: Record<number, [number, number] | null> = { 0: null, 1: [7, 21], 2: [7, 21], 3: [7, 21], 4: [7, 21], 5: [7, 21], 6: [8, 17] };
const WEEKDAYS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

/** "7 a.m.", "9:00 p.m." → hora legible a partir de un número de 24 h. */
function formatHour(h: number) {
  const suffix = h < 12 ? 'a.m.' : 'p.m.';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:00 ${suffix}`;
}

/** Estado de la biblioteca ahora mismo: abierta (y a qué hora cierra) o cuándo vuelve a abrir. */
function openStatus(now: Date): { open: boolean; text: string } {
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

/** Fecha a `offset` días de hoy; si cae domingo (cerrado) pasa al lunes. */
function daysFromNow(offset: number) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  if (offset >= 0 && d.getDay() === 0) d.setDate(d.getDate() + 1);
  return d;
}

/* "Esta semana": agenda y tema del mes fusionados. 1 destacado + 2 próximos. */
/* Fechas relativas a hoy para que el prototipo nunca se vea desactualizado.  */
/* Ids = los de Agenda.tsx. La cita y el nombre son contenido de ejemplo.     */
type WeekEvent = { id: number; pillar: Pillar; floor: 1 | 2 | 3; title: string; offset: number; time: string; place: string };
const WEEK_EVENTS: WeekEvent[] = [
  { id: 2, pillar: 'cultura', floor: 1, title: 'Club de lectura: Voces latinoamericanas', offset: 2, time: '4:00 p.m.', place: 'Piso 1 · Raíces' },
  { id: 1, pillar: 'investigacion', floor: 3, title: 'Taller: cita en APA, 7.ª edición', offset: 1, time: '10:00 a.m.', place: 'Piso 3 · Sala Colibrí' },
  { id: 4, pillar: 'creatividad', floor: 2, title: 'Exposición: Patrimonio del Valle', offset: 4, time: '8:00 a.m.', place: 'Piso 2 · Sala ballena jorobada' },
];
const FEATURED_STORY = {
  description: 'Una tarde al mes leemos y conversamos sobre autores de la región. No necesitas haber terminado el libro ni ser parte de Icesi.',
  quote: 'Llegué buscando un libro para una clase y me quedé por las conversaciones del jueves.',
  who: 'Valentina, estudiante de Diseño',
};
const WEEK_COUNT = 8;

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
    { id: 0, title: 'Nuevas bases de datos especializadas en medicina', daysAgo: 2, category: 'Recursos', excerpt: 'Cinco plataformas nuevas para la Facultad de Ciencias de la Salud.' },
    { id: 1, title: 'Exposición fotográfica: Caminos del Valle', daysAgo: 5, category: 'Cultura', excerpt: 'El Valle del Cauca visto por estudiantes de artes y diseño.' },
    { id: 2, title: 'Horarios especiales por temporada de exámenes', daysAgo: 9, category: 'Servicios', excerpt: 'Ampliamos el horario nocturno para el cierre de semestre.' },
  ];

  const status = openStatus(new Date());
  const [featured, ...upcoming] = WEEK_EVENTS;
  const featuredDate = daysFromNow(featured.offset);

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
          </motion.div>
          <p className="mt-4 inline-flex items-center gap-2 text-sm text-brand-gray" aria-live="polite">
            <span className={`w-2 h-2 rounded-full ${status.open ? 'bg-tierra' : 'bg-brand-muted'}`} aria-hidden="true" />
            {status.text}
          </p>
          </div>
          <div className="hidden lg:block lg:col-span-5" aria-hidden="true">
            <img src={ilustracionTerritorio} alt="" className="w-full max-w-[440px] ml-auto opacity-35" />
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
                Lee, consulta y <span className="text-brand-purple">toma prestado</span>
              </h2>
            </div>
            <Link to="/servicios-y-prestamos" className="shrink-0 inline-flex items-center gap-1 text-base text-black hover:text-brand-blue transition-colors">
              Todos los servicios <ArrowRight className="w-[18px] h-[18px]" />
            </Link>
          </div>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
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

      {/* Esta semana — agenda y tema del mes en un solo bloque: 1 destacado con una voz real + 2 próximos */}
      <SectionReveal className="bg-black text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <Eyebrow dark>Esta semana</Eyebrow>
              <h2 className="section-title !text-white">Encuentra tu <span className="text-fuego">próximo plan</span></h2>
            </div>
            <Link to="/agenda" className="shrink-0 inline-flex items-center gap-1 text-base text-white hover:text-brand-yellow transition-colors">
              Ver las {WEEK_COUNT} actividades de la semana <ArrowRight className="w-[18px] h-[18px]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Destacado */}
            <Link to={`/agenda/evento/${featured.id}`} className="group lg:col-span-7 relative flex flex-col gap-6 border border-brand-gray-400 hover:border-white p-6 md:p-10 transition-colors">
              <span className={`absolute top-0 inset-x-0 h-1 ${PILLARS[featured.pillar].bar}`} aria-hidden="true" />
              <span className="flex items-center justify-between gap-3">
                <span className="chip bg-fuego text-black font-bold">Abierto a todos</span>
                <img src={PILLARS[featured.pillar].symbol} alt="" className="w-8 h-8 opacity-80" />
              </span>
              <span className="flex items-end gap-4">
                <span className="text-6xl md:text-7xl font-bold leading-none tabular-nums">{featuredDate.getDate()}</span>
                <span className="text-base leading-tight text-white/80 pb-1.5">{cap(WEEKDAYS[featuredDate.getDay()])}<br />{featured.time}</span>
              </span>
              <span className="flex flex-col gap-3">
                <span className="text-2xl md:text-[32px] font-bold leading-[1.2] group-hover:text-brand-yellow transition-colors">{featured.title}</span>
                <span className="text-base leading-[1.4] text-white/80 max-w-xl">{FEATURED_STORY.description}</span>
              </span>
              <span className="flex gap-3 border-l-2 border-fuego pl-4 max-w-xl">
                <Quote className="w-5 h-5 shrink-0 text-fuego mt-0.5" aria-hidden="true" />
                <span className="flex flex-col gap-1">
                  <span className="text-lg font-extralight leading-[1.35]">{FEATURED_STORY.quote}</span>
                  <span className="text-sm text-white/70">{FEATURED_STORY.who}</span>
                </span>
              </span>
              <span className="self-start mt-auto inline-flex items-center gap-1 h-10 px-4 bg-white text-black text-sm font-bold group-hover:bg-brand-yellow transition-colors">
                Quiero ir <ArrowRight className="w-4 h-4" />
              </span>
            </Link>

            {/* Próximos */}
            <ul className="lg:col-span-5 flex flex-col gap-6">
              {upcoming.map((e) => {
                const d = daysFromNow(e.offset);
                return (
                  <li key={e.id}>
                    <Link to={`/agenda/evento/${e.id}`} className="group relative flex gap-5 border border-brand-gray-400 hover:border-white p-6 transition-colors">
                      <span className={`absolute top-0 inset-x-0 h-1 ${PILLARS[e.pillar].bar}`} aria-hidden="true" />
                      <span className="flex flex-col items-center shrink-0 w-14">
                        <span className="text-4xl font-bold leading-none tabular-nums">{d.getDate()}</span>
                        <span className="text-sm text-white/70 mt-1">{MONTHS[d.getMonth()]}</span>
                      </span>
                      <span className="flex flex-col gap-2 min-w-0">
                        <span className="text-sm text-white/70">{cap(WEEKDAYS[d.getDay()])} · {e.time}</span>
                        <span className="text-lg font-bold leading-[1.3] group-hover:text-brand-yellow transition-colors">{e.title}</span>
                        <span className="text-sm text-white/70">{e.place}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </SectionReveal>

      {/* Para leer — sube: es lo que más invita a quedarse. Chips de ánimo + recomendaciones con nombre */}
      <BookSlider
        compact
        moods
        className="py-16 md:py-20 bg-white"
        eyebrow={<Eyebrow>Para leer</Eyebrow>}
        title={<>Lo nuevo en los <span className="text-brand-blue">estantes</span></>}
      />

      {/* Visítanos por pisos — cada piso se abre aquí mismo y dice qué pasa esta semana */}
      <SectionReveal className="bg-brand-light py-16 md:py-24 border-y border-brand-border">
        <PisosExplorer
          eyebrow={<Eyebrow>Territorio de saberes</Eyebrow>}
          thisWeek={Object.fromEntries(WEEK_EVENTS.map((e) => {
            const d = daysFromNow(e.offset);
            return [e.floor, { id: e.id, title: e.title, when: `${cap(WEEKDAYS[d.getDay()])} ${d.getDate()} · ${e.time}` }];
          }))}
        />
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
              const d = daysFromNow(-item.daysAgo);
              const pillar = NEWS_PILLAR[item.category];
              return (
                <li key={item.id}>
                  <Link to={`/noticia/${item.id}`} className="group h-full flex flex-col gap-2 py-5 md:pt-5 border-t border-brand-border">
                    <span className="flex items-center gap-2 text-sm">
                      <span className={`w-2.5 h-2.5 ${pillar ? PILLARS[pillar].dot : 'bg-brand-blue'}`} aria-hidden="true" />
                      <span className="font-bold text-brand-gray">{item.category}</span>
                      <span className="text-brand-muted">· {d.getDate()} {MONTHS[d.getMonth()]}</span>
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
