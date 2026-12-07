import { Fragment, useMemo, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';

import chevronRightIcon from '../assets/iconos/bd/chevron-right-s.svg';
import checkIcon from '../assets/iconos/bd/check.svg';
import arrowUpIcon from '../assets/iconos/bd/arrow-up-simple.svg';
import arrowDownIcon from '../assets/iconos/bd/arrow-down-simple.svg';
import infoIcon from '../assets/iconos/bd/info.svg';
import candadoIcon from '../assets/iconos/bd/candado.svg';
import globalIcon from '../assets/iconos/bd/global.svg';
import arrowRightIcon from '../assets/iconos/bd/arrow-right.svg';
import searchIcon from '../assets/iconos/bd/search-line.svg';
import visibleBodyLogo from '../assets/bases-de-datos/visible-body.png';

/*
 * Página "Bases de datos" según el Figma "Bib UX 🐇 Página web" (nodo 5239:27898).
 * El Figma solo tiene escritorio (1728); el móvil es una adaptación: los filtros se pliegan detrás
 * de un botón y la ficha apila logo, texto y convenciones.
 */

type Grupo = 'facultad' | 'area' | 'perfil' | 'recurso' | 'acceso';

const FILTROS: { key: Grupo; title: string; items: string[] }[] = [
  { key: 'facultad', title: 'Por facultad', items: ['Ciencias de la Salud', 'Negocios y Economía Isaac Gilinski', 'Barberi de Ingeniería, Diseño y Ciencias Aplicadas', 'Ciencias Humanas'] },
  { key: 'area', title: 'Por área del conocimiento', items: ['Ciencias de la salud', 'Ciencias humanas', 'Ingeniería, diseño y ciencias aplicadas', 'Negocios y economía', 'Multidisciplinares'] },
  { key: 'perfil', title: 'Por tipo de perfil', items: ['Estudiantes', 'Profesores', 'Graduados', 'Colaboradores'] },
  { key: 'recurso', title: 'Por tipo de recurso', items: ['Artículos', 'Casos de estudio', 'Libros electrónicos', 'Videos'] },
  { key: 'acceso', title: 'Por tipo de acceso', items: ['Acceso abierto', 'Suscrito por la biblioteca'] },
];

/** Nombre corto de cada facultad para los chips de "Convenciones". */
const FACULTAD_CORTA: Record<string, string> = {
  'Ciencias de la Salud': 'Ciencias de la Salud',
  'Negocios y Economía Isaac Gilinski': 'Negocios y Economía',
  'Barberi de Ingeniería, Diseño y Ciencias Aplicadas': 'Barberi de Ingeniería',
  'Ciencias Humanas': 'Ciencias Humanas',
};

type BaseDeDatos = {
  title: string;
  description: string;
  abierta: boolean;
  logo?: string;
  /** Vacío = todas las facultades. */
  facultad: string[];
  area: string[];
  perfil: string[];
  recurso: string[];
};

const BASES: BaseDeDatos[] = [
  {
    title: 'Academic Search Ultimate',
    description: 'Base de datos multidisciplinar que ofrece acceso a miles de revistas revisadas por pares, artículos e informes científicos, cubriendo desde ciencias sociales hasta tecnología.',
    abierta: false,
    facultad: [],
    area: ['Multidisciplinares'],
    perfil: ['Estudiantes', 'Profesores'],
    recurso: ['Artículos', 'Revistas'],
  },
  {
    title: 'ArXiv',
    description: 'Es un repositorio en línea de preimpresiones, donde los investigadores pueden compartir versiones de sus trabajos antes de que sean revisados por pares y publicados en revistas científicas. Fue creado en 1991 por Paul Ginsparg y se ha convertido en un recurso fundamental en el ámbito de la investigación científica.',
    abierta: true,
    facultad: ['Barberi de Ingeniería, Diseño y Ciencias Aplicadas'],
    area: ['Ingeniería, diseño y ciencias aplicadas'],
    perfil: ['Estudiantes', 'Profesores'],
    recurso: ['Artículos'],
  },
  {
    title: 'Euromonitor',
    description: 'Proporciona información de investigación de mercados y análisis de industrias. Euromonitor es utilizada por empresas, instituciones académicas y profesionales en áreas como marketing, estrategia empresarial, desarrollo de productos y análisis de mercado para tomar decisiones informadas y desarrollar estrategias comerciales efectivas.',
    abierta: false,
    facultad: ['Negocios y Economía Isaac Gilinski'],
    area: ['Negocios y economía'],
    perfil: ['Estudiantes', 'Profesores'],
    recurso: ['Casos de estudio'],
  },
  {
    title: 'PubMed',
    description: 'Base de datos de acceso gratuito que proporciona acceso a la literatura biomédica y de ciencias de la salud. Desarrollado por la Biblioteca Nacional de Medicina de los Estados Unidos. Abarca una amplia gama de disciplinas médicas, desde medicina clínica hasta ciencias básicas y salud pública.',
    abierta: true,
    facultad: ['Ciencias de la Salud'],
    area: ['Ciencias de la salud'],
    perfil: ['Estudiantes', 'Profesores'],
    recurso: ['Artículos'],
  },
  {
    title: 'Taylor & Francis',
    description: 'Base de datos conformada por 2.211 revistas en texto completo de diversas áreas como: humanidades, ciencias sociales, ciencias de la conducta, ciencias, tecnología y sectores de la medicina.',
    abierta: false,
    facultad: [],
    area: ['Multidisciplinares'],
    perfil: ['Estudiantes', 'Profesores'],
    recurso: ['Revistas'],
  },
  {
    title: 'Visible Body',
    description: 'Es una plataforma interactiva de anatomía en línea que proporciona acceso tridimensional y detallado al cuerpo humano. Esta herramienta permite explorar virtualmente la anatomía humana desde diferentes perspectivas, desglosando capas anatómicas, sistemas y regiones del cuerpo. Si tienes problemas de acceso, puedes contactar a Lorena Zuluaga al correo lzuluaga@icesi.edu.co.',
    abierta: false,
    logo: visibleBodyLogo,
    facultad: ['Ciencias de la Salud'],
    area: ['Ciencias de la salud'],
    perfil: ['Estudiantes', 'Profesores'],
    recurso: ['Modelos 3D'],
  },
  {
    title: 'Acervo Digital Institucional en Seguridad Social – ADISS',
    description: 'Repositorio institucional de la Conferencia Interamericana de Seguridad Social, creado para preservar y poner a disposición su producción editorial histórica y académica.',
    abierta: true,
    facultad: ['Ciencias Humanas'],
    area: ['Ciencias humanas'],
    perfil: ['Estudiantes', 'Graduados'],
    recurso: ['Artículos'],
  },
  {
    title: 'Altmetric Explorer',
    description: 'Mide el impacto y la difusión de publicaciones académicas en línea a partir de menciones en redes sociales, blogs, noticias y políticas públicas.',
    abierta: false,
    facultad: ['Negocios y Economía Isaac Gilinski', 'Barberi de Ingeniería, Diseño y Ciencias Aplicadas'],
    area: ['Multidisciplinares'],
    perfil: ['Profesores', 'Colaboradores'],
    recurso: ['Artículos'],
  },
  {
    title: 'APA PsycTherapy',
    description: 'Videos en streaming de la APA con demostraciones de terapias para aprender técnicas y modelos de intervención.',
    abierta: false,
    facultad: ['Ciencias de la Salud', 'Ciencias Humanas'],
    area: ['Ciencias de la salud', 'Ciencias humanas'],
    perfil: ['Estudiantes', 'Profesores'],
    recurso: ['Videos'],
  },
  {
    title: 'Bancoldex Reportes',
    description: 'Información financiera y económica sobre el sector empresarial colombiano, reportes de crédito y análisis de mercado.',
    abierta: false,
    facultad: ['Negocios y Economía Isaac Gilinski'],
    area: ['Negocios y economía'],
    perfil: ['Estudiantes', 'Graduados'],
    recurso: ['Casos de estudio'],
  },
  {
    title: 'ClinicalKey',
    description: 'Plataforma de búsqueda bilingüe con la colección más extensa de contenido médico y quirúrgico publicado por Elsevier.',
    abierta: false,
    facultad: ['Ciencias de la Salud'],
    area: ['Ciencias de la salud'],
    perfil: ['Estudiantes', 'Profesores', 'Colaboradores'],
    recurso: ['Libros electrónicos', 'Artículos'],
  },
  {
    title: 'Decision Support',
    description: 'Herramientas analíticas para la toma de decisiones en ingeniería y procesos industriales.',
    abierta: true,
    facultad: ['Barberi de Ingeniería, Diseño y Ciencias Aplicadas'],
    area: ['Ingeniería, diseño y ciencias aplicadas'],
    perfil: ['Profesores'],
    recurso: ['Casos de estudio'],
  },
];

const POR_PAGINA = 6;
const ALFABETO = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const SIN_FILTROS: Record<Grupo, string[]> = { facultad: [], area: [], perfil: [], recurso: [], acceso: [] };

function valoresDe(db: BaseDeDatos, grupo: Grupo): string[] {
  if (grupo === 'acceso') return [db.abierta ? 'Acceso abierto' : 'Suscrito por la biblioteca'];
  if (grupo === 'facultad' && db.facultad.length === 0) return FILTROS[0].items;
  return db[grupo];
}

/** Iniciales para el espacio del logo cuando aún no hay imagen ("Taylor & Francis" → "TF"). */
function monograma(title: string) {
  const words = title.replace(/[–-].*$/, '').split(/\s+/).filter((w) => /^[A-ZÁÉÍÓÚ]/.test(w));
  return (words.slice(0, 2).map((w) => w[0]).join('') || title.slice(0, 2)).toUpperCase();
}

function Casilla({ checked, label, onChange }: { checked: boolean; label: string; onChange: () => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-xs leading-[1.3] text-brand-gray">
      <input type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        aria-hidden="true"
        className={`flex size-3 shrink-0 items-center justify-center rounded-[1px] border peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-fuego-ink ${checked ? 'border-brand-blue bg-brand-blue' : 'border-brand-gray-200 bg-white'}`}
      >
        {checked && <img src={checkIcon} alt="" width={10} height={10} />}
      </span>
      {label}
    </label>
  );
}

function GrupoFiltro({ title, children }: { title: string; children: ReactNode }) {
  const [abierto, setAbierto] = useState(true);
  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={() => setAbierto((v) => !v)}
        aria-expanded={abierto}
        className="flex w-full items-center justify-between text-left text-sm font-bold leading-[1.3] text-brand-gray"
      >
        {title}
        <img src={abierto ? arrowUpIcon : arrowDownIcon} alt="" width={14} height={14} />
      </button>
      {abierto && <div className="flex flex-col gap-2.5">{children}</div>}
    </div>
  );
}

function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="border border-brand-border/80 bg-white px-2 py-0.5 text-xs leading-[1.35] text-brand-gray">
      {children}
    </span>
  );
}

function FichaBase({ db }: { db: BaseDeDatos }) {
  const convenciones: { label: string; items: string[] }[] = [
    { label: 'Facultad', items: db.facultad.length === 0 ? ['Todas las facultades'] : db.facultad.map((f) => FACULTAD_CORTA[f] ?? f) },
    { label: 'Área del conocimiento', items: db.area },
    { label: 'Tipo de perfil', items: db.perfil },
    { label: 'Tipo de recurso', items: db.recurso },
  ];
  return (
    <article className="relative border border-brand-border bg-white shadow-[0px_2px_15.1px_rgba(0,0,0,0.08)] transition-colors hover:border-brand-gray">
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-[3px] ${db.abierta ? 'bg-tierra' : 'bg-brand-blue'}`}
      />
      <div className="flex flex-col gap-5 p-5 md:flex-row md:items-start md:gap-6 md:p-6">
        <div className="flex items-center gap-4 md:contents">
          <div
            className={`relative flex size-16 shrink-0 items-center justify-center overflow-hidden border md:size-32 xl:size-36 ${
              db.logo
                ? 'border-brand-border bg-white'
                : db.abierta
                  ? 'border-tierra/30 bg-tierra/10 text-tierra-ink'
                  : 'border-brand-blue/20 bg-brand-blue/5 text-brand-blue'
            }`}
          >
            {db.logo ? (
              <img src={db.logo} alt={`Logo de ${db.title}`} className="size-full object-cover" />
            ) : (
              <span aria-hidden="true" className="text-xl font-bold tracking-tight md:text-3xl xl:text-4xl">
                {monograma(db.title)}
              </span>
            )}
          </div>
          <h3 className="text-xl font-bold leading-snug text-black md:hidden">{db.title}</h3>
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">
          <div className="flex flex-col gap-2.5">
            <div className="hidden flex-col items-start gap-2 md:flex">
              <h3 className="text-xl font-bold leading-snug text-black md:text-2xl">{db.title}</h3>
              <span aria-hidden="true" className="h-0.5 w-14 bg-black" />
            </div>
            <p className="text-sm leading-relaxed text-brand-gray-400">{db.description}</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-brand-border pt-3.5">
            <span
              className={`flex items-center gap-2 text-xs font-semibold leading-[1.3] md:text-sm ${
                db.abierta ? 'text-tierra-ink' : 'text-brand-gray'
              }`}
            >
              <img src={db.abierta ? globalIcon : candadoIcon} alt="" width={15} height={15} />
              {db.abierta ? 'Acceso abierto' : 'Con usuario institucional'}
            </span>
            <Link
              to="/login"
              className="flex h-10 shrink-0 items-center justify-center bg-black px-5 text-sm font-bold leading-[1.3] text-white transition-colors hover:bg-brand-blue"
            >
              Acceder
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-brand-border bg-brand-light/70 px-5 py-3.5 md:px-6">
        <p className="mb-2.5 text-xs font-bold leading-[1.3] text-[#525252]">Convenciones</p>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-4">
          {convenciones.map((c) => (
            <div key={c.label} className="flex flex-col gap-1.5">
              <dt className="text-[11px] font-semibold leading-[1.3] text-[#525252]">{c.label}</dt>
              <dd className="flex flex-wrap gap-1.5">
                {c.items.map((item) => (
                  <Fragment key={item}>
                    <Chip>{item}</Chip>
                  </Fragment>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}

export function BasesDeDatos() {
  const [busqueda, setBusqueda] = useState('');
  const [letra, setLetra] = useState<string | null>(null);
  const [filtros, setFiltros] = useState<Record<Grupo, string[]>>(SIN_FILTROS);
  const [orden, setOrden] = useState<'relevancia' | 'az' | 'za'>('relevancia');
  const [pagina, setPagina] = useState(1);
  const [filtrosAbiertos, setFiltrosAbiertos] = useState(false);

  const alternar = (grupo: Grupo, item: string) => {
    setFiltros((prev) => ({
      ...prev,
      [grupo]: prev[grupo].includes(item) ? prev[grupo].filter((i) => i !== item) : [...prev[grupo], item],
    }));
    setPagina(1);
  };

  const limpiar = () => {
    setBusqueda('');
    setLetra(null);
    setFiltros(SIN_FILTROS);
    setPagina(1);
  };

  const resultados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    const lista = BASES.filter((db) => {
      if (q && !`${db.title} ${db.description}`.toLowerCase().includes(q)) return false;
      if (letra && !db.title.toUpperCase().startsWith(letra)) return false;
      return (Object.keys(filtros) as Grupo[]).every(
        (g) => filtros[g].length === 0 || filtros[g].some((item) => valoresDe(db, g).includes(item)),
      );
    });
    if (orden === 'az') return [...lista].sort((a, b) => a.title.localeCompare(b.title, 'es'));
    if (orden === 'za') return [...lista].sort((a, b) => b.title.localeCompare(a.title, 'es'));
    return lista;
  }, [busqueda, letra, filtros, orden]);

  const totalPaginas = Math.max(1, Math.ceil(resultados.length / POR_PAGINA));
  const paginaActual = Math.min(pagina, totalPaginas);
  const desde = (paginaActual - 1) * POR_PAGINA;
  const visibles = resultados.slice(desde, desde + POR_PAGINA);
  const cantidadFiltros = Object.values(filtros).flat().length + (letra ? 1 : 0) + (busqueda ? 1 : 0);

  const irA = (p: number) => {
    setPagina(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const tecla = (activa: boolean) =>
    `flex h-10 items-center justify-center rounded-[2px] border border-[#d4d4db] text-sm transition-colors ${
      activa ? 'bg-brand-blue font-semibold text-white' : 'bg-white text-brand-gray hover:border-brand-blue'
    }`;

  return (
    <div>
      {/* Encabezado (Main Container del Figma) */}
      <section className="bg-brand-light px-5 py-10 md:px-10 md:py-16 xl:px-16 2xl:px-[120px]">
        <nav aria-label="Ruta de navegación" className="-ml-4 mb-6 flex flex-wrap items-center md:mb-8">
          <Link to="/inicio" className="flex h-10 items-center px-4 text-sm font-bold leading-[1.3] text-brand-muted hover:text-brand-gray">
            Inicio
          </Link>
          <img src={chevronRightIcon} alt="" width={12} height={12} />
          <Link to="/recursos-de-informacion" className="flex h-10 items-center px-4 text-sm font-bold leading-[1.3] text-brand-muted hover:text-brand-gray">
            Recursos de información
          </Link>
          <img src={chevronRightIcon} alt="" width={12} height={12} />
          <span aria-current="page" className="flex h-10 items-center px-4 text-sm font-bold leading-[1.3] text-black">
            Bases de datos
          </span>
        </nav>
        <div className="flex flex-col gap-4 text-black">
          <h1 className="text-4xl font-bold leading-[1.3] md:text-[52px]">Bases de datos</h1>
          <p className="text-lg font-extralight leading-[1.3] md:text-2xl">
            Explora nuestra colección de recursos digitales especializados, artículos científicos y libros electrónicos.
          </p>
        </div>
      </section>

      <section className="flex flex-col gap-8 px-5 py-10 md:px-10 lg:flex-row lg:items-start lg:gap-10 lg:py-20 xl:px-16 2xl:px-[120px]">
        {/* Búsqueda de recursos */}
        <aside className="w-full shrink-0 lg:sticky lg:top-28 lg:w-[300px] xl:w-[342px]">
          <button
            type="button"
            onClick={() => setFiltrosAbiertos((v) => !v)}
            aria-expanded={filtrosAbiertos}
            aria-controls="busqueda-recursos"
            className="flex h-12 w-full items-center justify-between border border-brand-border bg-white px-4 text-sm font-bold text-brand-gray lg:hidden"
          >
            <span className="flex items-center gap-2">
              <Search className="size-4" aria-hidden="true" />
              Búsqueda de recursos{cantidadFiltros > 0 && ` (${cantidadFiltros})`}
            </span>
            <img src={filtrosAbiertos ? arrowUpIcon : arrowDownIcon} alt="" width={14} height={14} />
          </button>

          <div
            id="busqueda-recursos"
            className={`${filtrosAbiertos ? 'flex' : 'hidden'} mt-2 flex-col gap-6 border border-brand-border bg-white p-5 shadow-[0px_2px_15.1px_rgba(0,0,0,0.12)] md:p-8 lg:mt-0 lg:flex`}
          >
            <div className="flex items-center justify-between">
              <h2 className="whitespace-nowrap text-lg font-bold leading-[1.3] text-brand-gray">Búsqueda de recursos</h2>
              <button type="button" onClick={limpiar} className="-mr-2 flex h-10 items-center px-2 text-sm font-bold leading-[1.3] text-brand-muted hover:text-brand-gray">
                Limpiar
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="bd-buscador" className="text-xs text-brand-gray">Buscador</label>
              <div className="flex h-8 items-center gap-2 border-[0.5px] border-brand-gray-200 bg-white p-2 focus-within:border-brand-blue">
                <img src={searchIcon} alt="" width={16} height={16} />
                <input
                  id="bd-buscador"
                  type="search"
                  value={busqueda}
                  onChange={(e) => {
                    setBusqueda(e.target.value);
                    setPagina(1);
                  }}
                  placeholder="Palabra clave"
                  className="min-w-0 flex-1 bg-transparent text-xs leading-[1.3] text-brand-gray outline-none placeholder:text-[#666]"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-xs text-brand-gray">Por orden alfabético</p>
              <div className="grid grid-cols-[repeat(auto-fill,44px)] gap-x-3.5 gap-y-1.5">
                {ALFABETO.map((l) => (
                  <button
                    key={l}
                    type="button"
                    aria-pressed={letra === l}
                    onClick={() => {
                      setLetra(l);
                      setPagina(1);
                    }}
                    className={tecla(letra === l)}
                  >
                    {l}
                  </button>
                ))}
                <button
                  type="button"
                  aria-pressed={letra === null}
                  onClick={() => {
                    setLetra(null);
                    setPagina(1);
                  }}
                  className={`${tecla(letra === null)} col-span-2 w-20`}
                >
                  Todas
                </button>
              </div>
            </div>

            <hr className="border-brand-border" />

            <div className="flex flex-col gap-6">
              {FILTROS.map((grupo) => (
                <Fragment key={grupo.key}>
                  <GrupoFiltro title={grupo.title}>
                    {grupo.items.map((item) => (
                      <Fragment key={item}>
                        <Casilla label={item} checked={filtros[grupo.key].includes(item)} onChange={() => alternar(grupo.key, item)} />
                      </Fragment>
                    ))}
                  </GrupoFiltro>
                </Fragment>
              ))}
            </div>

            <hr className="border-brand-border" />

            <div className="flex items-start gap-2 bg-[#e4e4e7] p-4">
              <img src={infoIcon} alt="" width={16} height={16} className="shrink-0" />
              <p className="text-xs text-brand-gray">
                Si tienes problemas para acceder a un recurso, recuerda que debes estar autenticado con tu usuario institucional.
              </p>
            </div>
          </div>
        </aside>

        {/* Resultados */}
        <div className="flex min-w-0 flex-1 flex-col gap-8">
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
              <p className="text-sm font-bold leading-[1.3] text-[#666] md:text-base" aria-live="polite">
                {resultados.length === 0
                  ? 'No hay recursos con estos filtros'
                  : `Mostrando ${desde + 1}–${desde + visibles.length} de ${resultados.length} recursos`}
              </p>
              <label className="flex items-center gap-4 text-sm font-bold leading-[1.3] text-[#666] md:gap-[31px] md:text-base">
                Ordenar por:
                <span className="relative flex w-[121px] items-center">
                  <select
                    value={orden}
                    onChange={(e) => setOrden(e.target.value as typeof orden)}
                    className="w-full cursor-pointer appearance-none bg-transparent pr-5 text-sm font-bold text-brand-gray outline-none"
                  >
                    <option value="relevancia">Relevancia</option>
                    <option value="az">Nombre A–Z</option>
                    <option value="za">Nombre Z–A</option>
                  </select>
                  <img src={arrowDownIcon} alt="" width={14} height={14} className="pointer-events-none absolute right-0" />
                </span>
              </label>
            </div>
            <hr className="border-brand-border" />
          </div>

          {visibles.length > 0 ? (
            <div className="flex flex-col gap-5 lg:gap-6">
              {visibles.map((db) => (
                <Fragment key={db.title}>
                  <FichaBase db={db} />
                </Fragment>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4 border border-dashed border-brand-border bg-brand-light px-6 py-16 text-center">
              <p className="text-lg font-bold text-brand-gray">No se encontraron resultados</p>
              <p className="text-sm text-[#666]">Prueba con otra palabra clave o quita algunos filtros.</p>
              <button type="button" onClick={limpiar} className="flex h-10 items-center bg-black px-4 font-bold text-white hover:opacity-80">
                Limpiar filtros
              </button>
            </div>
          )}

          {totalPaginas > 1 && (
            <nav aria-label="Paginación" className="flex flex-wrap items-center gap-2.5 self-end">
              {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => irA(p)}
                  aria-current={p === paginaActual ? 'page' : undefined}
                  className={`flex h-10 w-[42px] items-center justify-center border text-sm font-bold leading-[1.3] transition-colors ${
                    p === paginaActual ? 'border-black bg-black text-white' : 'border-brand-gray-200 bg-white text-[#525252] hover:border-brand-gray'
                  }`}
                >
                  {p}
                </button>
              ))}
              <button
                type="button"
                onClick={() => irA(paginaActual + 1)}
                disabled={paginaActual === totalPaginas}
                aria-label="Página siguiente"
                className="flex h-10 items-center justify-center bg-brand-blue px-4 transition-opacity hover:opacity-90 disabled:opacity-40"
              >
                <img src={arrowRightIcon} alt="" width={20} height={20} />
              </button>
            </nav>
          )}
        </div>
      </section>
    </div>
  );
}
