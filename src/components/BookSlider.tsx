import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, BookOpen, X, MapPin, CheckCircle, HelpCircle, Bookmark, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BookCopy {
  barcode: string;
  type: string;
  status: 'Disponible' | 'En Préstamo';
  returnDate?: string;
}

type Mood = 'desconectar' | 'aprender' | 'corto';

interface Book {
  id: number;
  title: string;
  author: string;
  category: string;
  categoryLabel: string;
  year: string;
  rating: number;
  /** Quién lo recomienda (reemplaza las estrellas: una biblioteca recomienda, no califica). Contenido de ejemplo. */
  recommendedBy: string;
  moods: Mood[];
  /** Portada real; si falla, se usa la tipográfica con accentColor. */
  coverUrl?: string;
  accentColor: string;
  synopsis: string;
  pages: number;
  isbn: string;
  location: string;
  callNumber: string;
  available: boolean;
  copies: string;
  copiesList?: BookCopy[];
}

// Portadas reales desde Open Library (por id de portada). Si no cargan, se ve la portada tipográfica.
const cover = (id: number) => `https://covers.openlibrary.org/b/id/${id}-M.jpg`;

const BOOKS_DATA: Book[] = [
  {
    id: 1,
    title: 'Cien años de soledad',
    author: 'Gabriel García Márquez',
    category: 'literatura',
    categoryLabel: 'Ficción & Ensayo',
    year: '1967',
    rating: 4.9,
    recommendedBy: 'Laura, piso 2',
    moods: ['desconectar'],
    accentColor: '#5454E9',
    coverUrl: cover(12627383),
    synopsis: 'La historia de siete generaciones de la familia Buendía en Macondo, la obra que llevó el realismo mágico al mundo.',
    pages: 496,
    isbn: '978-0307474728',
    location: 'Piso 2 - Colección General',
    callNumber: 'COL-863.6 G216c',
    available: true,
    copies: '1 de 2 copias disponibles',
    copiesList: [
      { barcode: 'BAR-1001', type: 'Colección General', status: 'Disponible' },
      { barcode: 'BAR-1002', type: 'Colección General', status: 'En Préstamo', returnDate: '15-Dic-2026' }
    ]
  },
  {
    id: 2,
    title: 'El infinito en un junco',
    author: 'Irene Vallejo',
    category: 'literatura',
    categoryLabel: 'Ficción & Ensayo',
    year: '2019',
    rating: 4.9,
    recommendedBy: 'Andrés, referencia',
    moods: ['desconectar', 'aprender'],
    accentColor: '#B83A10',
    coverUrl: cover(9689877),
    synopsis: 'Un viaje por la invención de los libros en el mundo antiguo: de los papiros de Alejandría a las bibliotecas de Roma.',
    pages: 464,
    isbn: '978-8417860790',
    location: 'Piso 2 - Colección General',
    callNumber: 'COL-002.09 V182i',
    available: true,
    copies: '1 de 2 copias disponibles',
    copiesList: [
      { barcode: 'BAR-2001', type: 'Colección General', status: 'Disponible' },
      { barcode: 'BAR-2002', type: 'Colección General', status: 'En Préstamo', returnDate: '15-Dic-2026' }
    ]
  },
  {
    id: 3,
    title: 'Roba como un artista',
    author: 'Austin Kleon',
    category: 'diseno',
    categoryLabel: 'Diseño & Arte',
    year: '2012',
    rating: 4.7,
    recommendedBy: 'Camila, taller de diseño',
    moods: ['aprender', 'corto'],
    accentColor: '#F59E0B',
    coverUrl: cover(14202036),
    synopsis: 'Diez ideas breves para encontrar tu voz creativa a partir de lo que ya admiras. Se lee en una tarde.',
    pages: 176,
    isbn: '978-8490064726',
    location: 'Piso 2 - Sala de lectura creativa',
    callNumber: 'COL-153.35 K64r',
    available: false,
    copies: '0 de 1 copias disponibles',
    copiesList: [
      { barcode: 'BAR-3001', type: 'Colección General', status: 'En Préstamo', returnDate: '12-Dic-2026' }
    ]
  },
  {
    id: 4,
    title: 'De animales a dioses',
    author: 'Yuval Noah Harari',
    category: 'tecnologia',
    categoryLabel: 'Ciencia & Tecno',
    year: '2014',
    rating: 4.8,
    recommendedBy: 'Julián, piso 3',
    moods: ['aprender'],
    accentColor: '#10B981',
    coverUrl: cover(13154716),
    synopsis: 'Cómo una especie sin nada especial llegó a dominar el planeta: una historia breve de la humanidad.',
    pages: 496,
    isbn: '978-8499926223',
    location: 'Piso 3 - Ciencias exactas',
    callNumber: 'COL-909 H323d',
    available: true,
    copies: '1 de 2 copias disponibles',
    copiesList: [
      { barcode: 'BAR-4001', type: 'Colección General', status: 'Disponible' },
      { barcode: 'BAR-4002', type: 'Colección General', status: 'En Préstamo', returnDate: '15-Dic-2026' }
    ]
  },
  {
    id: 5,
    title: 'Economía rosquilla',
    author: 'Kate Raworth',
    category: 'economia',
    categoryLabel: 'Economía & Negocios',
    year: '2018',
    rating: 4.8,
    recommendedBy: 'Andrés, referencia',
    moods: ['aprender'],
    accentColor: '#EC4899',
    coverUrl: cover(14246238),
    synopsis: 'Siete maneras de pensar la economía del siglo XXI para que funcione dentro de los límites del planeta.',
    pages: 384,
    isbn: '978-8449334542',
    location: 'Piso 2 - Colección General',
    callNumber: 'COL-330.1 R263e',
    available: true,
    copies: '1 de 2 copias disponibles',
    copiesList: [
      { barcode: 'BAR-5001', type: 'Colección General', status: 'Disponible' },
      { barcode: 'BAR-5002', type: 'Colección General', status: 'En Préstamo', returnDate: '15-Dic-2026' }
    ]
  },
  {
    id: 6,
    title: 'La vorágine',
    author: 'José Eustasio Rivera',
    category: 'literatura',
    categoryLabel: 'Ficción & Ensayo',
    year: '1924',
    rating: 4.7,
    recommendedBy: 'Laura, piso 2',
    moods: ['desconectar', 'corto'],
    accentColor: '#1F7A45',
    coverUrl: cover(2270418),
    synopsis: 'Arturo Cova huye con Alicia hacia los Llanos y termina atrapado en la selva y las caucherías. Un clásico colombiano.',
    pages: 287,
    isbn: '978-9583005468',
    location: 'Piso 2 - Colección General',
    callNumber: 'COL-Co863.4 R621v',
    available: true,
    copies: '1 de 2 copias disponibles',
    copiesList: [
      { barcode: 'BAR-6001', type: 'Colección General', status: 'Disponible' },
      { barcode: 'BAR-6002', type: 'Colección General', status: 'En Préstamo', returnDate: '15-Dic-2026' }
    ]
  },
];

// Chips de ánimo (versión compacta de Inicio): una forma breve de descubrir sin más secciones.
const MOODS: { id: Mood | 'todos'; label: string }[] = [
  { id: 'todos', label: 'Todo' },
  { id: 'desconectar', label: 'Quiero desconectarme' },
  { id: 'aprender', label: 'Quiero aprender algo nuevo' },
  { id: 'corto', label: 'Algo corto para hoy' },
];

// Portada: el color del libro de fondo y tinta que pase contraste AA sobre él.
const WHITE_INK = new Set(['#5454E9', '#B83A10', '#1F7A45']);

const CATEGORIES = [
  { id: 'todos', label: 'Todos' },
  { id: 'mas-consultados', label: 'Más prestados' },
  { id: 'literatura', label: 'Ficción & Ensayo' },
  { id: 'tecnologia', label: 'Ciencia & Tecno' },
  { id: 'diseno', label: 'Diseño & Arte' },
  { id: 'economia', label: 'Economía & Negocios' }
];

type BookSliderProps = {
  eyebrow?: React.ReactNode;
  /** Reemplaza el título por defecto ("Novedades bibliográficas"). */
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Clases de la sección; por defecto, fondo blanco con borde superior. */
  className?: string;
  /** Versión corta: portadas pequeñas, sin descripción ni filtros. */
  compact?: boolean;
  /** Muestra los chips de ánimo encima del carrusel. */
  moods?: boolean;
};

/** Portada real (Open Library); mientras carga o si falla, la tipográfica con el color del libro. */
export function BookCover({ book }: { book: Book }) {
  const [failed, setFailed] = useState(false);
  const ink = WHITE_INK.has(book.accentColor) ? '#fff' : '#000';
  return (
    <div
      className="aspect-[2/3] relative overflow-hidden mb-3 shadow-md transition-transform duration-300 group-hover/book:-translate-y-2 group-hover/book:shadow-lg"
      style={{ backgroundColor: book.accentColor, color: ink }}
    >
      {/* Tipográfica: queda debajo de la imagen y aparece si la imagen no carga */}
      <div className="absolute inset-0 flex flex-col justify-between p-4">
        <span className="absolute left-0 inset-y-0 w-2 bg-black/15" aria-hidden="true" />
        <span className="text-xs font-bold uppercase tracking-wider opacity-80 pl-1">{book.categoryLabel}</span>
        <span className="text-lg md:text-xl font-bold leading-[1.15] line-clamp-4 pl-1">{book.title}</span>
        <span className="text-xs font-bold pl-1 truncate">{book.author.split(',')[0]}</span>
      </div>
      {book.coverUrl && !failed && (
        <img
          src={book.coverUrl}
          alt={`Portada de ${book.title}`}
          loading="lazy"
          onError={() => setFailed(true)}
          onLoad={(e) => { if (e.currentTarget.naturalWidth < 10) setFailed(true); }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
    </div>
  );
}

/** Busca un libro del catálogo de ejemplo por título. */
export const findBook = (title: string) => BOOKS_DATA.find((b) => b.title === title);

/** Un libro real por pilar, para "También te puede interesar". */
export function bookForPillar(p: 'investigacion' | 'creatividad' | 'cultura') {
  const title = { investigacion: 'De animales a dioses', creatividad: 'Roba como un artista', cultura: 'Cien años de soledad' }[p];
  return BOOKS_DATA.find((b) => b.title === title)!;
}

export default function BookSlider({ eyebrow, title, description, className, compact = false, moods = false }: BookSliderProps = {}) {
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [selectedMood, setSelectedMood] = useState<Mood | 'todos'>('todos');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const filteredBooks = BOOKS_DATA.filter(book => {
    if (selectedMood !== 'todos' && !book.moods.includes(selectedMood)) return false;
    if (selectedCategory === 'todos') return true;
    if (selectedCategory === 'mas-consultados') return book.rating >= 4.8;
    return book.category === selectedCategory;
  });

  // Tracks horizontal scroll progress for the progress indicator
  const handleScroll = () => {
    if (!sliderRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
    const totalScrollable = scrollWidth - clientWidth;
    if (totalScrollable <= 0) {
      setScrollProgress(0);
      return;
    }
    setScrollProgress((scrollLeft / totalScrollable) * 100);
  };

  const scroll = (direction: 'left' | 'right') => {
    if (!sliderRef.current) return;
    const { clientWidth } = sliderRef.current;
    const scrollAmount = direction === 'left' ? -clientWidth * 0.75 : clientWidth * 0.75;
    sliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  useEffect(() => {
    // Reset indicators when filtering
    if (sliderRef.current) {
      sliderRef.current.scrollLeft = 0;
      setScrollProgress(0);
    }
  }, [selectedCategory, selectedMood]);

  return (
    <section className={`relative overflow-hidden ${className ?? 'py-14 bg-white border-t border-brand-border'}`}>
      {/* Decorative shelf alignment */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-12 right-0 w-[500px] h-[500px] bg-brand-yellow/5 rounded-full blur-[140px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className={`flex flex-col md:flex-row md:items-end justify-between ${compact ? 'mb-6 gap-4' : 'mb-8 gap-6'}`}>
          <div>
            {eyebrow ?? <p className="eyebrow text-brand-gray">Colección destacada</p>}
            <h2 className={`section-title ${compact && !moods ? '!text-2xl md:!text-[32px] mb-0' : compact ? 'mb-0' : 'mb-3'}`}>
              {title ?? <>Novedades <span className="text-brand-blue">bibliográficas</span></>}
            </h2>
            {!compact && <p className="text-brand-gray/80 text-base leading-[1.3] max-w-2xl">
              {description ?? 'Descubre las adquisiciones más recientes, títulos recomendados y obras más solicitadas por la comunidad.'}
            </p>}
          </div>

          {/* Navigation Handles */}
          <div className="flex gap-3 justify-end items-center">
            <button
              onClick={() => scroll('left')}
              className="w-12 h-12 border border-brand-border hover:border-black hover:bg-black hover:text-white flex items-center justify-center transition-all bg-white"
              aria-label="Anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-12 h-12 border border-brand-border hover:border-black hover:bg-black hover:text-white flex items-center justify-center transition-all bg-white"
              aria-label="Siguiente"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Chips de ánimo */}
        {moods && (
          <div className="flex gap-2 mb-8 overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0" role="group" aria-label="¿Qué quieres leer?">
            {MOODS.map((m) => {
              const on = selectedMood === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setSelectedMood(m.id)}
                  className={`shrink-0 h-10 px-4 text-sm border cursor-pointer transition-colors ${
                    on ? 'bg-black border-black text-white font-bold' : 'bg-white border-brand-border text-brand-gray hover:border-brand-gray'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Category Filters Grid */}
        <div className={`${compact ? 'hidden' : 'flex'} flex-wrap gap-2 md:gap-3 mb-12 overflow-x-auto pb-2 no-scrollbar`}>
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 text-xs border transition-all duration-200 ${
                selectedCategory === cat.id
                  ? 'bg-black border-black text-white'
                  : 'bg-white border-brand-border text-brand-gray/70 hover:text-brand-blue hover:border-brand-blue'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Slider Containment */}
        <div className="relative group/track">
          <div
            ref={sliderRef}
            onScroll={handleScroll}
            className={`flex ${compact ? 'gap-5 pb-6' : 'gap-8 pb-12'} overflow-x-auto snap-x snap-mandatory cursor-grab active:cursor-grabbing no-scrollbar scroll-smooth`}
            style={{ scrollbarWidth: 'none' }}
          >
            <AnimatePresence mode="popLayout">
              {filteredBooks.map((book, idx) => (
                <motion.div
                  key={book.id}
                  layout
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className={`snap-start shrink-0 select-none ${compact ? 'w-[150px] md:w-[170px]' : 'w-[280px] md:w-[320px]'}`}
                >
                  <div 
                    onClick={() => setSelectedBook(book)}
                    className="flex flex-col group/book cursor-pointer text-left h-full"
                  >
                    {compact ? (
                      <>
                        <BookCover book={book} />
                        <div className="flex flex-col gap-1 px-0.5">
                          <span className="text-sm text-brand-gray leading-[1.3]">
                            <span className="text-brand-gray/70">Recomienda </span><span className="font-bold">{book.recommendedBy}</span>
                          </span>
                          <span className={`inline-flex items-center gap-1.5 text-xs font-bold ${book.available ? 'text-tierra-ink' : 'text-fuego-ink'}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${book.available ? 'bg-tierra' : 'bg-fuego'}`} aria-hidden="true" />
                            {book.available ? 'Disponible' : 'Prestado'}
                          </span>
                        </div>
                      </>
                    ) : (
                    <>
                    {/* Visual 3D Book Cover Simulator */}
                    <div className={`aspect-[3/4] rounded-2xl relative ${compact ? '' : 'mb-6'} overflow-hidden transition-all duration-500 transform group-hover/book:-translate-y-4 group-hover/book:rotate-[-2deg] group-hover/book:shadow-[0_24px_45px_0_rgba(0,0,0,0.12)] bg-brand-light border border-brand-border flex flex-col justify-between ${compact ? 'p-4 mb-3' : 'p-7'} shadow-md`}>
                      
                      {/* Paper Thickness/Edge Simulation (Modern Wireframe Detail) */}
                      <div className="absolute right-0 top-0 w-3 h-full bg-slate-100 opacity-60 border-l border-brand-border/40 origin-right transform tracking-normal skew-y-3 z-10" />
                      <div className="absolute left-0 top-0 w-2 h-full bg-black/10 rounded-l-2xl z-20 pointer-events-none" />

                      {/* Spine shading accent */}
                      <div className="absolute left-2.5 top-0 w-[1px] h-full bg-white/20 z-10" />

                      {/* Dynamic accent sidebar bar */}
                      <div 
                        className="absolute top-0 left-0 w-[6px] h-full"
                        style={{ backgroundColor: book.accentColor }}
                      />

                      {/* Top Row: Year and Star */}
                      <div className="flex justify-between items-center relative z-10">
                        <span className="text-xs font-black uppercase tracking-[0.2em] opacity-40">
                          {book.categoryLabel}
                        </span>

                      </div>

                      {/* Cover Core Content */}
                      <div className="my-auto relative z-10 pt-4">
                        <span className="text-xs font-black uppercase text-brand-blue tracking-widest mb-1.5 block">
                          EDICIÓN {book.year}
                        </span>
                        <h4 className={`${compact ? 'text-sm' : 'text-xl md:text-2xl'} font-black text-brand-gray leading-tight tracking-tight line-clamp-3 group-hover/book:text-brand-blue transition-colors`}>
                          {book.title}
                        </h4>
                        <p className="text-gray-500 text-xs font-semibold uppercase tracking-widest mt-3 whitespace-nowrap overflow-hidden text-ellipsis">
                          {book.author}
                        </p>
                      </div>

                      {/* Bottom Details panel */}
                      <div className={`${compact ? 'hidden' : 'flex'} items-center justify-between border-t border-brand-border/50 pt-4 mt-2 relative z-10`}>
                        <span className="text-xs font-bold text-gray-500">
                          {book.pages} Páginas
                        </span>
                        <span className={`text-xs font-black uppercase tracking-wider px-2 py-1 rounded-xs border ${
                          book.available 
                            ? 'bg-green-50 border-green-200 text-green-700' 
                            : 'bg-amber-50 border-amber-200 text-amber-700'
                        }`}>
                          {book.available ? 'Disponible' : 'En Préstamo'}
                        </span>
                      </div>
                    </div>

                    {/* Meta labels outside cover: floor and call number (piso y signatura) */}
                    <div className="px-1 mt-1">
                      <h5 className={`${compact ? 'text-sm' : 'text-base'} font-bold text-brand-gray mb-1.5 line-clamp-1 group-hover/book:text-brand-blue transition-colors`}>
                        {book.title}
                      </h5>
                      <div className={`${compact ? 'hidden' : 'flex'} items-center gap-1.5 text-xs font-semibold text-gray-700 bg-slate-50 border border-slate-200 px-2 py-1 rounded-md mb-2`}>
                        <MapPin className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                        <span className="font-bold text-gray-900">{book.location.split(' - ')[0]}</span>
                        <span className="text-gray-300">·</span>
                        <span className="font-mono text-xs text-gray-600 font-bold tracking-tight">{book.callNumber}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className={`text-gray-500 font-medium truncate ${compact ? 'max-w-[90px]' : 'max-w-[170px]'}`}>{book.author}</span>
                        <span className={`font-black uppercase tracking-wider flex items-center gap-1 ${book.available ? 'text-green-600' : 'text-amber-600'}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${book.available ? 'bg-green-500' : 'bg-amber-500'}`} />
                          {book.available ? 'Disponible' : 'Prestado'}
                        </span>
                      </div>
                    </div>
                    </>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Smooth shadow fade on margins */}
          <div className="absolute top-0 right-0 w-8 h-full bg-gradient-to-l from-white to-transparent pointer-events-none opacity-0 group-hover/track:opacity-100 transition-opacity" />
          <div className="absolute top-0 left-0 w-8 h-full bg-gradient-to-r from-white to-transparent pointer-events-none opacity-0 group-hover/track:opacity-100 transition-opacity" />
        </div>

        {/* Slidable Progress Scrollbar Indicator bar */}
        <div className="max-w-md mx-auto h-[3px] bg-slate-100 rounded-full mt-4 overflow-hidden relative">
          <motion.div
            className="absolute top-0 left-0 h-full bg-brand-blue"
            animate={{ width: `${scrollProgress}%` }}
            transition={{ type: 'tween', ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Slide-out Sidebar Inspector Panel Drawer (AnimatePresence details modal) */}
      <AnimatePresence>
        {selectedBook && (
          <>
            {/* Backdrop filter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedBook(null)}
              className="fixed inset-0 bg-black z-50 cursor-zoom-out"
            />

            {/* Cabinet body */}
            <motion.div
              initial={{ x: '100%', filter: 'blur(5px)' }}
              animate={{ x: 0, filter: 'blur(0px)' }}
              exit={{ x: '100%', filter: 'blur(5px)' }}
              transition={{ type: 'spring', damping: 24, stiffness: 180 }}
              className="fixed top-0 right-0 h-full w-full max-w-lg bg-white shadow-2xl z-50 overflow-y-auto flex flex-col border-l border-brand-border"
            >
              {/* Cover visual header */}
              <div className="p-8 md:p-10 border-b border-brand-border relative flex flex-col justify-between" style={{ borderTop: `8px solid ${selectedBook.accentColor}` }}>
                {/* Dismiss control */}
                <div className="flex justify-between items-center mb-10">
                  <div className="flex items-center gap-2 bg-brand-light/70 px-4 py-1.5 border border-brand-border rounded-full">
                    <BookOpen className="w-3.5 h-3.5 text-brand-blue" />
                    <span className="text-xs font-black uppercase tracking-widest text-[#333]">Consulta Biblioteca</span>
                  </div>
                  <button
                    onClick={() => setSelectedBook(null)}
                    className="w-10 h-10 border border-brand-border hover:border-brand-gray flex items-center justify-center transition-all bg-white text-brand-gray cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex gap-6 items-start">
                  {/* Book structural blueprint cover (mini) */}
                  <div className="w-28 md:w-32 aspect-[3/4] bg-brand-light border border-brand-border shadow-md rounded-lg p-4 shrink-0 relative flex flex-col justify-between overflow-hidden">
                    <div className="absolute left-0 top-0 w-[4px] h-full" style={{ backgroundColor: selectedBook.accentColor }} />
                    <span className="text-xs font-black uppercase text-gray-500">{selectedBook.year}</span>
                    <h5 className="text-xs font-black text-brand-gray leading-tight line-clamp-3">{selectedBook.title}</h5>
                    <span className="text-xs font-bold text-brand-blue uppercase overflow-hidden text-ellipsis whitespace-nowrap">{selectedBook.author.split(',')[0]}</span>
                  </div>

                   {/* Core detail summary */}
                  <div className="flex-grow">
                    <span className="text-xs font-black uppercase text-brand-blue tracking-[0.22em] mb-1.5 block">
                      {selectedBook.categoryLabel}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-black text-brand-gray leading-tight tracking-tight mb-2">
                      {selectedBook.title}
                    </h3>
                    <p className="text-brand-gray font-bold text-sm">
                      Por <span className="underline decoration-brand-blue/30">{selectedBook.author}</span>
                    </p>
                    <p className="text-sm text-brand-gray mt-2 mb-3">
                      Recomienda <span className="font-bold">{selectedBook.recommendedBy}</span>
                    </p>

                    {/* Integrated Quick Badges: Availability Status and Physical Location */}
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider px-2.5 py-1 rounded-sm border ${
                        selectedBook.available 
                          ? 'bg-green-50 border-green-200 text-green-700' 
                          : 'bg-amber-50 border-amber-200 text-amber-700'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${selectedBook.available ? 'bg-green-500' : 'bg-amber-500'}`} />
                        {selectedBook.available ? 'Disponible' : 'En Préstamo'}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider px-2.5 py-1 rounded-sm border bg-slate-50 border-slate-200 text-slate-600">
                        <MapPin className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                        {selectedBook.location.split(' - ')[0]}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Central Information Stack */}
              <div className="p-8 md:p-10 flex-grow space-y-8">
                {/* Synopsis box */}
                <div>
                  <h4 className="text-xs font-black uppercase text-gray-500 tracking-widest mb-3">Sinopsis del Libro</h4>
                  <p className="text-gray-500 text-sm leading-relaxed p-5 bg-brand-light border border-brand-border rounded-xl">
                    {selectedBook.synopsis}
                  </p>
                </div>

                {/* Library location and status system - Beautiful Single Panel */}
                <div className="border border-brand-border rounded-xl overflow-hidden bg-white shadow-xs">
                  <div className="bg-brand-light border-b border-brand-border px-4 py-3 flex items-center justify-between gap-2 flex-nowrap">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <MapPin className="w-4 h-4 text-brand-blue shrink-0" />
                      <span className="text-[11px] font-black text-brand-gray uppercase tracking-wide whitespace-nowrap truncate">Localización en Biblioteca</span>
                    </div>
                    <span className="text-[11px] font-mono font-bold bg-white border border-brand-border px-2 py-1 text-brand-gray rounded-sm shadow-2xs whitespace-nowrap shrink-0">
                      Código: {selectedBook.callNumber}
                    </span>
                  </div>
                  
                  <div className="px-4 py-4 flex flex-row justify-between items-center gap-3 flex-nowrap">
                    <div className="min-w-0">
                      <h5 className="text-[11px] font-black uppercase text-gray-500 tracking-wide mb-0.5 whitespace-nowrap">Ubicación de Colección</h5>
                      <p className="text-sm font-black text-brand-gray whitespace-nowrap truncate">{selectedBook.location}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className={`inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wide px-2.5 py-1 whitespace-nowrap ${
                        selectedBook.available 
                          ? 'bg-green-50 text-green-700 border border-green-200' 
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${selectedBook.available ? 'bg-green-500' : 'bg-amber-500'}`} />
                        {selectedBook.copies.split(/ copias/i)[0]} disponibles
                      </span>
                    </div>
                  </div>
                </div>

                {/* Detailed Copies / Ejemplares Table */}
                {selectedBook.copiesList && selectedBook.copiesList.length > 0 && (
                  <div className="pt-4 border-t border-brand-border">
                    <div className="flex justify-between items-center gap-2 mb-4">
                      <h4 className="text-xs font-black uppercase text-gray-500 tracking-widest whitespace-nowrap">Ejemplares Físicos</h4>
                      <span className="text-xs font-black uppercase tracking-wider text-brand-blue bg-brand-blue/5 border border-brand-blue/20 px-2.5 py-1 rounded-sm whitespace-nowrap">
                        Total: {selectedBook.copiesList.length} {selectedBook.copiesList.length === 1 ? 'ejemplar' : 'ejemplares'}
                      </span>
                    </div>
                    
                    <div className="border border-brand-border overflow-x-auto rounded-lg bg-white shadow-xs">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-brand-light border-b border-brand-border text-xs font-black uppercase tracking-wider text-gray-500">
                            <th className="py-2.5 px-3 whitespace-nowrap">Código</th>
                            <th className="py-2.5 px-3 whitespace-nowrap">Tipo de Ítem</th>
                            <th className="py-2.5 px-3 text-right whitespace-nowrap">Estado</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-brand-border text-xs">
                          {selectedBook.copiesList.map((copy, idx) => (
                            <tr key={idx} className="hover:bg-brand-light/30 transition-colors">
                              <td className="py-3 px-3 font-mono font-bold text-brand-gray whitespace-nowrap">{copy.barcode}</td>
                              <td className="py-3 px-3 font-medium text-gray-500 whitespace-nowrap">
                                <span className="inline-block px-2 py-0.5 bg-gray-50 border border-gray-200 text-xs rounded-sm uppercase tracking-wide whitespace-nowrap">
                                  {copy.type}
                                </span>
                              </td>
                              <td className="py-3 px-3 text-right whitespace-nowrap">
                                {copy.status === 'Disponible' ? (
                                  <span className="inline-flex items-center gap-1.5 text-green-600 font-bold justify-end whitespace-nowrap">
                                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0"></span>
                                    Disponible
                                  </span>
                                ) : (
                                  <span className="inline-flex flex-col text-amber-600 font-bold items-end leading-none whitespace-nowrap">
                                    <span className="inline-flex items-center gap-1.5">
                                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0"></span>
                                      En Préstamo
                                    </span>
                                    {copy.returnDate && (
                                      <span className="text-xs text-gray-500 font-bold uppercase tracking-wider mt-1 block whitespace-nowrap">
                                        Devolución: {copy.returnDate}
                                      </span>
                                    )}
                                  </span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* technical metadata */}
                <div className="pt-4 border-t border-brand-border">
                  <h4 className="text-xs font-black uppercase text-gray-500 tracking-widest mb-3.5">Detalles Técnicos</h4>
                  <div className="grid grid-cols-2 gap-y-3.5 text-xs text-gray-500 font-medium">
                    <div>
                      <span className="block text-gray-500 uppercase tracking-widest text-xs">ISBN-13</span>
                      <span className="font-bold text-brand-gray">{selectedBook.isbn}</span>
                    </div>
                    <div>
                      <span className="block text-gray-500 uppercase tracking-widest text-xs">Año Publicación</span>
                      <span className="font-bold text-brand-gray">{selectedBook.year}</span>
                    </div>
                    <div>
                      <span className="block text-gray-500 uppercase tracking-widest text-xs">Extensión</span>
                      <span className="font-bold text-brand-gray">{selectedBook.pages} páginas</span>
                    </div>
                    <div>
                      <span className="block text-gray-500 uppercase tracking-widest text-xs">Suscripción</span>
                      <span className="font-bold text-brand-blue">Ecosistema Físico & Digital</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions panel */}
              <div className="p-8 md:p-10 border-t border-brand-border bg-brand-light flex gap-3.5 sticky bottom-0">
                <button 
                  onClick={() => alert(`El comando de reserva para "${selectedBook.title}" ha sido enviado. Por favor inicia sesión para completar la reserva física.`)}
                  className="wireframe-button-primary hover:scale-[1.02] transform transition-transform active:scale-[0.98] cursor-pointer flex-grow text-xs uppercase tracking-wider py-4"
                >
                  Reservar Copia
                </button>
                <button 
                  onClick={() => alert(`Enlace directo al catálogo virtual copiado para "${selectedBook.title}".`)}
                  className="w-12 h-12 border border-brand-border hover:border-brand-blue hover:text-brand-blue flex items-center justify-center transition-all bg-white shrink-0 shadow-sm cursor-pointer"
                  title="Compartir recurso"
                >
                  <Share2 className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => alert(`Ponte en contacto con referencia al código ${selectedBook.callNumber} para asistencia.`)}
                  className="w-12 h-12 border border-brand-border hover:border-brand-blue hover:text-brand-blue flex items-center justify-center transition-all bg-white shrink-0 shadow-sm cursor-pointer"
                  title="Ayuda bibliotecaria"
                >
                  <HelpCircle className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
