import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, MapPin, ArrowLeft, Share2, Printer, Bell, LayoutGrid, ChevronLeft, ChevronRight, ChevronDown, ExternalLink, Download } from 'lucide-react';
import { PageHeader } from '../components/UI';
import { Link, useParams } from 'react-router-dom';
import RelatedForYou from '../components/RelatedForYou';
import { daysFromNow, WEEKDAYS, MONTHS_LONG, cap, type Pillar, ALL_AGENDA } from '../constants/agenda';

/** Fecha relativa a hoy, para que la agenda nunca se vea vieja. */
function at(offset: number) {
  const d = daysFromNow(offset);
  return { offset, date: d.getDate(), month: MONTHS_LONG[d.getMonth()], year: d.getFullYear(), dayName: cap(WEEKDAYS[d.getDay()]) };
}

export function relativeDay(offset: number) {
  if (offset === 0) return 'Hoy';
  if (offset === 1) return 'Mañana';
  const d = daysFromNow(offset);
  // Semana de lunes a domingo: si el día cae antes que hoy en la semana, ya es la próxima.
  const dow = (x: Date) => (x.getDay() + 6) % 7;
  return offset < 7 && dow(d) > dow(new Date()) ? 'Esta semana' : 'Próxima semana';
}

export const PILLAR_LABEL: Record<Pillar, string> = { investigacion: 'Conocimiento', creatividad: 'Creatividad', cultura: 'Cultura' };

export interface EventType {
  id: number;
  title: string;
  fullTitle: string;
  offset: number;
  pillar: Pillar;
  date: number;
  month: string;
  year: number;
  dayName: string;
  time: string;
  type: string;
  location: string;
  desc: string;
  bullets?: string[];
  detailsExtra?: string;
  ongoing?: string;
}

/** Viene de la agenda única (constants/agenda.ts): las mismas fechas y salas que Inicio y Cultura. */
export const ALL_EVENTS: EventType[] = ALL_AGENDA.map((e) => ({
  id: e.id,
  title: e.title,
  fullTitle: e.fullTitle,
  ...at(e.offset),
  pillar: e.pillar,
  time: e.range,
  type: e.category,
  location: e.place,
  desc: e.desc,
  bullets: e.bullets,
  detailsExtra: e.detailsExtra,
  ongoing: e.ongoing,
}));

export function AddToCalendarButton({ event }: { event: EventType }) {
  const [isOpen, setIsOpen] = useState(false);

  const months: { [key: string]: string } = {
    'Enero': '01', 'Febrero': '02', 'Marzo': '03', 'Abril': '04', 'Mayo': '05', 'Junio': '06',
    'Julio': '07', 'Agosto': '08', 'Septiembre': '09', 'Octubre': '10', 'Noviembre': '11', 'Diciembre': '12'
  };

  const getCalendarDates = () => {
    const m = months[event.month] || '05';
    const d = String(event.date).padStart(2, '0');
    const y = String(event.year || 2026);
    
    let startHour = "10";
    let startMin = "00";
    let endHour = "12";
    let endMin = "00";
    
    try {
      const parts = event.time.split(' - ');
      const startPart = parts[0];
      const endPart = parts[1];
      
      const sParts = startPart.split(' ');
      const sTime = sParts[0];
      const sAmpm = sParts[1];
      let [sH, sM] = sTime.split(':');
      let sHNum = parseInt(sH, 10);
      if (sAmpm === 'PM' && sHNum < 12) sHNum += 12;
      if (sAmpm === 'AM' && sHNum === 12) sHNum = 0;
      startHour = String(sHNum).padStart(2, '0');
      startMin = sM;

      const eParts = endPart.split(' ');
      const eTime = eParts[0];
      const eAmpm = eParts[1];
      let [eH, eM] = eTime.split(':');
      let eHNum = parseInt(eH, 10);
      if (eAmpm === 'PM' && eHNum < 12) eHNum += 12;
      if (eAmpm === 'AM' && eHNum === 12) eHNum = 0;
      endHour = String(eHNum).padStart(2, '0');
      endMin = eM;
    } catch(e){}

    const startISO = `${y}${m}${d}T${startHour}${startMin}00`;
    const endISO = `${y}${m}${d}T${endHour}${endMin}00`;
    
    return { startISO, endISO };
  };

  const downloadICS = (e: React.MouseEvent) => {
    e.preventDefault();
    const { startISO, endISO } = getCalendarDates();
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Biblioteca Universidad Icesi//Agenda//ES',
      'BEGIN:VEVENT',
      `UID:event-${event.id}@icesi.edu.co`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
      `DTSTART:${startISO}`,
      `DTEND:${endISO}`,
      `SUMMARY:${event.fullTitle || event.title}`,
      `DESCRIPTION:${event.desc.replace(/\n/g, '\\n')}`,
      `LOCATION:${event.location}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${event.title.toLowerCase().replace(/[^a-z0-9]/g, '_')}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setIsOpen(false);
  };

  const getGoogleUrl = () => {
    const { startISO, endISO } = getCalendarDates();
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.fullTitle || event.title)}&dates=${startISO}/${endISO}&details=${encodeURIComponent(event.desc)}&location=${encodeURIComponent(event.location)}`;
  };

  const getOutlookUrl = () => {
    const { startISO, endISO } = getCalendarDates();
    return `https://outlook.live.com/calendar/0/deeplink/compose?path=/calendar/action/compose&rru=addevent&subject=${encodeURIComponent(event.fullTitle || event.title)}&startdt=${startISO}&enddt=${endISO}&body=${encodeURIComponent(event.desc)}&location=${encodeURIComponent(event.location)}`;
  };

  const getYahooUrl = () => {
    const { startISO, endISO } = getCalendarDates();
    return `https://calendar.yahoo.com/?v=60&view=d&type=20&title=${encodeURIComponent(event.fullTitle || event.title)}&st=${startISO}&et=${endISO}&desc=${encodeURIComponent(event.desc)}&in_loc=${encodeURIComponent(event.location)}`;
  };

  return (
    <div className="relative inline-block text-left">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 border border-brand-border bg-white text-brand-gray hover:border-brand-blue hover:text-brand-blue font-bold text-xs uppercase tracking-widest transition-all rounded-sm shadow-sm"
      >
        <span className="w-2 h-2 rounded-full bg-brand-blue animate-pulse" />
        Agregar al calendario
        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-2 w-56 bg-white border border-brand-border md:rounded-sm shadow-lg z-50 overflow-hidden divide-y divide-brand-border animate-in fade-in slide-in-from-top-2 duration-100">
            <div className="px-4 py-2 bg-brand-light/50">
              <span className="text-xs font-black uppercase tracking-widest text-gray-500">Opciones de calendario</span>
            </div>
            <div className="py-1">
              <a 
                href={getGoogleUrl()} 
                target="_blank" 
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between px-4 py-2.5 text-xs text-brand-gray hover:bg-brand-blue/5 hover:text-brand-blue font-semibold transition-colors"
              >
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500" />
                  Google Calendar
                </span>
                <ExternalLink className="w-3 h-3 text-gray-300" />
              </a>
              <a 
                href={getOutlookUrl()} 
                target="_blank" 
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between px-4 py-2.5 text-xs text-brand-gray hover:bg-brand-blue/5 hover:text-brand-blue font-semibold transition-colors"
              >
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-brand-blue" />
                  Outlook Web
                </span>
                <ExternalLink className="w-3 h-3 text-gray-300" />
              </a>
              <a 
                href={getYahooUrl()} 
                target="_blank" 
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between px-4 py-2.5 text-xs text-brand-gray hover:bg-brand-blue/5 hover:text-brand-blue font-semibold transition-colors"
              >
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-500" />
                  Yahoo Calendar
                </span>
                <ExternalLink className="w-3 h-3 text-gray-300" />
              </a>
            </div>
            <div className="py-1">
              <button 
                type="button"
                onClick={downloadICS}
                className="w-full flex items-center justify-between px-4 py-2.5 text-xs text-brand-gray hover:bg-brand-blue/5 hover:text-brand-blue font-semibold text-left transition-colors"
              >
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-brand-gray" />
                  Archivo iCal / ICS
                </span>
                <Download className="w-3 h-3 text-gray-300 hover:text-brand-blue" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

const FILTERS = ['Todos', 'Conocimiento', 'Creatividad', 'Cultura', 'Virtual'] as const;
type Filter = (typeof FILTERS)[number];
const PILLAR_BAR: Record<Pillar, string> = { investigacion: 'bg-aire', creatividad: 'bg-agua', cultura: 'bg-tierra' };
const PILLAR_CHIP: Record<Pillar, string> = {
  investigacion: 'bg-aire/20 text-aire-ink',
  creatividad: 'bg-agua/10 text-agua',
  cultura: 'bg-tierra/15 text-tierra-ink',
};

export default function Agenda() {
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [filter, setFilter] = useState<Filter>('Todos');

  const events = [...ALL_EVENTS]
    .sort((a, b) => a.offset - b.offset)
    .filter((e) =>
      filter === 'Todos' ? true : filter === 'Virtual' ? e.type === 'Virtual' : PILLAR_LABEL[e.pillar] === filter,
    );

  return (
    <div>
      <PageHeader 
        title="Agenda de eventos" 
        description="Mantente al día con nuestros talleres, conversatorios, exposiciones y actividades culturales."
        breadcrumbs={[{ label: 'La biblioteca', path: '/la-biblioteca' }, { label: 'Agenda de eventos' }]}
      />
      
      <section className="wireframe-section">
        {/* Filtros (chips, como en Inicio) + cambio de vista */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar eventos">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`h-9 px-4 text-sm font-bold border transition-colors cursor-pointer ${
                  filter === f ? 'bg-black text-white border-black' : 'bg-white text-brand-gray border-brand-border hover:border-black'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="flex border border-brand-border self-start" role="group" aria-label="Vista">
            {([['list', 'Lista', LayoutGrid], ['calendar', 'Calendario', CalendarIcon]] as const).map(([mode, label, Icon]) => (
              <button
                key={mode}
                type="button"
                aria-pressed={viewMode === mode}
                onClick={() => setViewMode(mode)}
                className={`h-9 px-4 inline-flex items-center gap-2 text-sm font-bold transition-colors cursor-pointer ${
                  viewMode === mode ? 'bg-brand-light text-brand-gray' : 'text-brand-muted hover:text-brand-gray'
                }`}
              >
                <Icon className="w-4 h-4" /> {label}
              </button>
            ))}
          </div>
        </div>

        {viewMode === 'list' ? (
          events.length === 0 ? (
            /* Estado vacío: el sitio al aire hoy dice solo "Próximamente nuevos eventos" */
            <div className="border border-dashed border-brand-border bg-brand-light p-10 md:p-16 text-center">
              <CalendarIcon className="w-8 h-8 text-brand-blue mx-auto mb-4" />
              <h2 className="text-xl md:text-2xl font-bold text-brand-gray mb-2">Estamos armando la próxima programación</h2>
              <p className="text-gray-600 max-w-md mx-auto mb-6">Mientras tanto, los clubes siguen cada semana y la colección está abierta. Te avisamos cuando haya fechas nuevas.</p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link to="/cultura-y-creatividad" className="h-10 px-5 inline-flex items-center bg-black text-white text-sm font-bold hover:bg-brand-blue transition-colors">Ver clubes</Link>
                <button type="button" onClick={() => setFilter('Todos')} className="h-10 px-5 border border-black text-sm font-bold hover:bg-black hover:text-white transition-colors cursor-pointer">Ver toda la agenda</button>
              </div>
            </div>
          ) : (
            <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {events.map((event) => (
                <li key={event.id}>
                  <Link
                    to={`/agenda/evento/${event.id}`}
                    className="group relative flex h-full flex-col gap-3 bg-white border border-brand-border hover:border-brand-gray hover:shadow-card p-6 transition-all"
                  >
                    <span className={`absolute top-0 inset-x-0 h-1 ${PILLAR_BAR[event.pillar]}`} aria-hidden="true" />
                    <div className="flex items-baseline gap-3">
                      <span className="text-4xl font-bold leading-none tabular-nums text-brand-gray">{event.date}</span>
                      <span className="text-sm text-brand-muted">
                        {event.ongoing ? `Ya abierta · ${event.ongoing.toLowerCase()}` : `${relativeDay(event.offset)} · ${event.dayName}`}
                      </span>
                      <span className={`ml-auto chip font-bold ${PILLAR_CHIP[event.pillar]}`}>{event.type}</span>
                    </div>
                    <h3 className="text-lg md:text-xl font-bold text-brand-gray leading-snug group-hover:text-brand-blue transition-colors">{event.fullTitle}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">{event.desc}</p>
                    <div className="mt-auto pt-3 border-t border-brand-border flex items-center justify-between gap-3 text-sm">
                      <span className="flex flex-col text-brand-muted">
                        <span className="inline-flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {event.time.replace(/^0/, '').replace(' - 0', ' - ')}</span>
                        <span className="inline-flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {event.location}</span>
                      </span>
                      <ChevronRight className="w-5 h-5 text-brand-gray group-hover:translate-x-1 transition-transform shrink-0" />
                    </div>
                  </Link>
                </li>
              ))}
            </ol>
          )
        ) : (
          <CalendarView events={events} />
        )}

        {/* Suscripción: una línea al final, no una caja más en la columna */}
        <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-brand-border pt-6">
          <p className="flex items-center gap-3 text-sm text-brand-gray">
            <Bell className="w-5 h-5 text-brand-blue shrink-0" /> Recibe en tu correo los eventos nuevos y los cambios de programación.
          </p>
          <button type="button" className="h-10 px-5 border border-black text-sm font-bold hover:bg-black hover:text-white transition-colors cursor-pointer self-start sm:self-auto">Suscribirme a la agenda</button>
        </div>
      </section>
    </div>
  );
}

function CalendarView({ events }: { events: EventType[] }) {
  // Mes actual, calculado a partir de hoy
  const today = new Date();
  const y = today.getFullYear(), m = today.getMonth();
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const startDay = new Date(y, m, 1).getDay();
  const prevMonthDays = new Date(y, m, 0).getDate();
  const monthName = MONTHS_LONG[m];

  const calendarDays: { day: number; month: number; currentMonth: boolean }[] = [];
  for (let i = startDay - 1; i >= 0; i--) calendarDays.push({ day: prevMonthDays - i, month: (m + 11) % 12, currentMonth: false });
  for (let i = 1; i <= daysInMonth; i++) calendarDays.push({ day: i, month: m, currentMonth: true });
  const remainingCells = 42 - calendarDays.length;
  for (let i = 1; i <= remainingCells; i++) calendarDays.push({ day: i, month: (m + 1) % 12, currentMonth: false });

  const weekdays = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  return (
    <div className="bg-white border border-brand-border overflow-hidden flex flex-col h-[700px]">
      {/* Calendar Header */}
      <div className="p-4 border-b border-brand-border flex items-center justify-between bg-brand-light">
        <div className="flex items-center gap-4">
          <h3 className="text-lg font-black text-brand-gray tracking-tight">{monthName} {y}</h3>
          <div className="flex border border-brand-border bg-white">
            <button className="p-1 hover:bg-brand-light transition-colors border-r border-brand-border"><ChevronLeft className="w-4 h-4" /></button>
            <button className="p-1 hover:bg-brand-light transition-colors"><ChevronRight className="w-4 h-4" /></button>
          </div>
          <button className="text-xs font-black uppercase tracking-widest border border-brand-border px-3 py-1 bg-white hover:bg-brand-light transition-colors">Hoy</button>
        </div>
      </div>

      {/* Weekdays */}
      <div className="grid grid-cols-7 border-b border-brand-border">
        {weekdays.map(day => (
          <div key={day} className="py-2 text-xs font-black uppercase tracking-widest text-gray-500 text-center bg-brand-light/50 border-r border-brand-border last:border-r-0">
            {day}
          </div>
        ))}
      </div>

      {/* Grid */}
      <div className="flex-grow grid grid-cols-7 grid-rows-6">
        {calendarDays.map((date, i) => {
          const dayEvents = events.filter(e => e.date === date.day && e.month === MONTHS_LONG[date.month]);
          const isToday = date.day === today.getDate() && date.currentMonth;

          return (
            <div 
              key={i} 
              className={`border-r border-b border-brand-border last:border-r-0 p-2 min-h-[100px] transition-colors relative group ${!date.currentMonth ? 'bg-gray-50' : 'bg-white hover:bg-brand-light/20'}`}
            >
              <div className="flex justify-between items-start mb-1">
                <span className={`text-xs font-bold leading-none ${!date.currentMonth ? 'text-gray-300' : 'text-brand-gray'} ${isToday ? 'bg-brand-blue text-white w-6 h-6 flex items-center justify-center rounded-full -mt-1 -ml-1' : ''}`}>
                  {date.day}
                </span>
                {date.day === 1 && (
                   <span className={`text-xs font-bold ${date.currentMonth ? 'text-brand-gray' : 'text-gray-400'}`}>{MONTHS_LONG[date.month].slice(0, 3)}</span>
                )}
              </div>
              
              <div className="space-y-1">
                {dayEvents.map(event => (
                  <Link 
                    key={event.id}
                    to={`/agenda/evento/${event.id}`}
                    className="block p-1 text-xs font-bold bg-brand-blue/10 border-l-2 border-brand-blue text-brand-blue truncate hover:bg-brand-blue hover:text-white transition-colors"
                    title={event.fullTitle}
                  >
                    {event.title}
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function EventoDetalle() {
  const { id } = useParams();
  const event = ALL_EVENTS.find(e => e.id === Number(id)) || ALL_EVENTS[0];
  
  return (
    <div>
      <div className="bg-brand-light py-12 border-b border-brand-border">
         <div className="max-w-7xl mx-auto px-4 md:px-8">
            <Link to="/agenda" className="text-xs font-black uppercase tracking-widest text-brand-blue flex items-center gap-2 mb-8 hover:-translate-x-1 transition-transform">
               <ArrowLeft className="w-4 h-4" /> Volver a la agenda
            </Link>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
               <div className="lg:col-span-8">
                  <span className="text-xs font-black uppercase tracking-widest text-brand-blue px-2 py-0.5 bg-brand-blue/5 border border-brand-blue/10 mb-6 inline-block">{event.type}</span>
                  <h1 className="text-4xl md:text-6xl font-black text-brand-gray tracking-tighter leading-tight mb-0">{event.fullTitle}</h1>
               </div>
               <div className="lg:col-span-4 flex flex-wrap items-center lg:justify-end gap-3 pb-2">
                  <AddToCalendarButton event={event} />
                  <button className="w-10 h-10 border border-brand-border flex items-center justify-center hover:bg-white transition-colors" title="Compartir"><Share2 className="w-4 h-4 text-brand-gray" /></button>
                  <button className="w-10 h-10 border border-brand-border flex items-center justify-center hover:bg-white transition-colors" title="Imprimir"><Printer className="w-4 h-4 text-brand-gray" /></button>
               </div>
            </div>
         </div>
      </div>

      <section className="wireframe-section">
         <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-8">
               <div className="flex items-center gap-4 border-l-4 border-[var(--el,var(--color-brand-blue))] bg-brand-light px-6 py-5 mb-10">
                  <CalendarIcon className="w-8 h-8 text-brand-blue shrink-0" />
                  <span className="flex flex-col">
                     <span className="text-sm font-bold text-brand-gray">{event.dayName}, {event.date} de {event.month.toLowerCase()}</span>
                     <span className="text-sm text-brand-muted">{event.type}</span>
                  </span>
               </div>

               <div className="prose prose-brand max-w-none">
                  <h3 className="text-2xl font-black mb-6">Descripción del evento</h3>
                  <p className="text-gray-500 leading-relaxed mb-6">
                     {event.desc}
                  </p>
                  
                  {event.bullets && event.bullets.length > 0 && (
                     <>
                        <h4 className="text-xl font-bold mb-4">Temario / Aspectos Clave:</h4>
                        <ul className="space-y-3 text-gray-500 list-disc pl-6 mb-8">
                           {event.bullets.map((bullet, i) => (
                              <li key={i}>{bullet}</li>
                           ))}
                        </ul>
                     </>
                  )}

                  {event.detailsExtra && (
                     <p className="text-gray-500 leading-relaxed">
                        {event.detailsExtra}
                     </p>
                  )}
               </div>
            </div>

            <div className="lg:col-span-4 space-y-8">
               <div className="bg-brand-gray text-white p-10 rounded-sm">
                  <h3 className="text-xl font-bold mb-8 underline decoration-brand-yellow decoration-4 underline-offset-8">Cuándo y dónde</h3>
                  <div className="space-y-8">
                     <div className="flex gap-4">
                        <CalendarIcon className="text-brand-yellow w-6 h-6 shrink-0" />
                        <div>
                           <h4 className="font-bold text-sm mb-1 uppercase tracking-widest text-brand-yellow">Fecha</h4>
                           <p className="text-sm font-medium">{event.dayName}, {event.date} de {event.month.toLowerCase()} de {event.year}</p>
                        </div>
                     </div>
                     <div className="flex gap-4">
                        <Clock className="text-brand-yellow w-6 h-6 shrink-0" />
                        <div>
                           <h4 className="font-bold text-sm mb-1 uppercase tracking-widest text-brand-yellow">Horario</h4>
                           <p className="text-sm font-medium">{event.time}</p>
                        </div>
                     </div>
                     <div className="flex gap-4">
                        <MapPin className="text-brand-yellow w-6 h-6 shrink-0" />
                        <div>
                           <h4 className="font-bold text-sm mb-1 uppercase tracking-widest text-brand-yellow">Lugar</h4>
                           <p className="text-sm font-medium">{event.location}</p>
                        </div>
                     </div>
                  </div>
                  <button className="wireframe-button-primary w-full mt-12 py-4 bg-brand-yellow text-brand-gray hover:bg-white hover:text-brand-gray transition-colors border-none text-xs font-black uppercase tracking-[0.2em] relative z-20">
                     {event.type === 'Exposición' ? 'Avisarme' : 'Inscribirme'}
                  </button>
               </div>

               <div className="p-8 border border-brand-border bg-brand-light">
                  <h4 className="font-bold text-sm mb-4 uppercase tracking-widest text-gray-500">Dirigido a:</h4>
                  <div className="flex flex-wrap gap-2">
                     {['Estudiantes', 'Profesores', 'Graduados'].map(p => (
                        <span key={p} className="px-3 py-1 bg-white border border-brand-border text-xs font-bold text-brand-gray uppercase tracking-widest">{p}</span>
                     ))}
                  </div>
               </div>

               <RelatedForYou pillar={event.pillar} excludeEventId={event.id} />
            </div>
         </div>
      </section>
    </div>
  );
}
