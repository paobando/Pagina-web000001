import { Fragment, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/UI';
import { BOTON_CONTORNO, BOTON_NEGRO, Columna } from '../components/PaginaServicio';
import { NOTICIAS, fechaNoticiaLarga, type Noticia } from '../constants/noticias';

import fotoAndres from '../assets/images/equipo/andres-londono.jpg';
import fotoAdriana from '../assets/images/equipo/adriana-carvajal.jpg';
import fotoMarcela from '../assets/images/equipo/marcela-marin.jpg';
import iconoTelefono from '../assets/iconos/contacto/phone.svg';
import iconoCorreo from '../assets/iconos/contacto/mail.svg';
import iconoLugar from '../assets/iconos/contacto/map-pin.svg';
import iconoEnlace from '../assets/iconos/prestamo/share-box.svg';

/*
 * Quiénes somos (nodo 5239:30119), Noticias y novedades (5239:30087), Preguntas frecuentes
 * (5239:29812) y Contacto (5239:30035) según el Figma "Bib UX 🐇 Página web" (escritorio 1728).
 * En móvil las columnas se apilan, el equipo y las noticias se recorren deslizando y el filtro
 * de preguntas pasa a chips.
 */

const BREADCRUMB_BIBLIOTECA = { label: 'La biblioteca', path: '/la-biblioteca' };
const CORREO_BIBLIOTECA = 'servicios-biblioteca@listas.icesi.edu.co';
const TELEFONO = '+57 (602) 555 2334 ext. 4157';

/* ───────────────────────────── Piezas comunes ───────────────────────────── */

/** Título 24 px con subrayado corto de dos trazos (componente "Title" del Figma). */
function TituloSeccion({
  children,
  color = 'bg-black',
  texto = 'text-black',
  id,
}: {
  children: ReactNode;
  /** Color del trazo grueso del subrayado. */
  color?: string;
  texto?: string;
  id?: string;
}) {
  return (
    <div className="inline-flex flex-col gap-[11px]">
      <h2 id={id} className={`text-xl md:text-2xl font-bold leading-[1.3] ${texto}`}>
        {children}
      </h2>
      <span className={`block h-[2px] w-1/2 ${color}`} aria-hidden="true" />
    </div>
  );
}

function Chip({ children, tono }: { children: ReactNode; tono: 'amarillo' | 'azul' }) {
  const color = tono === 'amarillo' ? 'bg-brand-yellow text-black' : 'bg-brand-blue/10 text-brand-blue';
  return <span className={`inline-flex self-start p-2 text-xs leading-[1.3] ${color}`}>{children}</span>;
}

function Flecha({ direccion }: { direccion: 'izquierda' | 'derecha' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`size-7 md:size-9 ${direccion === 'izquierda' ? 'rotate-180' : ''}`}>
      <path d="M13.172 12l-4.95-4.95 1.414-1.414L16 12l-6.364 6.364-1.414-1.414z" fill="currentColor" />
    </svg>
  );
}

/* ───────────────────────────── Quiénes somos ───────────────────────────── */

const PILARES = [
  { numero: '01', titulo: 'Conocimiento', texto: 'Ponemos a tu alcance información confiable y te acompañamos a usarla con criterio.' },
  { numero: '02', titulo: 'Creatividad', texto: 'Abrimos espacios para experimentar, explorar ideas y crear.' },
  { numero: '03', titulo: 'Cultura', texto: 'Hacemos de la biblioteca un lugar vivo, con clubes, exposiciones y encuentros abiertos a la comunidad.' },
];

const EJES = [
  {
    titulo: 'Investigación',
    texto: 'Formación, acceso a información y vigilancia de tendencias para acompañar tu investigación, de la primera búsqueda a la publicación.',
    borde: 'border-brand-blue',
    tinta: 'text-brand-blue',
  },
  {
    titulo: 'Pedagogías',
    texto: 'Diseñamos experiencias para aprender a encontrar, evaluar y usar la información con criterio.',
    borde: 'border-brand-green',
    tinta: 'text-tierra-ink',
  },
  {
    titulo: 'Tecnologías',
    texto: 'Ponemos a tu alcance plataformas, repositorios e inteligencia artificial para encontrar, acceder y compartir conocimiento.',
    borde: 'border-brand-purple',
    tinta: 'text-brand-purple',
  },
  {
    titulo: 'Lecturas',
    texto: 'Promovemos la lectura en todas sus formas: académica, literaria y por puro placer.',
    borde: 'border-brand-orange',
    tinta: 'text-fuego-ink',
  },
];

/* En el Figma las demás tarjetas repiten a Andrés con "xxxxx": se muestran solo las tres personas con datos reales. */
const EQUIPO = [
  { nombre: 'Andrés Santiago Londoño', cargo: 'Jefe de biblioteca', correo: 'aslondono@icesi.edu.co', foto: fotoAndres },
  { nombre: 'Adriana Carvajal', cargo: 'Auxiliar de servicios de información', correo: 'acarvajal@icesi.edu.co', foto: fotoAdriana },
  { nombre: 'Marcela Marín', cargo: 'Asistente de gestión de recursos de información', correo: 'mmarin@icesi.edu.co', foto: fotoMarcela },
];

function IconoTeams() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-3.5 shrink-0">
      <rect x="2" y="6" width="12" height="12" rx="1.5" fill="#5454E9" />
      <path d="M5 9h6v1.4H8.7V15H7.3v-4.6H5z" fill="#fff" />
      <circle cx="18.5" cy="7.5" r="2.5" fill="#7B83EB" />
      <path d="M15.5 11h6a.5.5 0 0 1 .5.5V15a3 3 0 0 1-3 3h-.5a3 3 0 0 1-3-3z" fill="#7B83EB" />
    </svg>
  );
}

/** Carrusel horizontal: las flechas se apagan en los extremos y desaparecen si todo cabe. */
function useCarrusel() {
  const ref = useRef<HTMLUListElement>(null);
  const [estado, setEstado] = useState({ inicio: true, fin: true });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const medir = () =>
      setEstado({ inicio: el.scrollLeft <= 4, fin: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
    medir();
    el.addEventListener('scroll', medir, { passive: true });
    window.addEventListener('resize', medir);
    return () => {
      el.removeEventListener('scroll', medir);
      window.removeEventListener('resize', medir);
    };
  }, []);

  const mover = (dir: 1 | -1) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: 'smooth' });
  return { ref, ...estado, mover };
}

export function QuienesSomos() {
  const carrusel = useCarrusel();
  const sinDesplazamiento = carrusel.inicio && carrusel.fin;

  return (
    <div>
      <PageHeader
        title="Quiénes somos"
        description="Conoce lo que nos mueve y al equipo detrás de la biblioteca."
        breadcrumbs={[BREADCRUMB_BIBLIOTECA, { label: 'Quiénes somos' }]}
      />

      {/* Pilares: jerarquía principal, sobre negro */}
      <section aria-labelledby="pilares" className="bg-black py-14 md:py-24">
        <Columna className="flex flex-col gap-10 md:gap-16">
          <div className="flex flex-col gap-4 md:gap-5">
            <Chip tono="amarillo">Nuestra identidad</Chip>
            <h2 id="pilares" className="text-3xl md:text-[52px] font-bold leading-[1.3] text-white">
              Nuestros pilares
            </h2>
            <p className="text-lg md:text-2xl font-extralight leading-[1.3] text-brand-border">
              Somos el lugar donde la información se convierte en aprendizaje, investigación y cultura.
            </p>
          </div>
          <ol className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {PILARES.map((p) => (
              <li key={p.numero} className="flex flex-col gap-2 md:gap-4 border-l border-[#525252] pl-5 md:pl-8 pr-4 py-2">
                <span className="text-2xl md:text-[32px] font-bold leading-[1.3] text-brand-yellow">{p.numero}</span>
                <h3 className="text-[32px] md:text-[44px] xl:text-[52px] font-bold leading-[1.3] text-white">{p.titulo}</h3>
                <p className="text-lg md:text-2xl font-extralight leading-[1.3] text-brand-border">{p.texto}</p>
              </li>
            ))}
          </ol>
        </Columna>
      </section>

      {/* Ejes estratégicos: jerarquía secundaria */}
      <section aria-labelledby="ejes" className="bg-brand-light py-14 md:py-24">
        <Columna className="flex flex-col gap-8 md:gap-10">
          <div className="flex flex-col gap-4">
            <Chip tono="azul">Ejes estratégicos</Chip>
            <h2 id="ejes" className="text-2xl md:text-[32px] font-bold leading-[1.3] text-black">
              Nuestros ejes estratégicos
            </h2>
            <p className="max-w-[900px] text-base leading-[1.3] text-brand-gray-400">
              Los pilares se vuelven acción en cuatro ejes que orientan cada servicio, espacio y proyecto de la biblioteca.
            </p>
          </div>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {EJES.map((e) => (
              <li key={e.titulo} className={`flex flex-col gap-3 bg-white border-l-[6px] p-6 md:p-7 ${e.borde}`}>
                <h3 className={`text-xl md:text-2xl font-bold leading-[1.3] ${e.tinta}`}>{e.titulo}</h3>
                <p className="text-base leading-[1.3] text-brand-gray-400">{e.texto}</p>
              </li>
            ))}
          </ul>
        </Columna>
      </section>

      {/* Equipo */}
      <section aria-labelledby="equipo" className="bg-white pt-14 md:pt-16 pb-16 md:pb-24">
        <Columna className="flex flex-col gap-8 md:gap-12">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-6">
              <h2 id="equipo" className="text-3xl md:text-[52px] font-bold leading-[1.3] text-brand-gray">
                Quiénes trabajan en la biblio
              </h2>
              {!sinDesplazamiento && (
                <div className="hidden sm:flex items-center gap-3.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => carrusel.mover(-1)}
                    disabled={carrusel.inicio}
                    aria-label="Ver personas anteriores"
                    className="flex items-center justify-center border border-brand-muted text-black transition-opacity disabled:opacity-20 enabled:hover:bg-brand-light cursor-pointer disabled:cursor-default"
                  >
                    <Flecha direccion="izquierda" />
                  </button>
                  <button
                    type="button"
                    onClick={() => carrusel.mover(1)}
                    disabled={carrusel.fin}
                    aria-label="Ver más personas"
                    className="flex items-center justify-center border border-brand-muted text-black transition-opacity disabled:opacity-20 enabled:hover:bg-brand-light cursor-pointer disabled:cursor-default"
                  >
                    <Flecha direccion="derecha" />
                  </button>
                </div>
              )}
            </div>
            <p className="text-lg md:text-2xl font-extralight leading-[1.3] text-brand-gray">
              Conoce al equipo que te acompaña en la biblioteca.
            </p>
          </div>

          <ul
            ref={carrusel.ref}
            className="flex gap-6 md:gap-12 lg:gap-20 overflow-x-auto snap-x snap-mandatory scroll-px-4 md:scroll-px-0 -mx-4 px-4 md:mx-0 md:px-0 pb-2 [scrollbar-width:none]"
          >
            {EQUIPO.map((p) => (
              <li key={p.correo} className="relative flex w-[220px] md:w-[260px] shrink-0 snap-start flex-col gap-3">
                <img src={p.foto} alt={`Foto de ${p.nombre}`} width={650} height={761} className="aspect-[216/253] w-full object-cover" />
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-base font-bold leading-[1.3] text-black">{p.nombre}</h3>
                  <p className="text-sm leading-[1.3] text-brand-gray-400">
                    <span className="sr-only">Cargo: </span>
                    {p.cargo}
                  </p>
                  <a href={`mailto:${p.correo}`} className="text-sm leading-[1.3] text-brand-gray-400 hover:text-brand-blue break-all">
                    {p.correo}
                  </a>
                  <a
                    href={`https://teams.microsoft.com/l/chat/0/0?users=${p.correo}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-0.5 inline-flex items-center gap-1 self-start text-sm text-brand-blue underline underline-offset-2 hover:no-underline"
                  >
                    <IconoTeams /> Hablar por Teams
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </Columna>
      </section>
    </div>
  );
}

/* ───────────────────────────── Noticias y novedades ───────────────────────────── */

function ImagenNoticia({ noticia, className = '' }: { noticia: Noticia; className?: string }) {
  const { src, tipo } = noticia.imagen;
  return tipo === 'foto' ? (
    <img src={src} alt="" loading="lazy" className={`object-cover grayscale ${className}`} />
  ) : (
    <span className={`flex items-center justify-center bg-brand-light ${className}`}>
      <img src={src} alt="" loading="lazy" className="h-[80%] w-[80%] object-contain" />
    </span>
  );
}

function MetaNoticia({ noticia, punto = false }: { noticia: Noticia; punto?: boolean }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3.5 gap-y-1">
      <span className="text-base md:text-lg font-bold leading-[1.3] text-brand-blue">{noticia.category}</span>
      {punto && <span aria-hidden="true" className="text-sm text-brand-muted">•</span>}
      <span className={`leading-[1.3] ${punto ? 'text-sm text-brand-muted' : 'text-xs text-brand-gray'}`}>{fechaNoticiaLarga(noticia)}</span>
    </p>
  );
}

/** Fila de noticia: imagen a la izquierda, texto y botón a la derecha (componente "noticias card"). */
function FilaNoticia({ noticia, boton }: { noticia: Noticia; boton: boolean }) {
  return (
    <article className="group relative flex flex-row items-start sm:items-stretch gap-4 sm:gap-6 lg:gap-9 sm:p-4">
      <ImagenNoticia noticia={noticia} className="aspect-square sm:aspect-[350/192] w-24 sm:w-[220px] lg:w-[350px] shrink-0" />
      <div className="flex flex-1 flex-col justify-between gap-4">
        <div className="flex flex-col gap-2.5 md:gap-3.5">
          <MetaNoticia noticia={noticia} />
          <h3 className="text-lg md:text-2xl font-bold leading-[1.2] text-brand-gray">
            <Link to={`/noticia/${noticia.id}`} className="after:absolute after:inset-0 group-hover:text-brand-blue transition-colors">
              {noticia.title}
            </Link>
          </h3>
          <p className="hidden sm:block text-sm leading-[1.3] text-brand-gray">{noticia.excerpt}</p>
        </div>
        {boton && (
          <span className="hidden sm:block" aria-hidden="true">
            <span className={BOTON_NEGRO}>Leer más</span>
          </span>
        )}
      </div>
    </article>
  );
}

const NUEVAS = 4;
const POR_PAGINA = 4;

export function NoticiasNovedades() {
  const [destacada, ...recientes] = NOTICIAS.slice(0, NUEVAS);
  const categorias = ['Todas', ...Array.from(new Set(NOTICIAS.map((n) => n.category)))];
  const [cat, setCat] = useState('Todas');
  const [visibles, setVisibles] = useState(POR_PAGINA);

  /* "Todas" muestra lo que no está arriba; al filtrar se busca en todas las noticias. */
  const otras = cat === 'Todas' ? NOTICIAS.slice(NUEVAS) : NOTICIAS.filter((n) => n.category === cat);
  const mostradas = otras.slice(0, visibles);

  return (
    <div>
      <PageHeader
        title="Noticias y novedades"
        description="Explora las últimas noticias, eventos y actualizaciones de los servicios y recursos de la biblioteca."
        breadcrumbs={[BREADCRUMB_BIBLIOTECA, { label: 'Noticias y novedades' }]}
      />

      {/* Lo nuevo en biblio */}
      <section aria-labelledby="lo-nuevo" className="py-12 md:py-20">
        <Columna className="flex flex-col gap-8">
          <div className="flex flex-col gap-[11px]">
            <h2 id="lo-nuevo" className="text-xl md:text-2xl font-bold leading-[1.3] text-black">
              Lo nuevo en biblio
            </h2>
            <span className="block h-[2px] w-1/2 bg-brand-orange" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,557fr)_minmax(0,883fr)] lg:gap-12 lg:items-center">
            <article className="group relative flex flex-col gap-6 md:gap-8">
              <ImagenNoticia noticia={destacada} className="aspect-[557/417] w-full" />
              <div className="flex flex-col gap-3.5">
                <MetaNoticia noticia={destacada} punto />
                <h3 className="text-2xl md:text-[32px] font-bold leading-[1.3] text-brand-gray">
                  <Link to={`/noticia/${destacada.id}`} className="after:absolute after:inset-0 group-hover:text-brand-blue transition-colors">
                    {destacada.title}
                  </Link>
                </h3>
                <p className="text-sm leading-[1.3] text-brand-gray">{destacada.excerpt}</p>
              </div>
              <span className={`${BOTON_CONTORNO} self-start`} aria-hidden="true">
                Leer más
              </span>
            </article>

            <ul className="flex flex-col gap-6 sm:gap-3">
              {recientes.map((n) => (
                <li key={n.id}>
                  <FilaNoticia noticia={n} boton={false} />
                </li>
              ))}
            </ul>
          </div>
        </Columna>
      </section>

      {/* Otras noticias */}
      <section aria-labelledby="otras" className="pb-16 md:pb-20">
        <Columna className="flex flex-col gap-8 md:gap-12">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-[11px] self-start">
              <h2 id="otras" className="text-xl md:text-2xl font-bold leading-[1.3] text-black">
                Otras noticias
              </h2>
              <span className="block h-[2px] w-1/2 bg-brand-green" aria-hidden="true" />
            </div>
            <div
              role="group"
              aria-label="Filtrar por categoría"
              className="flex gap-3 overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0 [scrollbar-width:none]"
            >
              {categorias.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={cat === c}
                  onClick={() => {
                    setCat(c);
                    setVisibles(POR_PAGINA);
                  }}
                  className={`shrink-0 p-2 text-xs leading-[1.3] transition-colors cursor-pointer ${
                    cat === c ? 'bg-black text-white' : 'bg-brand-border text-[#525252] hover:bg-brand-gray-200'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {mostradas.length > 0 ? (
            <ul className="flex flex-col gap-6 sm:gap-4 md:px-8" aria-live="polite">
              {mostradas.map((n) => (
                <li key={n.id}>
                  <FilaNoticia noticia={n} boton />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-base text-brand-gray-400 md:px-8" aria-live="polite">
              No hay más noticias de esta categoría por ahora.
            </p>
          )}

          {otras.length > visibles && (
            <button type="button" onClick={() => setVisibles((v) => v + POR_PAGINA)} className={`${BOTON_CONTORNO} self-end cursor-pointer`}>
              Ver más noticias
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">
                <path d="M11 11V5h2v6h6v2h-6v6h-2v-6H5v-2z" fill="currentColor" />
              </svg>
            </button>
          )}
        </Columna>
      </section>
    </div>
  );
}

/* ───────────────────────────── Preguntas frecuentes ───────────────────────────── */

type Pregunta = { p: string; r: ReactNode };
type GrupoPreguntas = { id: string; titulo: string; preguntas: Pregunta[] };

const ENLACE = 'font-bold text-brand-blue underline underline-offset-2 hover:no-underline';

/*
 * Respuestas del Figma. Las de "encontrar un libro", "equipos de cómputo" (2), "graduados" y
 * "entregar tarde" no venían en el diseño: las redactó Claude con los datos de las páginas de
 * Préstamos y Yo soy (pendiente de validar).
 */
const PREGUNTAS: GrupoPreguntas[] = [
  {
    id: 'general',
    titulo: 'Información general',
    preguntas: [
      {
        p: '¿Cómo encuentro un libro en las estanterías de la biblioteca?',
        r: (
          <>
            Búscalo en el{' '}
            <Link to="/catalogo-publico" className={ENLACE}>catálogo público</Link> y anota su signatura topográfica: el código
            que aparece en la etiqueta del lomo. Los libros están ordenados por ese código. Si no lo encuentras, pregunta en
            cualquier punto de atención.
          </>
        ),
      },
      {
        p: '¿La biblioteca tiene convenios interbibliotecarios?',
        r: (
          <>
            Sí, tenemos convenios con instituciones locales y nacionales. Consulta los detalles en la página de{' '}
            <Link to="/prestamo-interbibliotecario" className={ENLACE}>préstamo interbibliotecario</Link>.
          </>
        ),
      },
    ],
  },
  {
    id: 'prestamos',
    titulo: 'Préstamos',
    preguntas: [
      {
        p: '¿Por cuánto tiempo se prestan los libros de la biblioteca?',
        r: 'Depende de la colección. General: 7 días, renovables hasta 5 veces en línea y 5 veces de forma presencial. Literatura: 15 días, con las mismas renovaciones. Referencia: 2 días, sin renovación. Reserva: todo el día, en el horario de servicio. La hemeroteca y la videoteca tienen tiempos propios.',
      },
      {
        p: '¿Qué hago si no puedo renovar un libro en línea?',
        r: (
          <>
            Acércate al segundo piso de la biblioteca, escríbenos por Sofi (el chat institucional), al correo{' '}
            <a href={`mailto:${CORREO_BIBLIOTECA}`} className={`${ENLACE} break-all`}>{CORREO_BIBLIOTECA}</a> o llámanos al {TELEFONO}.
          </>
        ),
      },
      {
        p: '¿Puedo reservar un libro que otra persona tiene prestado?',
        r: (
          <>
            Sí. La reserva se hace desde el <Link to="/catalogo-publico" className={ENLACE}>catálogo público</Link> de la biblioteca.
          </>
        ),
      },
    ],
  },
  {
    id: 'espacios',
    titulo: 'Espacios y equipos',
    preguntas: [
      {
        p: '¿Cómo reservo una sala de estudio?',
        r: (
          <>
            Haz la reserva en el <Link to="/reserva-de-salas" className={ENLACE}>sistema institucional de reservas de salas</Link>.
            Debes ser usuario activo, no tener multas ni sanciones y llegar a la hora reservada. Las salas de estudio se prestan
            hasta por 2 horas, no renovables. En pregrado puedes hacer una reserva cada 3 días; en posgrado, una cada 15 días.
            Si no vas a usarla, cancela la reserva para que otra persona pueda tomarla.
          </>
        ),
      },
      {
        p: '¿Quiénes pueden pedir prestados los equipos de cómputo y cómo se hace?',
        r: (
          <>
            Cualquier usuario activo de la Universidad sin multas ni sanciones vigentes. Ve al punto de circulación y préstamo
            del segundo piso con tu carnet vigente y tu documento de identidad. Los equipos se usan solo dentro del campus. Más
            detalles en <Link to="/prestamo-de-recursos-moviles" className={ENLACE}>préstamo de equipos</Link>.
          </>
        ),
      },
      {
        p: '¿Por cuánto tiempo se prestan los equipos de cómputo?',
        r: 'Entre 1 y 5 horas. Si necesitas más tiempo, puedes renovarlo por 3 horas más. Si te retrasas, pagas $5.000 por hora por cada elemento (portátil, cargador o diadema).',
      },
      { p: '¿Dónde puedo imprimir?', r: 'Puedes imprimir en el sótano del edificio de la biblioteca.' },
    ],
  },
  {
    id: 'recursos',
    titulo: 'Recursos electrónicos',
    preguntas: [
      {
        p: 'Soy graduado: ¿a qué bases de datos tengo acceso?',
        r: (
          <>
            Como graduado puedes consultar una selección de recursos electrónicos y bases de datos desde los equipos del campus.
            Verifica que tu carnet de graduado esté activo y revisa los beneficios en{' '}
            <Link to="/yo-soy/graduado" className={ENLACE}>Yo soy graduado</Link>.
          </>
        ),
      },
      {
        p: '¿Cómo consulto las bases de datos desde mi casa?',
        r: (
          <>
            Las <Link to="/bases-de-datos" className={ENLACE}>bases de datos</Link> son de acceso remoto: puedes consultarlas
            desde cualquier lugar con tu usuario único (documento de identidad y contraseña) y conexión a internet.
          </>
        ),
      },
      {
        p: '¿Cómo consigo un artículo que la biblioteca no tiene?',
        r: (
          <>
            Escribe a{' '}
            <a href="mailto:basesdedatos@listas.icesi.edu.co" className={`${ENLACE} break-all`}>basesdedatos@listas.icesi.edu.co</a>{' '}
            con el título y el autor del artículo, el nombre de la revista (si aplica) y la URL o el DOI. Te respondemos en un
            máximo de 48 horas hábiles.
          </>
        ),
      },
    ],
  },
  {
    id: 'formacion',
    titulo: 'Formación e investigación',
    preguntas: [
      {
        p: '¿Cómo programo una capacitación?',
        r: (
          <>
            Diligencia el formulario de solicitud de formación de usuarios, ingresando con tu usuario único. Para sesiones
            grupales, hazlo con al menos 8 días hábiles de antelación, porque se requiere una sala de cómputo. Si son hasta 3
            personas, también puedes escribir a{' '}
            <a href="mailto:basesdedatos@listas.icesi.edu.co" className={`${ENLACE} break-all`}>basesdedatos@listas.icesi.edu.co</a>{' '}
            o acercarte al tercer piso, área de Servicios Especializados de Información (SEI). Mira las opciones en{' '}
            <Link to="/formacion-y-asesoria" className={ENLACE}>formación y asesoría</Link>.
          </>
        ),
      },
      {
        p: '¿Dónde reviso si mi trabajo tiene similitud con otros documentos?',
        r: (
          <>
            Con el servicio de <Link to="/check-bit" className={ENLACE}>análisis de similitud</Link> de la biblioteca. Puedes
            enviar tu documento por correo o, si tu profesor lo tiene activo en su curso de Samán o Intu, subirlo allí. Los
            pasos están en la página del servicio.
          </>
        ),
      },
    ],
  },
  {
    id: 'multas',
    titulo: 'Multas y sanciones',
    preguntas: [
      {
        p: '¿Qué sucede si no entrego a tiempo un libro o un recurso?',
        r: 'Se genera una multa: $7.000 por cada día de retraso y por cada libro; si el libro es de Reserva, $5.000 por cada hora. En los equipos, $5.000 por hora por cada elemento. Mientras tengas multas pendientes no puedes prestar, renovar ni reservar salas.',
      },
      { p: '¿Dónde consulto mis multas?', r: 'La multa queda cargada a tu usuario. Puedes verla en Banner como un pago pendiente o vencido.' },
    ],
  },
];

function PreguntaAcordeon({ pregunta, abierta, onCambiar }: { pregunta: Pregunta; abierta: boolean; onCambiar: () => void }) {
  const id = useRef(`r-${Math.random().toString(36).slice(2, 9)}`).current;
  return (
    <div className="bg-white border-b-[0.5px] border-brand-muted">
      <h3>
        <button
          type="button"
          onClick={onCambiar}
          aria-expanded={abierta}
          aria-controls={id}
          className="group flex w-full items-center gap-4 p-4 text-left cursor-pointer"
        >
          <span
            className={`flex-1 text-base font-bold leading-[1.3] transition-colors ${
              abierta ? 'text-brand-blue' : 'text-black opacity-60 group-hover:opacity-100'
            }`}
          >
            {pregunta.p}
          </span>
          <svg
            viewBox="0 0 20 20"
            aria-hidden="true"
            className={`size-4 shrink-0 transition-transform duration-200 ${abierta ? 'rotate-180 text-brand-blue' : 'text-black opacity-60'}`}
          >
            <path d="M10.0001 10.9766L14.1251 6.85156L15.3034 8.0299L10.0001 13.3332L4.69678 8.0299L5.87511 6.85156L10.0001 10.9766Z" fill="currentColor" />
          </svg>
        </button>
      </h3>
      {abierta && (
        <div id={id} className="px-4 pb-6 text-base leading-[1.3] text-[#666]">
          {pregunta.r}
        </div>
      )}
    </div>
  );
}

export function PreguntasFrecuentes() {
  const [filtros, setFiltros] = useState<string[]>([]);
  const [abiertas, setAbiertas] = useState<Set<string>>(() => new Set(['general-1']));
  const grupos = filtros.length ? PREGUNTAS.filter((g) => filtros.includes(g.id)) : PREGUNTAS;

  const alternarFiltro = (id: string) =>
    setFiltros((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  const alternarPregunta = (clave: string) =>
    setAbiertas((s) => {
      const n = new Set(s);
      if (n.has(clave)) n.delete(clave);
      else n.add(clave);
      return n;
    });

  return (
    <div>
      <PageHeader
        title="Preguntas frecuentes"
        description="Encuentra respuestas rápidas a las inquietudes más comunes sobre el uso de la biblioteca."
        breadcrumbs={[BREADCRUMB_BIBLIOTECA, { label: 'Preguntas frecuentes' }]}
      />

      <section className="py-10 md:py-20">
        <Columna className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-[77px]">
          {/* Filtro: casillas en escritorio (columna fija), chips deslizables en móvil */}
          <fieldset className="min-w-0 lg:sticky lg:top-28 lg:w-[285px] lg:shrink-0 lg:bg-brand-light lg:p-8">
            <legend className="sr-only">Filtrar por categoría</legend>
            <p className="hidden lg:block mb-5 text-lg font-bold leading-[1.2] text-black" aria-hidden="true">
              Todas las categorías
            </p>
            <div className="hidden lg:flex flex-col gap-3">
              {PREGUNTAS.map((g) => (
                <label key={g.id} className="flex items-center gap-2 text-sm leading-[1.3] text-brand-gray cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filtros.includes(g.id)}
                    onChange={() => alternarFiltro(g.id)}
                    className="size-3.5 accent-brand-blue cursor-pointer"
                  />
                  {g.titulo}
                </label>
              ))}
              {filtros.length > 0 && (
                <button type="button" onClick={() => setFiltros([])} className="mt-2 self-start text-sm font-bold text-brand-blue hover:underline cursor-pointer">
                  Ver todas
                </button>
              )}
            </div>
            <div className="flex lg:hidden gap-2 overflow-x-auto -mx-4 px-4 [scrollbar-width:none]">
              <button
                type="button"
                aria-pressed={filtros.length === 0}
                onClick={() => setFiltros([])}
                className={`shrink-0 p-2 text-xs leading-[1.3] cursor-pointer ${filtros.length === 0 ? 'bg-black text-white' : 'bg-brand-light text-brand-gray'}`}
              >
                Todas
              </button>
              {PREGUNTAS.map((g) => {
                const on = filtros.includes(g.id);
                return (
                  <button
                    key={g.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => alternarFiltro(g.id)}
                    className={`shrink-0 p-2 text-xs leading-[1.3] cursor-pointer ${on ? 'bg-black text-white' : 'bg-brand-light text-brand-gray'}`}
                  >
                    {g.titulo}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="flex flex-1 min-w-0 flex-col gap-10 md:gap-12">
            {grupos.map((g) => (
              <div key={g.id} className="flex flex-col gap-3">
                <TituloSeccion color="bg-brand-blue" texto="text-brand-blue">
                  {g.titulo}
                </TituloSeccion>
                <div className="border-t-[0.5px] border-brand-muted">
                  {g.preguntas.map((q, i) => {
                    const clave = `${g.id}-${i}`;
                    return (
                      <Fragment key={clave}>
                        <PreguntaAcordeon pregunta={q} abierta={abiertas.has(clave)} onCambiar={() => alternarPregunta(clave)} />
                      </Fragment>
                    );
                  })}
                </div>
              </div>
            ))}

            <div className="flex flex-col gap-6 bg-brand-light px-6 py-10 md:flex-row md:items-center md:justify-between md:px-[102px] md:py-16">
              <div className="flex flex-col gap-3.5 text-brand-gray">
                <h2 className="text-xl md:text-2xl font-bold leading-[1.3]">¿No encontraste lo que buscabas?</h2>
                <p className="text-base leading-[1.3]">Nuestro equipo está listo para ayudarte con cualquier duda.</p>
              </div>
              <Link to="/contacto" className={`${BOTON_NEGRO} self-start md:self-auto text-base`}>
                Contáctanos
              </Link>
            </div>
          </div>
        </Columna>
      </section>
    </div>
  );
}

/* ───────────────────────────── Contacto ───────────────────────────── */

const TEMAS = [
  'Préstamos y renovaciones',
  'Reserva de salas',
  'Bases de datos y recursos electrónicos',
  'Formación y asesoría',
  'Cultura y eventos',
  'Sugerencia de compra',
  'Felicitaciones, quejas o reclamos',
  'Otro tema',
];

const REDES = [
  { nombre: 'Facebook', url: 'https://www.facebook.com/biblioicesi' },
  { nombre: 'Instagram', url: 'https://www.instagram.com/biblioicesi/' },
  { nombre: 'YouTube', url: 'https://www.youtube.com/channel/UCdrU3JE_YnRw1uBaZVMO4qA/' },
  { nombre: 'TikTok', url: 'https://www.tiktok.com/@biblioicesi' },
];

const MAPS_URL = 'https://maps.app.goo.gl/9tJMLngJ7iCveEF96';
const MAPS_EMBED = 'https://www.google.com/maps?q=Universidad+Icesi,+Calle+18+122-135,+Cali&z=16&output=embed';

const ENTRADA_CONTACTO =
  'w-full border-[0.5px] border-brand-gray-200 bg-white p-2 text-sm leading-[1.3] text-black placeholder:text-[#666] focus:border-black focus:outline-none';

function CampoContacto({ etiqueta, children }: { etiqueta: string; children: ReactNode }) {
  return (
    <label className="flex flex-1 flex-col gap-3 md:gap-4 text-sm font-light leading-[1.3] text-black">
      {etiqueta}
      {children}
    </label>
  );
}

function IconoChat() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 text-brand-blue">
      <path
        d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm0-2a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm-1-5h2v2h-2v-2zm2-1.645V14h-2v-1.5a1 1 0 0 1 1-1 1.5 1.5 0 1 0-1.471-1.794l-1.962-.393A3.501 3.501 0 1 1 13 13.355z"
        fill="currentColor"
      />
    </svg>
  );
}

function TarjetaCanal({ icono, titulo, linea, children }: { icono: ReactNode; titulo: string; linea: string; children: ReactNode }) {
  return (
    <li className="flex items-start gap-4 bg-white p-4">
      <span className="flex size-12 shrink-0 items-center justify-center bg-brand-light">{icono}</span>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="inline-flex flex-col gap-[11px] self-start">
          <h3 className="text-lg font-bold leading-[1.3] text-brand-gray">{titulo}</h3>
          <span className={`block h-[1.5px] bg-brand-gray ${linea}`} aria-hidden="true" />
        </div>
        <div className="text-base leading-[1.3] text-brand-gray-400">{children}</div>
      </div>
    </li>
  );
}

export function Contacto() {
  const [enviado, setEnviado] = useState(false);

  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setEnviado(true);
  };

  return (
    <div>
      <PageHeader
        title="Contacto"
        description="Estamos disponibles para resolver tus dudas y recibir tus sugerencias a través de nuestros diferentes canales."
        breadcrumbs={[BREADCRUMB_BIBLIOTECA, { label: 'Contacto' }]}
      />

      <section className="py-10 md:py-20">
        <div className="mx-auto grid w-full max-w-[1232px] grid-cols-1 gap-10 px-4 md:px-8 lg:grid-cols-2 lg:gap-16">
          {/* Formulario (simulado, como el resto del prototipo) */}
          <div className="self-start border border-[#d4d4db] bg-white p-6 md:p-8 drop-shadow-[0_4px_8px_rgba(0,0,0,0.08)]">
            {enviado ? (
              <div role="status" className="flex flex-col gap-6">
                <TituloSeccion>¡Gracias por escribirnos!</TituloSeccion>
                <p className="text-base leading-[1.3] text-black">
                  Recibimos tu mensaje. Te respondemos al correo que nos dejaste en un máximo de 2 días hábiles.
                </p>
                <button type="button" onClick={() => setEnviado(false)} className={`${BOTON_CONTORNO} self-start cursor-pointer`}>
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={enviar} className="flex flex-col gap-6 md:gap-8">
                <TituloSeccion>Escríbenos, te leemos</TituloSeccion>
                <p className="text-base leading-[1.3] text-black">
                  ¿Tienes algo que decirnos? Comentarios, sugerencias o preguntas, todo cuenta. Escríbenos y te respondemos pronto.
                </p>
                <div className="flex flex-col gap-6 sm:flex-row sm:gap-8">
                  <CampoContacto etiqueta="Nombre *">
                    <input type="text" name="nombre" required autoComplete="name" placeholder="Ej: Juan Pérez" className={ENTRADA_CONTACTO} />
                  </CampoContacto>
                  <CampoContacto etiqueta="Correo electrónico *">
                    <input
                      type="email"
                      name="correo"
                      required
                      autoComplete="email"
                      placeholder="Ej: juanperez@gmail.com"
                      className={ENTRADA_CONTACTO}
                    />
                  </CampoContacto>
                </div>
                <CampoContacto etiqueta="¿Sobre qué quieres escribirnos? *">
                  <span className="relative block">
                    <select name="tema" required defaultValue="" className={`${ENTRADA_CONTACTO} appearance-none pr-9 invalid:text-[#666] cursor-pointer`}>
                      <option value="" disabled>
                        Elige un servicio o tema
                      </option>
                      {TEMAS.map((t) => (
                        <option key={t} className="text-black">
                          {t}
                        </option>
                      ))}
                    </select>
                    <svg viewBox="0 0 20 20" aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2">
                      <path d="M10.0001 10.9766L14.1251 6.85156L15.3034 8.0299L10.0001 13.3332L4.69678 8.0299L5.87511 6.85156L10.0001 10.9766Z" fill="currentColor" />
                    </svg>
                  </span>
                </CampoContacto>
                <CampoContacto etiqueta="Cuéntanos *">
                  <textarea
                    name="mensaje"
                    required
                    rows={5}
                    placeholder="Describe tu inquietud detalladamente"
                    className={`${ENTRADA_CONTACTO} h-28 resize-y`}
                  />
                </CampoContacto>
                <button type="submit" className={`${BOTON_NEGRO} w-full text-base font-semibold cursor-pointer`}>
                  Enviar mensaje
                </button>
              </form>
            )}
          </div>

          {/* Canales */}
          <div className="flex flex-col gap-6">
            <TituloSeccion>Canales de atención</TituloSeccion>
            <ul className="flex flex-col gap-3">
              <TarjetaCanal icono={<img src={iconoTelefono} alt="" className="size-6" />} titulo="Teléfono" linea="w-[39px]">
                <a href="tel:+576025552334,4157" className="hover:text-brand-blue">{TELEFONO}</a>
              </TarjetaCanal>
              <TarjetaCanal icono={<img src={iconoCorreo} alt="" className="size-6" />} titulo="Correo" linea="w-[29px]">
                <a href={`mailto:${CORREO_BIBLIOTECA}`} className="break-all hover:text-brand-blue">{CORREO_BIBLIOTECA}</a>
              </TarjetaCanal>
              <TarjetaCanal icono={<IconoChat />} titulo="Chat institucional" linea="w-[76px]">
                Escríbenos por Sofi, el chat institucional de la Universidad.
              </TarjetaCanal>
              <TarjetaCanal icono={<img src={iconoLugar} alt="" className="size-6" />} titulo="Atención presencial" linea="w-[84px]">
                Lunes a viernes de 7:00 a. m. a 9:00 p. m. y sábados de 7:00 a. m. a 5:00 p. m. en jornada continua.
              </TarjetaCanal>
            </ul>
            <div className="flex flex-col gap-5 bg-brand-light p-6 md:p-8">
              <h2 className="text-lg font-bold leading-[1.2] text-black">Síguenos en redes</h2>
              <ul className="flex flex-wrap gap-3 md:gap-[19px]">
                {REDES.map((r) => (
                  <li key={r.nombre}>
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-[30px] items-center bg-black px-2 text-sm leading-[1.3] text-white transition-colors hover:bg-brand-blue"
                    >
                      {r.nombre}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Ubicación */}
      <section aria-labelledby="ubicacion" className="bg-brand-light py-12 md:py-20">
        <div className="mx-auto grid w-full max-w-[1232px] grid-cols-1 gap-8 px-4 md:px-8 lg:grid-cols-[minmax(0,362fr)_minmax(0,778fr)] lg:gap-7">
          <div className="flex flex-col gap-6">
            <TituloSeccion id="ubicacion">Nuestra ubicación</TituloSeccion>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <h3 className="text-lg font-bold leading-[1.3] text-brand-gray">Dirección</h3>
                <p className="text-base leading-[1.3] text-brand-gray-400">Calle 18 No. 122-135, Cali, Colombia</p>
              </div>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 self-start py-1 text-sm leading-[1.3] text-black hover:text-brand-blue hover:underline"
              >
                Abrir en Google Maps <img src={iconoEnlace} alt="" className="size-[18px]" />
              </a>
            </div>
          </div>
          <div className="h-[237px] md:h-[280px] lg:h-[237px] bg-brand-yellow">
            <iframe
              title="Mapa de la Universidad Icesi en Cali"
              src={MAPS_EMBED}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="size-full border-0"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
