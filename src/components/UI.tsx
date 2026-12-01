import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ELEMENTOS, elementoDeRuta, type Elemento } from '../constants/territorio';
import { ChevronRight, ArrowRight, Clock, ExternalLink, TrendingUp, CalendarDays } from 'lucide-react';
import { type Pillar, nextEventFor, whenLabel } from '../constants/agenda';
import { motion } from 'motion/react';

interface WireframeCardProps {
  title: string;
  description: string;
  path: string;
  icon?: React.ReactNode;
  variant?: 'default' | 'outline' | 'compact';
  index?: number;
  externalUrl?: string;
}

export const WireframeCard: React.FC<WireframeCardProps> = ({
  title,
  description,
  path,
  icon,
  variant = 'default',
  index = 0,
  externalUrl
}) => {
  // Una sola acción: toda la tarjeta lleva al detalle. Si hay servicio externo, un enlace secundario.
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
      className={`wireframe-card flex flex-col h-full group relative overflow-hidden hover:-translate-y-1 transition-transform ${variant === 'compact' ? 'p-4' : 'p-6 md:p-8'}`}
    >
      <div className="absolute top-0 left-0 w-1 h-0 bg-[var(--el,var(--color-brand-blue))] group-hover:h-full transition-all duration-300" />

      <div className="w-12 h-12 mb-4 bg-brand-light flex items-center justify-center text-brand-blue rounded-lg group-hover:bg-[var(--el-ink,var(--color-brand-blue))] group-hover:text-white transition-colors duration-300">
        {icon || <ChevronRight className="w-6 h-6" />}
      </div>

      <h3 className="text-xl font-bold mb-3 text-brand-gray group-hover:text-[var(--el-ink,var(--color-brand-blue))] transition-colors">
        <Link to={path} className="after:absolute after:inset-0 after:z-10 focus:outline-none">{title}</Link>
      </h3>
      <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">{description}</p>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
        <span className="text-brand-blue group-hover:text-[var(--el-ink,var(--color-brand-blue))] font-bold text-sm inline-flex items-center gap-2 group-hover:gap-3 transition-all">
          Ver más <ArrowRight className="w-4 h-4" />
        </span>
        {externalUrl && (
          <a
            href={externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-20 inline-flex items-center gap-1 text-sm text-brand-gray hover:text-brand-blue underline underline-offset-4 decoration-brand-border hover:decoration-brand-blue transition-colors"
          >
            Abrir servicio <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </motion.div>
  );
};

export function Breadcrumbs({ items }: { items: { label: string; path?: string }[] }) {
  return (
    <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs md:text-sm text-brand-muted mb-6">
      <Link to="/inicio" className="hover:text-brand-blue transition-colors">Inicio</Link>
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          {item.path ? (
            <Link to={item.path} className="hover:text-brand-blue transition-colors">{item.label}</Link>
          ) : (
            <span className="text-brand-gray" aria-current="page">{item.label}</span>
          )}
        </div>
      ))}
    </nav>
  );
}

/**
 * Cabecera de las páginas internas. Hereda, de forma discreta, el elemento del piso con el que se
 * relaciona la sección (ver src/constants/territorio.ts): una etiqueta con su símbolo, una línea fina
 * de color y el animal del elemento como marca de agua.
 */
export function PageHeader({ title, description, breadcrumbs, element }: { title: string; description: string; breadcrumbs: { label: string; path?: string }[]; element?: Elemento }) {
  const { pathname } = useLocation();
  const el = ELEMENTOS[element ?? elementoDeRuta(pathname)];
  return (
    <section className="bg-brand-light border-b border-brand-border py-12 md:py-20 relative overflow-hidden">
      <span className={`absolute bottom-0 inset-x-0 h-[3px] ${el.edge}`} aria-hidden="true" />
      <img
        src={el.animal}
        alt=""
        aria-hidden="true"
        className="hidden md:block absolute right-8 lg:right-24 bottom-0 h-[80%] max-h-[260px] w-auto opacity-15 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Breadcrumbs items={breadcrumbs} />
          <p className="flex items-center gap-2 text-sm text-brand-gray mb-3">
            <img src={el.symbol} alt="" className="w-5 h-5" />
            <span className="font-bold">{el.pillar}</span>
            <span className="font-extralight">· {el.label}</span>
          </p>
          <h1 className="text-4xl md:text-[56px] font-bold text-brand-gray mb-5 leading-[1.15] max-w-4xl">
            {title}
          </h1>
          <p className="text-lg md:text-2xl font-extralight text-brand-gray max-w-2xl leading-[1.3]">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Cierre de las páginas internas: acceso directo a los tres grandes ejes de la biblioteca
 * (Investigación, Creatividad y Cultura) con su piso, descripción clara y enlace principal.
 */
export function TerritorioRecorrido() {
  const { pathname } = useLocation();
  const actual = elementoDeRuta(pathname);
  const recorridos: {
    key: Elemento;
    title: string;
    subtitle: string;
    description: string;
    path: string;
  }[] = [
    {
      key: 'aire',
      title: 'Investigación y conocimiento',
      subtitle: `Piso ${ELEMENTOS.aire.piso} · Recursos e información`,
      description: 'Catálogo, bases de datos, repositorios y asesorías académicas.',
      path: '/recursos-de-informacion',
    },
    {
      key: 'agua',
      title: 'Creatividad y espacios',
      subtitle: `Piso ${ELEMENTOS.agua.piso} · Salas y tecnología`,
      description: 'Reserva de salas grupales, préstamo de libros y portátiles.',
      path: '/servicios-y-prestamos',
    },
    {
      key: 'tierra',
      title: 'Cultura y comunidad',
      subtitle: `Piso ${ELEMENTOS.tierra.piso} · Clubes y agenda`,
      description: 'Clubes permanentes, exposiciones, cineforos y tocadiscos.',
      path: '/cultura-y-creatividad',
    },
  ];

  return (
    <section aria-labelledby="recorrido-titulo" className="bg-brand-light border-t border-brand-border py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-2 mb-8">
          <div>
            <p className="text-xs font-bold text-brand-muted mb-1">Explora otras áreas</p>
            <h2 id="recorrido-titulo" className="text-2xl md:text-[28px] font-bold text-brand-gray">
              Sigue recorriendo la biblioteca
            </h2>
          </div>
          <p className="text-xs md:text-sm text-brand-gray/75 max-w-md">
            Tres pisos, tres formas de usar la biblioteca.
          </p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recorridos.map((item) => {
            const el = ELEMENTOS[item.key];
            const aqui = item.key === actual;
            return (
              <li key={item.key}>
                <Link
                  to={item.path}
                  aria-current={aqui ? 'page' : undefined}
                  className={`group relative flex flex-col justify-between gap-4 h-full bg-white border hover:shadow-card transition-all p-6 overflow-hidden ${
                    aqui ? 'border-brand-gray' : 'border-brand-border hover:border-brand-gray'
                  }`}
                >
                  <span className={`absolute top-0 inset-x-0 h-1 ${el.edge}`} aria-hidden="true" />
                  <img
                    src={el.animal}
                    alt=""
                    aria-hidden="true"
                    className={`absolute right-3 bottom-2 h-20 w-auto object-contain pointer-events-none transition-opacity ${
                      aqui ? 'opacity-25' : 'opacity-10 group-hover:opacity-25'
                    }`}
                  />

                  <div className="relative z-10 space-y-2 pr-12">
                    <div className="flex items-center gap-2 text-xs text-brand-muted">
                      <img src={el.symbol} alt="" className="w-4 h-4 shrink-0" />
                      <span>{item.subtitle}</span>
                    </div>
                    <h3 className="text-lg font-bold leading-snug text-brand-gray group-hover:text-brand-blue transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-brand-gray/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="relative z-10 flex items-center justify-between pt-3 border-t border-brand-border text-xs font-bold">
                    <span className={aqui ? 'text-brand-gray' : 'text-brand-blue'}>
                      {aqui ? 'Sección actual' : 'Explorar sección'}
                    </span>
                    <ArrowRight className="w-4 h-4 text-brand-gray group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export function SectionReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

interface SLALine {
  compromiso: string;
  tiempo: string;
  canal: string;
}

interface ServiceSLAProps {
  title?: string;
  items: SLALine[];
}

/**
 * "Compromisos del servicio": antes una barra plegable "SLA: …" con tabla y pestañas.
 * Ahora un bloque corto y visible, en lenguaje de visitante. `title` (p. ej. "SLA: Préstamo…")
 * se usa solo como subtítulo, sin el prefijo SLA/ANS.
 */
export const ServiceSLA: React.FC<ServiceSLAProps> = ({ title, items }) => {
  const subtitle = title?.replace(/^(SLA|ANS)\s*:\s*/i, '').replace(/Acuerdo de Niveles de Servicio \(ANS\)/i, '').trim();
  return (
    <section aria-label="Compromisos del servicio" className="mt-12 border-t-2 border-[var(--el,var(--color-brand-blue))] bg-white pt-6">
      <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 mb-5">
        <h2 className="text-lg md:text-xl font-bold text-brand-gray">Compromisos del servicio</h2>
        {subtitle && <p className="text-sm text-brand-muted">{subtitle}</p>}
      </div>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
        {items.map((item, idx) => (
          <li key={idx} className="flex gap-3">
            <Clock className="w-5 h-5 shrink-0 mt-0.5 text-[var(--el-ink,var(--color-brand-blue))]" aria-hidden="true" />
            <span className="flex flex-col gap-0.5">
              <span className="text-base font-bold text-brand-gray">{item.tiempo}</span>
              <span className="text-sm leading-snug text-brand-gray/80">{item.compromiso}</span>
              {item.canal && <span className="text-xs text-brand-muted">{item.canal}</span>}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Franja de enganche para los hubs: lo más usado + lo que pasa esta   */
/* semana en ese pilar. Dos tarjetas, nada más.                        */
/* ------------------------------------------------------------------ */
export function HubHighlights({ popular, pillar }: { popular: { title: string; note: string; path: string }; pillar: Pillar }) {
  const event = nextEventFor(pillar);
  return (
    <section aria-label="Destacados" className="max-w-7xl mx-auto px-4 md:px-8 pt-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link to={popular.path} className="group flex items-start gap-4 p-5 border border-brand-border bg-white hover:border-brand-blue transition-colors">
          <span className="w-10 h-10 shrink-0 flex items-center justify-center bg-brand-blue text-white"><TrendingUp className="w-5 h-5" /></span>
          <span className="min-w-0">
            <span className="block text-xs font-bold text-brand-blue mb-1">Lo más usado</span>
            <span className="block font-bold text-brand-gray group-hover:text-brand-blue transition-colors">{popular.title}</span>
            <span className="block text-sm text-gray-600 mt-0.5">{popular.note}</span>
          </span>
        </Link>
        {event && (
          <Link to={`/agenda/evento/${event.id}`} className="group flex items-start gap-4 p-5 border border-brand-border bg-white hover:border-brand-blue transition-colors">
            <span className="w-10 h-10 shrink-0 flex items-center justify-center text-white" style={{ background: 'var(--el-ink, #3F3F46)' }}><CalendarDays className="w-5 h-5" /></span>
            <span className="min-w-0">
              <span className="block text-xs font-bold mb-1" style={{ color: 'var(--el-ink, #3F3F46)' }}>Esta semana aquí</span>
              <span className="block font-bold text-brand-gray group-hover:text-brand-blue transition-colors">{event.title}</span>
              <span className="block text-sm text-gray-600 mt-0.5">{whenLabel(event)} · {event.place}</span>
            </span>
          </Link>
        )}
      </div>
    </section>
  );
}
