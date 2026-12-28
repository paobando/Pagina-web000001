import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { BookCover, bookForPillar } from './BookSlider';
import { type Pillar, WEEK_EVENTS, whenLabel } from '../constants/agenda';

/**
 * "También te puede interesar": un libro real y el próximo evento del mismo pilar.
 * Cierra las páginas de detalle con un siguiente paso en vez de un callejón sin salida.
 */
export default function RelatedForYou({ pillar, excludeEventId }: { pillar: Pillar; excludeEventId?: number }) {
  const book = bookForPillar(pillar);
  const event =
    WEEK_EVENTS.filter((e) => e.pillar === pillar && e.id !== excludeEventId).sort((a, b) => a.offset - b.offset)[0] ??
    WEEK_EVENTS.filter((e) => e.id !== excludeEventId).sort((a, b) => a.offset - b.offset)[0];

  return (
    <aside aria-labelledby="related-title" className="border border-brand-border bg-white">
      <h2 id="related-title" className="text-sm font-bold text-brand-gray px-6 pt-6 pb-4">También te puede interesar</h2>
      <Link to={`/catalogo-publico?q=${encodeURIComponent(book.title)}`} className="group/book flex gap-4 px-6 pb-6 border-b border-brand-border">
        <div className="w-16 shrink-0 [&>div]:mb-0">
          <BookCover book={book} />
        </div>
        <div className="min-w-0">
          <span className="block text-xs font-bold text-brand-blue mb-1">Para leer</span>
          <span className="block font-bold text-brand-gray leading-snug group-hover/book:text-brand-blue transition-colors">{book.title}</span>
          <span className="block text-sm text-gray-600">{book.author}</span>
          <span className="block text-xs text-gray-500 mt-1">{book.floor ? `Piso ${book.floor} · ${book.callNumber}` : book.categoryLabel}</span>
        </div>
      </Link>
      {event && (
        <Link to={`/agenda/evento/${event.id}`} className="group flex gap-4 p-6">
          <span className="w-10 h-10 shrink-0 flex items-center justify-center bg-brand-gray text-white"><CalendarDays className="w-5 h-5" /></span>
          <span className="min-w-0">
            <span className="block text-xs font-bold text-brand-blue mb-1">Para ir</span>
            <span className="block font-bold text-brand-gray leading-snug group-hover:text-brand-blue transition-colors">{event.fullTitle}</span>
            <span className="block text-sm text-gray-600">{whenLabel(event)}</span>
            <span className="block text-xs text-gray-500">{event.place}</span>
          </span>
          <ArrowRight className="w-4 h-4 ml-auto self-center text-gray-300 group-hover:text-brand-blue shrink-0" />
        </Link>
      )}
    </aside>
  );
}
