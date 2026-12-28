import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X, MapPin, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MEDIOS, urlBusqueda } from '../constants/enlaces';

type Categoria = 'diseno' | 'literatura' | 'ensayo';

interface Book {
  id: number;
  title: string;
  author: string;
  category: Categoria;
  categoryLabel: string;
  /** Portada publicada en el sitio al aire; si falla, se usa la tipográfica con accentColor. */
  coverUrl: string;
  accentColor: string;
  /** Solo cuando el sitio al aire los publica. */
  callNumber?: string;
  floor?: 2 | 3;
}

/*
 * Novedades bibliográficas publicadas en www.icesi.edu.co/biblioteca (diciembre de 2026).
 * El sitio no publica los autores: se completaron a partir del título y la signatura.
 */
const BOOKS_DATA: Book[] = [
  { id: 1, title: 'El arte del color', author: 'Johannes Itten', category: 'diseno', categoryLabel: 'Diseño y arte', accentColor: '#F59E0B', coverUrl: `${MEDIOS}/2026/11/11-678x1024.png` },
  { id: 2, title: 'La hipótesis del amor', author: 'Ali Hazelwood', category: 'literatura', categoryLabel: 'Literatura', accentColor: '#EC4899', coverUrl: `${MEDIOS}/2026/11/1-1-678x1024.png`, callNumber: '813.6/H429h', floor: 2 },
  { id: 3, title: 'Salir de casa para poder volver', author: 'Lina Botero', category: 'literatura', categoryLabel: 'Literatura', accentColor: '#B83A10', coverUrl: `${MEDIOS}/2026/07/2-1-678x1024.jpg`, callNumber: 'C861.44/B748s', floor: 2 },
  { id: 4, title: 'Lapvona', author: 'Ottessa Moshfegh', category: 'literatura', categoryLabel: 'Literatura', accentColor: '#1F7A45', coverUrl: `${MEDIOS}/2026/11/4-678x1024.jpg` },
  { id: 5, title: '¿Dónde está la franja amarilla?', author: 'William Ospina', category: 'literatura', categoryLabel: 'Literatura', accentColor: '#F59E0B', coverUrl: `${MEDIOS}/2026/11/14-678x1024.jpg`, callNumber: 'C864.44/O83d', floor: 2 },
  { id: 6, title: 'Strange Buildings', author: 'Uketsu', category: 'literatura', categoryLabel: 'Literatura', accentColor: '#5454E9', coverUrl: `${MEDIOS}/2026/11/7-1-678x1024.jpg` },
  { id: 7, title: 'Por qué algunos hombres odian a las mujeres', author: 'Vivian Gornick', category: 'ensayo', categoryLabel: 'Ensayo y pensamiento', accentColor: '#10B981', coverUrl: `${MEDIOS}/2026/11/6-678x1024.jpg`, callNumber: '305.42/G671p', floor: 3 },
  { id: 8, title: 'Leer mata', author: 'Luna Miguel', category: 'ensayo', categoryLabel: 'Ensayo y pensamiento', accentColor: '#B83A10', coverUrl: `${MEDIOS}/2026/07/1-678x1024.jpg`, callNumber: '864.546/M636L', floor: 2 },
];

const CATEGORIES: { id: Categoria | 'todos'; label: string }[] = [
  { id: 'todos', label: 'Todo' },
  { id: 'literatura', label: 'Literatura' },
  { id: 'ensayo', label: 'Ensayo y pensamiento' },
  { id: 'diseno', label: 'Diseño y arte' },
];

// Portada tipográfica: el color del libro de fondo y tinta que pase contraste AA sobre él.
const WHITE_INK = new Set(['#5454E9', '#B83A10', '#1F7A45']);

type BookSliderProps = {
  eyebrow?: React.ReactNode;
  /** Reemplaza el título por defecto ("Novedades bibliográficas"). */
  title?: React.ReactNode;
  /** Clases de la sección; por defecto, fondo blanco con borde superior. */
  className?: string;
};

/** Portada real; mientras carga o si falla, la tipográfica con el color del libro. */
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

/** Busca una novedad por título. */
export const findBook = (title: string) => BOOKS_DATA.find((b) => b.title === title);

/** Un libro real por pilar, para "También te puede interesar". */
export function bookForPillar(p: 'investigacion' | 'creatividad' | 'cultura') {
  const title = { investigacion: '¿Dónde está la franja amarilla?', creatividad: 'El arte del color', cultura: 'La hipótesis del amor' }[p];
  return BOOKS_DATA.find((b) => b.title === title)!;
}

export default function BookSlider({ eyebrow, title, className }: BookSliderProps = {}) {
  const [selectedCategory, setSelectedCategory] = useState<Categoria | 'todos'>('todos');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const sliderRef = useRef<HTMLUListElement>(null);

  const filteredBooks = BOOKS_DATA.filter((b) => selectedCategory === 'todos' || b.category === selectedCategory);

  const scroll = (dir: 1 | -1) => sliderRef.current?.scrollBy({ left: dir * sliderRef.current.clientWidth * 0.75, behavior: 'smooth' });

  useEffect(() => {
    if (sliderRef.current) sliderRef.current.scrollLeft = 0;
  }, [selectedCategory]);

  useEffect(() => {
    if (!selectedBook) return;
    const alEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedBook(null);
    };
    window.addEventListener('keydown', alEscape);
    return () => window.removeEventListener('keydown', alEscape);
  }, [selectedBook]);

  return (
    <section className={`relative overflow-hidden ${className ?? 'py-14 bg-white border-t border-brand-border'}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
          <div>
            {eyebrow ?? <p className="eyebrow text-brand-gray">Colección destacada</p>}
            <h2 className="section-title mb-0">{title ?? <>Novedades <span className="text-brand-blue">bibliográficas</span></>}</h2>
          </div>
          <div className="flex gap-3 justify-end items-center">
            {([-1, 1] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => scroll(dir)}
                className="w-12 h-12 border border-brand-border hover:border-black hover:bg-black hover:text-white flex items-center justify-center transition-all bg-white cursor-pointer"
                aria-label={dir === -1 ? 'Anterior' : 'Siguiente'}
              >
                {dir === -1 ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-2 mb-8 overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0" role="group" aria-label="¿Qué quieres leer?">
          {CATEGORIES.map((c) => {
            const on = selectedCategory === c.id;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={on}
                onClick={() => setSelectedCategory(c.id)}
                className={`shrink-0 h-10 px-4 text-sm border cursor-pointer transition-colors ${
                  on ? 'bg-black border-black text-white font-bold' : 'bg-white border-brand-border text-brand-gray hover:border-brand-gray'
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        <ul ref={sliderRef} className="flex gap-5 pt-2 pb-6 overflow-x-auto snap-x snap-mandatory no-scrollbar">
          {filteredBooks.map((book) => (
            <li key={book.id} className="snap-start shrink-0 w-[150px] md:w-[170px]">
              <button type="button" onClick={() => setSelectedBook(book)} aria-haspopup="dialog" className="group/book flex w-full flex-col text-left cursor-pointer">
                <BookCover book={book} />
                <span className="flex flex-col gap-1 px-0.5 leading-[1.3]">
                  <span className="text-sm font-bold text-brand-gray group-hover/book:text-brand-blue transition-colors">{book.title}</span>
                  <span className="text-sm text-brand-gray/80">{book.author}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Ficha del libro */}
      <AnimatePresence>
        {selectedBook && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedBook(null)}
              className="fixed inset-0 bg-black z-50"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="ficha-libro"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
              className="fixed top-0 right-0 h-full w-full max-w-lg bg-white shadow-2xl z-50 overflow-y-auto flex flex-col gap-8 p-6 md:p-10"
              style={{ borderTop: `8px solid ${selectedBook.accentColor}` }}
            >
              <button
                type="button"
                autoFocus
                onClick={() => setSelectedBook(null)}
                aria-label="Cerrar"
                className="self-end w-11 h-11 border border-brand-border hover:border-brand-gray flex items-center justify-center bg-white text-brand-gray cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex gap-6 items-start">
                <div className="w-32 md:w-40 shrink-0"><BookCover book={selectedBook} /></div>
                <div className="flex flex-col gap-3 min-w-0">
                  <span className="text-sm font-bold text-brand-blue">{selectedBook.categoryLabel}</span>
                  <h3 id="ficha-libro" className="text-2xl md:text-3xl font-bold leading-[1.2] text-brand-gray">{selectedBook.title}</h3>
                  <p className="text-base text-brand-gray">{selectedBook.author}</p>
                </div>
              </div>
              {selectedBook.callNumber && (
                <div className="flex items-start gap-3 bg-brand-light p-5">
                  <MapPin className="w-5 h-5 text-brand-blue shrink-0" aria-hidden="true" />
                  <p className="flex flex-col gap-1 text-base leading-[1.3] text-brand-gray">
                    <span><b>Signatura:</b> {selectedBook.callNumber}</span>
                    <span><b>Lo encuentras en:</b> piso {selectedBook.floor}</span>
                  </p>
                </div>
              )}
              <a
                href={urlBusqueda('todo', `${selectedBook.title} ${selectedBook.author}`)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 bg-black px-5 text-base font-bold text-white hover:bg-brand-blue transition-colors"
              >
                Ver en el catálogo <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span className="sr-only">(abre en otra pestaña)</span>
              </a>
              <p className="text-sm leading-[1.4] text-brand-gray-400">En el catálogo ves si está disponible y puedes reservarlo.</p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
