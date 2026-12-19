import { useCallback, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Film } from 'lucide-react';
import { PageHeader } from '../components/UI';
import CulturaInteractiva from '../components/CulturaInteractiva';
import TriviaLibros from '../components/TriviaLibros';
import { BOTON_CONTORNO, BOTON_NEGRO, BREADCRUMB_SERVICIOS, Campo, Dialogo, ENTRADA } from '../components/PaginaServicio';
import { ALL_AGENDA, MONTHS_LONG, WEEKDAYS, daysFromNow, type ClubId, type WeekEvent } from '../constants/agenda';

import ilustracionPintora from '../assets/ilustraciones/cultura-pintora.png';
import fotoUxconnect from '../assets/images/cultura/uxconnect.jpg';
import fotoExposicion from '../assets/images/cultura/exposicion.jpg';
import fotoComunidad from '../assets/images/cultura/comunidad.jpg';
import fotoSalud from '../assets/images/cultura/salud.jpg';
import iconoPelicula from '../assets/iconos/cultura/film.svg';
import iconoGaleria from '../assets/iconos/cultura/gallery.svg';
import iconoEstante from '../assets/iconos/cultura/book-shelf.svg';
import iconoInstagram from '../assets/iconos/cultura/instagram-blanco.svg';
import iconoLista from '../assets/iconos/cultura/list-check.svg';
import iconoCalendario from '../assets/iconos/cultura/calendar-2.svg';
import iconoReloj from '../assets/iconos/cultura/clock.svg';
import iconoUbicacion from '../assets/iconos/cultura/location.svg';
import iconoMas from '../assets/iconos/cultura/add-blanco.svg';

/*
 * Cultura y creatividad según el Figma "Bib UX 🐇 Página web" (nodo 5245:21824, escritorio 1728):
 * intro con galería, "Encuentra tu club", agenda cultural compacta y "¿Tienes una idea?".
 * De la versión anterior (la propuesta hecha con Google AI Studio) se quedan las piezas que invitan
 * a volver: recomendados de la colección, reto creativo + votación y el formulario para proponer.
 * Se quitan la inscripción a clubes (el Figma dice "no necesitas inscribirte: solo llega") y la tabla de ANS.
 * La agenda sale de la fuente única constants/agenda.ts, la misma de Inicio y Agenda.
 */

/* ---------------------------------------------------------------------------------------------- */
/* Datos                                                                                          */
/* ---------------------------------------------------------------------------------------------- */

/* Fotos del Figma. Parecen de relleno (vienen del carrusel de Inicio): cambiarlas por fotos de actividades culturales. */
const GALERIA = [
  { src: fotoUxconnect, alt: 'Afiche del evento UXConnect.26, Behind the Scenes' },
  { src: fotoExposicion, alt: 'Visitantes recorren una sala de exposición de pinturas' },
  { src: fotoComunidad, alt: 'Ilustración de una red de personas conectadas' },
  { src: fotoSalud, alt: 'Equipo médico atiende a un paciente' },
];

type FiltroId = 'todos' | ClubId | 'cine' | 'exposiciones';

/** Colores de cada club y categoría (tokens del Figma: naranja fuerte, verde, azul, amarillo, morado). */
const TONO: Record<Exclude<FiltroId, 'todos'>, { fondo: string; texto: string; borde: string; chip: string; fecha: string }> = {
  lectura: { fondo: 'bg-brand-orange', texto: 'text-white', borde: 'border-brand-orange', chip: 'bg-brand-orange/10 text-brand-orange', fecha: 'text-brand-orange' },
  juegos: { fondo: 'bg-brand-green', texto: 'text-white', borde: 'border-brand-green', chip: 'bg-brand-green/10 text-brand-green', fecha: 'text-brand-green' },
  textil: { fondo: 'bg-brand-blue', texto: 'text-white', borde: 'border-brand-blue', chip: 'bg-brand-blue/10 text-brand-blue', fecha: 'text-brand-blue' },
  dibujo: { fondo: 'bg-brand-yellow', texto: 'text-brand-gray', borde: 'border-brand-yellow', chip: 'bg-brand-yellow/10 text-[#979f00]', fecha: 'text-[#979f00]' },
  cine: { fondo: 'bg-brand-purple', texto: 'text-white', borde: 'border-brand-purple', chip: 'bg-brand-purple/10 text-brand-purple', fecha: 'text-brand-purple' },
  exposiciones: { fondo: 'bg-brand-gray', texto: 'text-white', borde: 'border-[#525252]', chip: 'bg-brand-border text-[#525252]', fecha: 'text-[#525252]' },
};
const TONO_OTRO = { fondo: 'bg-black', texto: 'text-white', chip: 'bg-brand-border text-[#525252]' };

const FILTROS: { id: FiltroId; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'lectura', label: 'Lectura' },
  { id: 'juegos', label: 'Juegos' },
  { id: 'textil', label: 'Textil' },
  { id: 'dibujo', label: 'Dibujo' },
  { id: 'cine', label: 'Cine' },
  { id: 'exposiciones', label: 'Exposiciones' },
];

const CLUBES: { id: ClubId; nombre: string; texto: string }[] = [
  { id: 'lectura', nombre: 'Lectura', texto: 'Leemos y conversamos sobre libros que nos mueven, sin tareas ni notas de por medio.' },
  { id: 'juegos', nombre: 'Juegos', texto: 'Juegos de mesa y de rol para crear historias, armar estrategias y conocer gente nueva.' },
  { id: 'textil', nombre: 'Textil', texto: 'Tejido, bordado y costura para aprender con las manos y en compañía.' },
  { id: 'dibujo', nombre: 'Dibujo', texto: 'Sesiones para dibujar juntos, probar técnicas y perderle el miedo a la hoja en blanco.' },
];

/** Recomendados de los clubes. Títulos reales; quién recomienda es contenido de ejemplo. */
const RECOMENDADOS = [
  { tipo: 'Libro', titulo: 'Distancia de rescate', meta: 'Samanta Schweblin · 2014', por: 'Club de lectura', color: '#FF6735', ruta: '/catalogo-publico' },
  { tipo: 'Vinilo', titulo: 'La candela viva', meta: 'Totó la Momposina · 1993', por: 'Sala de música', color: '#B83A10', ruta: '/tocadiscos' },
  { tipo: 'Película', titulo: 'El abrazo de la serpiente', meta: 'Ciro Guerra · 2015', por: 'Cineforo', color: '#865CF0', ruta: '/repositorio-audiovisual' },
];

/** Agenda cultural: todo lo del pilar Cultura en la agenda única, sin formación. */
const AGENDA_CULTURAL = ALL_AGENDA.filter((e) => e.pillar === 'cultura');
const VISIBLES = 6;
const VISIBLES_MOVIL = 3;

function filtroDe(e: WeekEvent): Exclude<FiltroId, 'todos'> | null {
  if (e.club) return e.club;
  if (e.category === 'Cineforo') return 'cine';
  if (e.category === 'Exposiciones') return 'exposiciones';
  return null;
}

const etiquetaDe = (e: WeekEvent) => {
  const f = filtroDe(e);
  return f ? FILTROS.find((x) => x.id === f)!.label.replace('Exposiciones', 'Exposición') : e.category;
};

/** "martes 3 de noviembre" */
function fechaLarga(offset: number) {
  const d = daysFromNow(offset);
  return `${WEEKDAYS[d.getDay()]} ${d.getDate()} de ${MONTHS_LONG[d.getMonth()].toLowerCase()}`;
}

/* ---------------------------------------------------------------------------------------------- */
/* Piezas                                                                                         */
/* ---------------------------------------------------------------------------------------------- */

function Galeria() {
  const [activa, setActiva] = useState(0);
  const resto = GALERIA.map((g, i) => ({ ...g, i })).filter((g) => g.i !== activa);

  return (
    <div className="flex flex-col gap-3 md:gap-[27px]">
      <img
        src={GALERIA[activa].src}
        alt={GALERIA[activa].alt}
        width={690}
        height={370}
        className="aspect-[690/370] w-full object-cover"
      />
      <div className="grid grid-cols-3 gap-3 md:gap-[27px]">
        {resto.map((g) => (
          <button
            key={g.i}
            type="button"
            onClick={() => setActiva(g.i)}
            aria-label={`Ver foto: ${g.alt}`}
            className="group relative h-16 cursor-pointer overflow-hidden md:h-[116px]"
          >
            <img src={g.src} alt="" className="size-full scale-110 object-cover blur-[5.3px] transition duration-300 group-hover:blur-0 group-hover:scale-100" />
            <span className="absolute inset-0 bg-black/50 transition-colors group-hover:bg-black/10" aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  );
}

function TarjetaAcceso({ icono, titulo, texto, href, onClick }: { icono: string; titulo: string; texto: string; href?: string; onClick?: () => void }) {
  const contenido = (
    <>
      <span className="flex size-8 items-center justify-center bg-brand-light">
        <img src={icono} alt="" width={17} height={17} className="size-[17px]" />
      </span>
      <span className="flex flex-col gap-[11px]">
        <span className="text-sm font-bold leading-[1.3] text-brand-gray-400 sm:text-base">{titulo}</span>
        <span className="hidden h-px w-[60px] bg-brand-gray-400 sm:block" aria-hidden="true" />
      </span>
      <span className="hidden text-sm leading-[1.3] text-brand-gray-400 sm:block">{texto}</span>
    </>
  );
  const clase =
    'flex flex-col items-start gap-2 border border-brand-border bg-white p-3 text-left transition-colors hover:border-brand-gray sm:p-4';
  return href ? (
    <a href={href} className={clase}>
      {contenido}
    </a>
  ) : (
    <button type="button" onClick={onClick} aria-haspopup="dialog" className={`${clase} cursor-pointer`}>
      {contenido}
    </button>
  );
}

function TarjetaEvento({ evento }: { evento: WeekEvent }) {
  const f = filtroDe(evento);
  const tono = f ? TONO[f] : TONO_OTRO;
  const d = daysFromNow(evento.offset);
  return (
    <Link
      to={`/agenda/evento/${evento.id}`}
      className="group flex items-stretch border border-brand-border bg-white transition-colors hover:border-brand-gray"
    >
      <span className={`flex min-w-[84px] shrink-0 flex-col items-center justify-center px-2 py-3 font-bold md:min-w-[120px] md:px-3 ${tono.fondo} ${tono.texto}`}>
        <span className="text-[36px] leading-[1.1] md:text-[52px] md:leading-[1.3]">{d.getDate()}</span>
        <span className="text-sm leading-[1.3] md:text-2xl">{MONTHS_LONG[d.getMonth()].toLowerCase()}</span>
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-3 px-4 py-4 md:px-[18px] md:py-5">
        <span className="flex flex-wrap items-center gap-x-6 gap-y-1">
          <span className={`px-2 py-1 text-[11px] leading-[1.3] ${tono.chip}`}>{etiquetaDe(evento)}</span>
          <span className="flex items-center gap-2 text-sm leading-[1.3] text-brand-gray-200">
            <img src={iconoReloj} alt="" width={20} height={20} className="size-5" />
            {evento.ongoing ? 'Todo el día' : evento.time}
          </span>
        </span>
        <span className="flex flex-col gap-2">
          <span className="text-lg font-bold leading-[1.3] text-brand-gray md:text-2xl">{evento.fullTitle}</span>
          <span className="line-clamp-2 text-sm leading-[1.3] text-[#525252]">{evento.desc}</span>
        </span>
        <span className="mt-auto flex items-center justify-between gap-3 border-t border-brand-border pt-3">
          <span className="flex items-center gap-2 text-base font-bold leading-[1.3] text-brand-gray-200 md:text-lg">
            <img src={iconoUbicacion} alt="" width={20} height={20} className="size-5" />
            {evento.floor ? `Piso ${evento.floor}` : evento.room}
          </span>
          <span className="px-2 text-sm font-bold leading-[1.3] text-brand-blue group-hover:underline md:px-4">Ver detalles</span>
        </span>
      </span>
    </Link>
  );
}

function FormularioPropuesta({ onCerrar }: { onCerrar: () => void }) {
  const [enviado, setEnviado] = useState(false);
  const enviar = (e: FormEvent) => {
    e.preventDefault();
    setEnviado(true);
  };

  if (enviado) {
    return (
      <div className="flex flex-col items-start gap-4">
        <p className="text-base leading-[1.3] text-brand-gray">
          ¡Gracias! Recibimos tu idea. El equipo de Cultura y creatividad te responde en 5 días hábiles.
        </p>
        <button type="button" onClick={onCerrar} className={`${BOTON_NEGRO} cursor-pointer`}>
          Entendido
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={enviar} className="flex flex-col gap-4">
      <Campo etiqueta="¿Qué quieres hacer? *">
        <input required className={ENTRADA} placeholder="Ej. Taller de cómic, exposición de fotografía análoga" />
      </Campo>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Campo etiqueta="Tipo de actividad">
          <select className={ENTRADA} defaultValue="Club">
            <option value="Club">Nuevo club</option>
            <option value="Exposición">Exposición</option>
            <option value="Taller">Taller</option>
            <option value="Cine o charla">Cine o charla</option>
            <option value="Otro">Otro</option>
          </select>
        </Campo>
        <Campo etiqueta="¿Cuántas personas?">
          <select className={ENTRADA} defaultValue="10 a 20">
            <option>10 a 20</option>
            <option>20 a 50</option>
            <option>Abierto a todos</option>
          </select>
        </Campo>
      </div>
      <Campo etiqueta="Cuéntanos tu idea *">
        <textarea required rows={3} className={`${ENTRADA} resize-none`} placeholder="Qué harías, qué espacio necesitas y fechas tentativas" />
      </Campo>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Campo etiqueta="Tu nombre *">
          <input required className={ENTRADA} placeholder="Nombre y apellido" />
        </Campo>
        <Campo etiqueta="Correo institucional *">
          <input required type="email" className={ENTRADA} placeholder="usuario@icesi.edu.co" />
        </Campo>
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <button type="button" onClick={onCerrar} className={`${BOTON_CONTORNO} cursor-pointer`}>
          Cancelar
        </button>
        <button type="submit" className={`${BOTON_NEGRO} cursor-pointer`}>
          Enviar idea
        </button>
      </div>
    </form>
  );
}

/* ---------------------------------------------------------------------------------------------- */
/* Página                                                                                         */
/* ---------------------------------------------------------------------------------------------- */

const PADDING = 'mx-auto w-full max-w-[1488px] px-4 md:px-8 lg:px-[120px]';

export function CulturaCreatividad() {
  const [filtro, setFiltro] = useState<FiltroId>('todos');
  const [verTodos, setVerTodos] = useState(false);
  const [propuesta, setPropuesta] = useState(false);
  const [participa, setParticipa] = useState(false);
  const agendaRef = useRef<HTMLElement>(null);
  const cerrarPropuesta = useCallback(() => setPropuesta(false), []);

  const eventos = filtro === 'todos' ? AGENDA_CULTURAL : AGENDA_CULTURAL.filter((e) => filtroDe(e) === filtro);
  const visibles = verTodos ? eventos : eventos.slice(0, VISIBLES);

  /** La tarjeta de un club filtra la agenda por ese club (descripción del componente "Club card" en Figma). */
  const verClub = (id: ClubId) => {
    setFiltro(id);
    setVerTodos(false);
    agendaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      <PageHeader
        title="Cultura y creatividad"
        description="Clubes, cine, exposiciones y conversatorios para crear y encontrarte con otros."
        breadcrumbs={[BREADCRUMB_SERVICIOS, { label: 'Cultura y creatividad' }]}
      />

      {/* 1 · Intro con galería */}
      <section className="py-10 md:py-20">
        <div className={`${PADDING} flex flex-col gap-8 lg:flex-row lg:items-stretch lg:gap-16`}>
          <div className="flex flex-col justify-end gap-6 md:gap-[46px] lg:w-[48%] lg:shrink-0">
            <div className="flex items-end gap-4 md:flex-col md:items-start md:gap-[31px]">
              <img src={ilustracionPintora} alt="" width={222} height={196} className="w-[110px] shrink-0 md:w-[222px]" />
              <div className="flex flex-col gap-2 text-black md:gap-[17px]">
                <h2 className="text-2xl font-bold leading-[1.3] md:text-[32px]">Aquí se vive la cultura y se crea</h2>
                <p className="text-base leading-[1.3]">Aquí se lee, se juega, se teje y se dibuja en compañía. También hay cine y exposiciones.</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 sm:gap-[23px] lg:max-w-[703px]">
              <TarjetaAcceso icono={iconoPelicula} titulo="Únete a un club" texto="Clubes gratuitos, abiertos a toda la comunidad." href="#clubes" />
              <TarjetaAcceso icono={iconoGaleria} titulo="Vive la agenda" texto="Clubes, cine y exposiciones de los próximos días." href="#agenda" />
              <TarjetaAcceso icono={iconoEstante} titulo="Propón una idea" texto="Cuéntanos tu idea para la biblioteca." onClick={() => setPropuesta(true)} />
            </div>
          </div>
          <div className="min-w-0 flex-1">
            <Galeria />
          </div>
        </div>
      </section>

      {/* 2 · Encuentra tu club */}
      <section id="clubes" className="scroll-mt-24 bg-brand-light py-12 md:py-24">
        <div className={`${PADDING} flex flex-col items-start gap-8 md:gap-12`}>
          <div className="flex flex-col items-start gap-4">
            <span className="bg-brand-purple/10 p-2 text-xs leading-[1.3] text-brand-purple">Clubes</span>
            <h2 className="text-[32px] font-bold leading-[1.3] text-black md:text-[52px]">Encuentra tu club</h2>
            <p className="text-lg font-extralight leading-[1.3] text-brand-gray-400 md:text-2xl">
              Cuatro espacios abiertos a toda la comunidad. Son gratis, se reúnen cada 15 días y no necesitas inscribirte: solo llega.
            </p>
          </div>

          {/* En móvil, carrusel horizontal para no apilar cuatro tarjetas altas */}
          <ul className="-mx-4 flex w-[calc(100%+2rem)] snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:w-full md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 xl:grid-cols-4">
            {CLUBES.map((club) => {
              const tono = TONO[club.id];
              const sesion = AGENDA_CULTURAL.find((e) => e.club === club.id);
              return (
                <li key={club.id} className="w-[78%] shrink-0 snap-start sm:w-[45%] md:w-auto">
                  <button
                    type="button"
                    onClick={() => verClub(club.id)}
                    className="group flex h-full w-full cursor-pointer flex-col border border-brand-border bg-white text-left transition-shadow hover:shadow-[0_4px_16px_rgba(0,0,0,0.12)]"
                  >
                    <span className={`flex h-[120px] w-full flex-col justify-end gap-1 p-6 font-bold leading-[1.3] md:h-[226px] ${tono.fondo} ${tono.texto}`}>
                      <span className="text-xs tracking-[0.1em]">CLUB DE</span>
                      <span className="text-[32px]">{club.nombre}</span>
                    </span>
                    <span className="flex flex-1 flex-col gap-3 p-6 text-sm leading-[1.3] text-brand-gray-400">
                      <span>{club.texto}</span>
                      {sesion && (
                        <span className="font-bold">
                          Próxima sesión: {fechaLarga(sesion.offset)}
                          <br />
                          {sesion.time} · Piso {sesion.floor} · cada 15 días
                        </span>
                      )}
                      <span className="mt-auto text-brand-blue group-hover:underline">Ver sus sesiones en la agenda</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className={`${BOTON_NEGRO} text-base`}>
            Entérate de cada sesión en Instagram
            <img src={iconoInstagram} alt="" width={20} height={20} className="size-5" />
          </a>
        </div>
      </section>

      {/* 3 · Agenda cultural (compacta) */}
      <section id="agenda" ref={agendaRef} className="scroll-mt-24 py-12 md:py-14">
        <div className={`${PADDING} flex flex-col gap-6 md:gap-8`}>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:gap-10">
            <div className="flex flex-1 flex-col gap-4">
              <h2 className="text-[32px] font-bold leading-[1.3] text-black md:text-[52px]">Agenda cultural</h2>
              <p className="max-w-[926px] text-lg font-extralight leading-[1.3] text-brand-gray-400 md:text-2xl">
                Clubes, cine y exposiciones de los próximos días. Los talleres de formación están en la agenda completa.
              </p>
            </div>
            <Link to="/agenda" className="shrink-0 text-base font-bold text-brand-blue underline hover:text-black">
              Ver agenda completa →
            </Link>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex flex-col border-b border-brand-border">
              <div className="flex gap-2">
                <span className="flex h-8 items-center gap-2 border-b-2 border-brand-blue bg-brand-border/30 px-4 text-sm font-bold leading-[1.2] text-brand-blue">
                  <img src={iconoLista} alt="" width={14} height={14} className="size-3.5" />
                  Vista lista
                </span>
                <Link to="/agenda" className="flex h-8 items-center gap-2 px-4 text-sm leading-[1.2] text-black hover:bg-brand-light">
                  <img src={iconoCalendario} alt="" width={14} height={14} className="size-3.5" />
                  Vista calendario
                </Link>
              </div>
            </div>

            {/* Filtro por club */}
            <div role="group" aria-label="Filtrar por club o tipo" className="-mx-4 flex gap-3 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0">
              {FILTROS.map((f) => {
                const activo = filtro === f.id;
                const tono = f.id === 'todos' ? null : TONO[f.id];
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={activo}
                    onClick={() => {
                      setFiltro(f.id);
                      setVerTodos(false);
                    }}
                    className={`shrink-0 cursor-pointer border-[0.5px] p-2 text-xs leading-[1.3] transition-colors ${
                      activo
                        ? tono
                          ? `${tono.fondo} ${tono.borde} ${tono.texto}`
                          : 'border-[#525252] bg-[#525252] text-white'
                        : tono
                          ? `bg-white ${tono.borde} ${tono.fecha} hover:bg-brand-light`
                          : 'border-[#525252] bg-white text-[#525252] hover:bg-brand-light'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>

            {visibles.length > 0 ? (
              <ul className="grid grid-cols-1 gap-4 md:gap-x-8 md:gap-y-6 lg:grid-cols-2">
                {visibles.map((e, i) => (
                  /* En móvil se ven 3 y el resto con "Ver más eventos"; en escritorio, 6 como en el Figma */
                  <li key={e.id} className={!verTodos && i >= VISIBLES_MOVIL ? 'hidden lg:flex' : 'flex'}>
                    <TarjetaEvento evento={e} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="border border-dashed border-brand-border p-6 text-base text-brand-gray-400">
                No hay sesiones programadas para este filtro en los próximos días.{' '}
                <button type="button" onClick={() => setFiltro('todos')} className="cursor-pointer font-bold text-brand-blue underline">
                  Ver toda la agenda cultural
                </button>
              </p>
            )}

            {eventos.length > VISIBLES_MOVIL && !verTodos && (
              <div className={`flex justify-end ${eventos.length > VISIBLES ? '' : 'lg:hidden'}`}>
                <button type="button" onClick={() => setVerTodos(true)} className={`${BOTON_NEGRO} cursor-pointer`}>
                  Ver más eventos
                  <img src={iconoMas} alt="" width={20} height={20} className="size-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4 · Trivia: ¿Qué leo ahora? (recomendación de libros según cinco preguntas) */}
      <TriviaLibros />

      {/* 4b · De la colección (de la versión anterior): lo que recomiendan los clubes */}
      <section className="py-12 md:py-16">
        <div className={`${PADDING} flex flex-col gap-6`}>
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-bold leading-[1.3] text-black md:text-[32px]">Para llevarte a casa</h2>
            <p className="text-base leading-[1.3] text-brand-gray-400">Lo que recomiendan los clubes este mes. Todo se presta en la biblioteca.</p>
          </div>
          <ul className="-mx-4 flex w-[calc(100%+2rem)] snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:w-full md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
            {RECOMENDADOS.map((r) => (
              <li key={r.titulo} className="w-[80%] shrink-0 snap-start md:w-auto">
                <Link
                  to={r.ruta}
                  className="group flex h-full items-center gap-4 border border-brand-border bg-white p-4 transition-colors hover:border-brand-gray md:p-5"
                >
                  {r.tipo === 'Vinilo' ? (
                    <span
                      className="flex size-16 shrink-0 items-center justify-center rounded-full"
                      style={{ background: `radial-gradient(circle, ${r.color} 0 30%, #111 31% 100%)` }}
                      aria-hidden="true"
                    >
                      <span className="size-2 rounded-full bg-black" />
                    </span>
                  ) : (
                    <span className="flex h-16 w-12 shrink-0 items-end p-1.5 text-white" style={{ background: r.color }} aria-hidden="true">
                      {r.tipo === 'Película' ? <Film className="size-5" /> : <BookOpen className="size-5" />}
                    </span>
                  )}
                  <span className="min-w-0">
                    <span className="block text-xs font-bold text-brand-gray-400">
                      {r.tipo} · {r.por}
                    </span>
                    <span className="block font-bold leading-snug text-brand-gray transition-colors group-hover:text-brand-blue">{r.titulo}</span>
                    <span className="block text-sm text-brand-gray-400">{r.meta}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5 · Participa (de la versión anterior): reto creativo y votación de la programación */}
      <section className="bg-brand-light py-12 md:py-16">
        {/* En móvil empieza cerrado (abierto suma ~1.000 px); en escritorio se ve completo */}
        <div className={`${PADDING} flex flex-col gap-4 lg:hidden`}>
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold uppercase tracking-[0.1em] text-tierra-ink">Participa ahora</span>
            <h2 className="text-2xl font-bold leading-[1.3] text-black">Crea con la comunidad y decide la programación</h2>
            <p className="text-base leading-[1.3] text-brand-gray-400">Súmate al reto creativo de la semana y vota por la próxima sesión.</p>
          </div>
          <button
            type="button"
            onClick={() => setParticipa((v) => !v)}
            aria-expanded={participa}
            aria-controls="cultura-participa"
            className={`${BOTON_NEGRO} cursor-pointer self-start`}
          >
            {participa ? 'Cerrar' : 'Participar'}
          </button>
        </div>
        {/* El componente trae su propio margen inferior y su título: aquí se ajustan */}
        <div id="cultura-participa" className={`${PADDING} [&>div]:mb-0 ${participa ? 'mt-6 block max-lg:[&>div>div:first-child]:hidden' : 'hidden'} lg:block`}>
          <CulturaInteractiva />
        </div>
      </section>

      {/* 6 · CTA: propón una actividad */}
      <section className="bg-black py-10 md:py-16">
        <div className={`${PADDING} flex flex-col items-start justify-between gap-6 md:flex-row md:items-center`}>
          <div className="flex flex-col gap-2 text-white">
            <h2 className="text-2xl font-bold leading-[1.3] md:text-[32px]">¿Tienes una idea para la biblioteca?</h2>
            <p className="text-base leading-[1.3]">Propón un plan, una exposición o una actividad. Te respondemos y la hacemos posible juntos.</p>
          </div>
          <button type="button" onClick={() => setPropuesta(true)} aria-haspopup="dialog" className={`${BOTON_CONTORNO} shrink-0 cursor-pointer border-white`}>
            Proponer una idea
          </button>
        </div>
      </section>

      <Dialogo abierto={propuesta} onCerrar={cerrarPropuesta} etiqueta="Cultura y creatividad" titulo="Propón una actividad, un taller o un club">
        <FormularioPropuesta onCerrar={cerrarPropuesta} />
      </Dialogo>
    </div>
  );
}

export const ExtensionCultural = CulturaCreatividad;
