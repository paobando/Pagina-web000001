import { Fragment, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/UI';
import { BOTON_CONTORNO, BOTON_NEGRO, Columna } from '../components/PaginaServicio';
import FotoRemota from '../components/FotoRemota';
import { FORMULARIO_SERVICIOS, FORMULARIO_SUGERENCIA, MEDIOS, RESOLUCION_MULTAS, REDES as URL_REDES } from '../constants/enlaces';
import { NOTICIAS, fechaNoticiaLarga, type Noticia } from '../constants/noticias';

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

/* Equipo publicado en el sitio al aire, en el mismo orden. Maryory y Marcela Fajardo no tienen foto publicada. */
const FOTOS_EQUIPO = `${MEDIOS}/2026/11`;
const EQUIPO: { nombre: string; cargo: string; usuario: string; foto?: string }[] = [
  { nombre: 'John Forero Pinzón', cargo: 'Coordinador de gestión de información', usuario: 'jforero', foto: `${FOTOS_EQUIPO}/John-729x1024.png` },
  { nombre: 'Bibián Cárdenas', cargo: 'Coordinadora de servicios de información', usuario: 'bacardenas', foto: `${FOTOS_EQUIPO}/Bibi-729x1024.png` },
  { nombre: 'Adriana Carvajal', cargo: 'Auxiliar de servicios de información', usuario: 'acarvajal', foto: fotoAdriana },
  { nombre: 'Maryory Diosa', cargo: 'Auxiliar de servicios de información', usuario: 'madiosa' },
  { nombre: 'Vanessa Lasso', cargo: 'Auxiliar de servicios de información', usuario: 'fvlasso', foto: `${FOTOS_EQUIPO}/Vane-728x1024.png` },
  { nombre: 'Andrés Felipe Velez', cargo: 'Auxiliar de gestión de información', usuario: 'afvelez', foto: `${FOTOS_EQUIPO}/Felipe-728x1024.png` },
  { nombre: 'Marcela Marín', cargo: 'Asistente de gestión de recursos de información', usuario: 'mmarin', foto: fotoMarcela },
  { nombre: 'Lady Hernández', cargo: 'Asistente de gestión de recursos de información', usuario: 'lahernan', foto: `${FOTOS_EQUIPO}/Lady-768x1080.png` },
  { nombre: 'Marly Barrera Castro', cargo: 'Asistente de adquisiciones', usuario: 'mdbarrera', foto: `${FOTOS_EQUIPO}/Marly-729x1024.png` },
  { nombre: 'Sandra Paola López Vargas', cargo: 'Asistente de servicios especializados de información', usuario: 'slopez', foto: `${FOTOS_EQUIPO}/Sandra-Pao-728x1024.png` },
  { nombre: 'Vivian Quintero Barrera', cargo: 'Asistente de servicios especializados de información', usuario: 'vyquintero', foto: `${FOTOS_EQUIPO}/Vivi-728x1024.png` },
  { nombre: 'Marcela Fajardo Bermúdez', cargo: 'Asistente de cienciometría y vigilancia tecnológica', usuario: 'emfajardo' },
  { nombre: 'Paola Obando', cargo: 'Asistente de servicios y formación cultural', usuario: 'paobando', foto: `${FOTOS_EQUIPO}/Pao-728x1024.png` },
];

const correoDe = (usuario: string) => `${usuario}@icesi.edu.co`;
const iniciales = (nombre: string) => nombre.split(' ').slice(0, 2).map((p) => p[0]).join('');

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
              Conoce a los trainers de información, líderes de investigación y equipo de soporte que guían tu camino.
            </p>
          </div>

          <ul
            ref={carrusel.ref}
            className="flex gap-6 md:gap-12 lg:gap-20 overflow-x-auto snap-x snap-mandatory scroll-px-4 md:scroll-px-0 -mx-4 px-4 md:mx-0 md:px-0 pb-2 [scrollbar-width:none]"
          >
            {EQUIPO.map((p) => (
              <li key={p.usuario} className="relative flex w-[220px] md:w-[260px] shrink-0 snap-start flex-col gap-3">
                <FotoRemota
                  src={p.foto}
                  alt={p.foto ? `Foto de ${p.nombre}` : ''}
                  className="aspect-[216/253] w-full object-top"
                  respaldo={<span aria-hidden="true" className="text-5xl font-bold text-brand-gray-200">{iniciales(p.nombre)}</span>}
                />
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-base font-bold leading-[1.3] text-black">{p.nombre}</h3>
                  <p className="text-sm leading-[1.3] text-brand-gray-400">
                    <span className="sr-only">Cargo: </span>
                    {p.cargo}
                  </p>
                  <a href={`mailto:${correoDe(p.usuario)}`} className="text-sm leading-[1.3] text-brand-gray-400 hover:text-brand-blue break-all">
                    {correoDe(p.usuario)}
                  </a>
                  <a
                    href={`https://teams.microsoft.com/l/chat/0/0?users=${correoDe(p.usuario)}`}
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
  return (
    <FotoRemota
      src={noticia.imagen}
      alt=""
      className={className}
      respaldo={<span aria-hidden="true" className="p-2 text-center text-xs font-bold text-brand-gray-400">{noticia.category}</span>}
    />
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
      <ImagenNoticia noticia={noticia} className="aspect-square sm:aspect-[1024/451] w-24 sm:w-[220px] lg:w-[350px] shrink-0" />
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
              <ImagenNoticia noticia={destacada} className="aspect-[1024/451] w-full" />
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

/* Preguntas y respuestas publicadas en el sitio al aire (diciembre de 2026), en el mismo orden. */
const LISTA = 'my-3 flex flex-col gap-2 pl-5';
const CorreoSei = () => (
  <a href="mailto:basesdedatos@listas.icesi.edu.co" className={`${ENLACE} break-all`}>basesdedatos@listas.icesi.edu.co</a>
);
const Externo = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer" className={ENLACE}>{children}</a>
);

const PREGUNTAS: GrupoPreguntas[] = [
  {
    id: 'general',
    titulo: 'Información general',
    preguntas: [
      {
        p: '¿Cómo encuentro un libro en las estanterías de la biblioteca?',
        r: (
          <>
            Primero busca el libro en el <Link to="/catalogo-publico" className={ENLACE}>catálogo público</Link>. Allí encuentras
            la signatura topográfica, la colección y la disponibilidad del material. Con esos datos ve a las estanterías: las
            fichas técnicas te ayudan a ubicarlo. El equipo de la Biblioteca también está disponible para ayudarte.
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
        p: 'Intenté renovar el libro en línea y no me dejó. ¿Qué debo hacer?',
        r: (
          <>
            Comunícate con nosotros para que revisemos la situación:
            <ul className={`${LISTA} list-disc`}>
              <li>En persona: segundo piso de la biblioteca.</li>
              <li>Chat: escríbenos por Sofi, el chat institucional.</li>
              <li>
                Correo: <a href={`mailto:${CORREO_BIBLIOTECA}`} className={`${ENLACE} break-all`}>{CORREO_BIBLIOTECA}</a>
              </li>
              <li>Teléfono: {TELEFONO}</li>
            </ul>
          </>
        ),
      },
      {
        /* El sitio al aire dice 8 días aquí y 7 en Préstamo de material impreso: se deja 7 hasta que Pao confirme. */
        p: '¿Por cuánto tiempo se prestan los libros de la Biblioteca?',
        r: (
          <>
            Depende de la colección en la que esté el material:
            <ul className={`${LISTA} list-disc`}>
              <li><b>General:</b> 7 días. Se renueva hasta 5 veces en línea y 5 en persona, presentando el material.</li>
              <li>
                <b>Reserva:</b> todo el día, en el horario de servicio. Después de las 7:00 p. m., si hay más de un ejemplar, puedes
                llevarlo y entregarlo al otro día antes de las 8:00 a. m.
              </li>
              <li><b>Literatura:</b> 15 días. Se renueva hasta 5 veces en línea y 5 en persona, presentando el material.</li>
              <li><b>Referencia:</b> 2 días, sin renovación.</li>
              <li>
                <b>Tesis, trabajos de grado y casos:</b> los que tienen autorización del autor se consultan en el{' '}
                <Link to="/repositorio-academico" className={ENLACE}>Repositorio académico</Link>. Los de consulta interna están en
                Servicios Especializados de Información (SEI).
              </li>
              <li>
                <b>Hemeroteca:</b> las revistas de exhibición, 3 horas (menos la actual); las de colección, 8 días, renovables hasta
                2 veces.
              </li>
              <li>
                <b>Videoteca:</b> 3 horas o lo que dure el video, en las 2 salas de video. Por derechos de autor no se presta a
                domicilio.
              </li>
            </ul>
          </>
        ),
      },
    ],
  },
  {
    id: 'recursos',
    titulo: 'Recursos digitales',
    preguntas: [
      {
        p: 'Soy un graduado, ¿a qué bases de datos tengo acceso?',
        r: (
          <>
            A estas bases de datos suscritas: Springer, ScienceDirect, Taylor &amp; Francis, Oxford Academic, SAGE, Scopus y
            DynaMedex. Encuentra los enlaces en <Link to="/yo-soy/graduado" className={ENLACE}>Yo soy graduado</Link>.
          </>
        ),
      },
      {
        p: '¿Cómo consulto las bases de datos desde mi casa?',
        r: (
          <>
            Las <Link to="/bases-de-datos" className={ENLACE}>bases de datos</Link> son de acceso remoto. Puedes consultarlas desde
            cualquier lugar con tu usuario único y tu contraseña.
          </>
        ),
      },
      {
        p: '¿Cómo consigo un artículo que la biblioteca no tiene?',
        r: (
          <>
            Escribe a <CorreoSei /> con el título y el autor del artículo, el nombre de la revista (si aplica) y la URL o el DOI. Te
            respondemos en un máximo de 48 horas hábiles.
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
        p: '¿Qué sucede si no entrego a tiempo un libro o recurso?',
        r: (
          <>
            Se te carga una multa que depende de la colección o del servicio:
            <ul className={`${LISTA} list-disc`}>
              <li>General, literatura, referencia y hemeroteca: $7.000 por día.</li>
              <li>Reserva, videoteca y salas de video: $5.000 por hora de retraso.</li>
              <li>Portátiles y diademas: $5.000 por hora de retraso.</li>
            </ul>
            Si entregas un equipo después de las 9:00 p. m. entre semana o de las 5:00 p. m. los sábados, o si lo abandonas, se
            suspenden tus servicios de la Biblioteca por 2 meses. La Rectoría definió estos valores en la{' '}
            <Externo href={RESOLUCION_MULTAS}>resolución 1.649 del 17 de octubre de 2025</Externo>.
          </>
        ),
      },
      { p: '¿Dónde consulto mis multas?', r: 'La multa queda cargada a tu usuario. Puedes verla en Banner como un pago pendiente o vencido.' },
    ],
  },
  {
    id: 'espacios',
    titulo: 'Espacios y equipos',
    preguntas: [
      {
        p: '¿Por cuánto tiempo se prestan los portátiles de la Biblioteca?',
        r: 'Entre 1 y 5 horas. Cuando se cumple ese tiempo puedes renovarlo por 3 horas más o devolverlo en óptimas condiciones.',
      },
      {
        p: '¿Quiénes pueden y cómo se realiza el préstamo de los equipos de cómputo de la Biblioteca?',
        r: (
          <>
            Pueden pedirlos los estudiantes de pregrado y posgrado activos, los docentes e investigadores con vinculación vigente y los
            colaboradores autorizados. Presenta tu carnet institucional vigente (físico o digital) y tu documento de identidad en el
            segundo piso. No debes tener multas ni sanciones. Más detalles en{' '}
            <Link to="/prestamo-de-recursos-moviles" className={ENLACE}>préstamo de equipos</Link>.
          </>
        ),
      },
      {
        p: '¿Cómo reservo una sala de estudio?',
        r: (
          <>
            Haz la reserva en el <Link to="/reserva-de-salas" className={ENLACE}>sistema de reservas de salas</Link>. Debes ser
            usuario activo, no tener multas ni sanciones y llegar a la hora reservada. Las salas de estudio se prestan hasta por 2
            horas, no renovables. En pregrado puedes hacer una reserva cada 3 días; en posgrado, una cada 15 días. Si no vas a usarla,
            cancela la reserva para que otra persona pueda tomarla.
          </>
        ),
      },
      { p: '¿Dónde puedo imprimir?', r: 'Puedes imprimir en el sótano del edificio de la biblioteca.' },
    ],
  },
  {
    id: 'formacion',
    titulo: 'Formación y asesoría',
    preguntas: [
      {
        p: '¿Cómo programo una capacitación?',
        r: (
          <>
            Diligencia el <Externo href={FORMULARIO_SERVICIOS}>formulario de solicitud de formación de usuarios</Externo> con tu
            usuario único. Para sesiones grupales, hazlo con al menos 8 días hábiles de antelación, para verificar la disponibilidad y
            la logística si se necesita un espacio. Si son hasta 3 personas, también puedes escribir a <CorreoSei /> o acercarte al
            tercer piso, área de Servicios Especializados de Información (SEI).
          </>
        ),
      },
      {
        p: '¿Dónde reviso si mi trabajo tiene similitud con otros documentos?',
        r: (
          <>
            Con el servicio de análisis de similitud de la biblioteca. Envía tu documento a <CorreoSei /> o, si tu profesor lo tiene
            activo en su curso de Samán o Intu, súbelo allí. Los pasos están en la{' '}
            <Link to="/check-bit" className={ENLACE}>página del servicio</Link>.
          </>
        ),
      },
    ],
  },
  {
    id: 'compras',
    titulo: 'Compras de material',
    preguntas: [
      {
        p: '¿Cómo hago para solicitar la compra de un libro?',
        r: (
          <>
            La compra de material está habilitada para profesores y colaboradores. Diligencia el{' '}
            <Externo href={FORMULARIO_SERVICIOS}>formulario de solicitud</Externo> y ten en cuenta:
            <ul className={`${LISTA} list-disc`}>
              <li>Los campos con * son obligatorios.</li>
              <li>
                No modifiques el CENCO, salvo en compras de grupos de investigación con presupuesto propio para libros o de Educación
                Continua.
              </li>
              <li>La compra requiere la autorización académica del jefe de departamento.</li>
            </ul>
            Si eres estudiante y te interesa un libro que no está en la colección, recomiéndalo en{' '}
            <Externo href={FORMULARIO_SUGERENCIA}>este formulario</Externo>.
          </>
        ),
      },
      {
        p: '¿Cómo sé cuál es el CENCO que debo ingresar en el formulario?',
        r: (
          <>
            Depende del tipo de compra, por directriz de la Dirección Administrativa y Financiera:
            <ul className={`${LISTA} list-disc`}>
              <li>
                <b>Actividades académicas de pregrado y posgrado, y apoyo a la investigación en general:</b> CENCO de la Biblioteca. Es
                el que aparece por defecto, así que no necesitas cambiarlo.
              </li>
              <li><b>Proyectos de investigación</b> (con financiación interna o externa): CENCO propio del proyecto.</li>
              <li>
                <b>Educación Continua</b> (material que se entrega a los estudiantes, por ejemplo, en diplomados): CENCO de Educación
                Continua.
              </li>
            </ul>
            El material de actividades académicas y de proyectos de investigación se registra en la Biblioteca como parte del
            inventario institucional.
          </>
        ),
      },
      {
        p: 'Compré un material en un congreso, fuera de la universidad, y lo considero importante para el programa. ¿Debo informar a la Biblioteca?',
        r: (
          <>
            Sí. Si eres profesor y compraste por fuera de la Biblioteca un material prioritario que no está en la colección, sigue estos
            pasos:
            <ol className={`${LISTA} list-decimal`}>
              <li>Informa la compra a la Biblioteca para que se programe el gasto.</li>
              <li>Haz una requisición de pago para el reembolso, con la firma del decano y del jefe de departamento.</li>
              <li>Cuando se apruebe, la universidad tramita la requisición y te reembolsa el pago.</li>
            </ol>
            El cargo se asigna según el tipo de compra, igual que en la pregunta anterior.
          </>
        ),
      },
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
  const [abiertas, setAbiertas] = useState<Set<string>>(() => new Set(['general-0']));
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
  { nombre: 'Facebook', url: URL_REDES.facebook },
  { nombre: 'Instagram', url: URL_REDES.instagram },
  { nombre: 'YouTube', url: URL_REDES.youtube },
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
