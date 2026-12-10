import type { ReactNode } from 'react';
import { PageHeader } from '../components/UI';
import { CondicionesDeUso, type SeccionCondiciones } from '../components/CondicionesDeUso';

import ilustracionDatos from '../assets/ilustraciones/datos-investigadora.png';
import iconoBirrete from '../assets/iconos/repositorio/birrete.svg';
import iconoEdificio from '../assets/iconos/repositorio/edificio.svg';
import iconoMatraz from '../assets/iconos/repositorio/matraz.svg';
import iconoEstanteria from '../assets/iconos/repositorio/estanteria.svg';
import iconoDocumentos from '../assets/iconos/repositorio/documentos.svg';

/*
 * "Repositorio de datos de investigación" (Figma 5239:28258) y "Repositorio académico" (Figma 5277:21880),
 * archivo "Bib UX 🐇 Página web". El Figma solo tiene escritorio (1728, columna de contenido de 1042 px);
 * en móvil las tarjetas y los botones se apilan.
 */

const BOTON_PRIMARIO =
  'inline-flex h-11 items-center justify-center bg-black px-4 text-sm md:text-base font-bold leading-[1.3] text-white transition-colors hover:bg-neutral-800';
const BOTON_SECUNDARIO =
  'inline-flex h-11 items-center justify-center border border-black bg-white px-4 text-sm md:text-base font-bold leading-[1.3] text-black transition-colors hover:bg-black hover:text-white';

/** Columna de 1042 px del Figma, con márgenes laterales en pantallas pequeñas. */
function Columna({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1042px] px-4 md:px-8 lg:px-0 ${className}`}>{children}</div>;
}

function Encabezado({ titulo, texto }: { titulo: string; texto: string }) {
  return (
    <div className="flex flex-col gap-3.5 text-brand-gray">
      <h2 className="text-2xl md:text-[32px] font-bold leading-[1.3]">{titulo}</h2>
      <p className="text-base leading-[1.3]">{texto}</p>
    </div>
  );
}

/* ---------------------------------------------------------------------------------------------- */
/* Repositorio de datos de investigación                                                          */
/* ---------------------------------------------------------------------------------------------- */

const DATOS_BENEFICIOS = [
  { titulo: 'Visibilidad', texto: 'Obtén un DOI institucional para que citen tus datos y se reconozca tu autoría.' },
  { titulo: 'Acceso', texto: 'Publica en acceso abierto o restringido, según tu proyecto y las políticas de publicación.' },
  { titulo: 'Cumplimiento', texto: 'Cumple requisitos de editores y financiadores, y las directrices de metadatos de MinCiencias.' },
];

const DATOS_PASOS: [string, string][] = [
  ['Registra tus datos:', 'escríbenos y registramos tus datos en el repositorio.'],
  ['Describe tus datos:', 'te ayudamos a diligenciar el diccionario y la matriz de metadatos.'],
  ['Publica y cita:', 'recibes un DOI para citar tus datos en tu artículo o libro y enlazar los dos.'],
];

const DATOS_CONDICIONES: SeccionCondiciones[] = [
  {
    titulo: 'Licencias y citación',
    puntos: [
      'Cada conjunto de datos se publica con la licencia que elijas al registrarlo (recomendamos Creative Commons CC BY 4.0).',
      'Quien reutilice los datos debe citarlos con su DOI y reconocer la autoría.',
    ],
  },
  {
    titulo: 'Datos sensibles',
    puntos: [
      'No se publican datos personales o sensibles sin consentimiento informado y sin anonimizar.',
      'Si tus datos no pueden ser abiertos, puedes publicarlos con acceso restringido o con un periodo de embargo.',
    ],
  },
  {
    titulo: 'Responsabilidades',
    puntos: [
      'El investigador responde por la calidad de los datos y de su descripción.',
      'La Biblioteca revisa los metadatos antes de publicar y preserva los datos a largo plazo.',
    ],
  },
];

export function RepositorioDatos() {
  return (
    <div>
      <PageHeader
        title="Repositorio de datos de investigación"
        description="Publica, preserva y comparte los datos de tu investigación."
        breadcrumbs={[{ label: 'Recursos de información', path: '/recursos-de-informacion' }, { label: 'Repositorio de datos de investigación' }]}
      />

      {/* ¿Qué puedes hacer aquí? */}
      <section className="py-12 md:py-20">
        <Columna className="flex flex-col gap-8 md:gap-16">
          <Encabezado
            titulo="¿Qué puedes hacer aquí?"
            texto="Aquí registras, describes y publicas tus conjuntos de datos (datasets) para citarlos junto a tus artículos y libros."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[18px]">
            {DATOS_BENEFICIOS.map((b) => (
              <div key={b.titulo} className="flex flex-col gap-4 border border-brand-border bg-white p-6 md:p-8">
                <h3 className="text-lg font-bold leading-[1.3] text-brand-gray">{b.titulo}</h3>
                <p className="text-base leading-[1.3] text-brand-gray-400">{b.texto}</p>
              </div>
            ))}
          </div>
        </Columna>
      </section>

      {/* Cómo te acompañamos */}
      <section className="pb-12 md:pb-16">
        <Columna>
          <div className="flex flex-col gap-6 bg-black p-6 md:p-8">
            <h2 className="text-2xl md:text-[32px] font-bold leading-[1.3] text-white">Cómo te acompañamos</h2>
            <ol className="flex flex-col gap-4">
              {DATOS_PASOS.map(([paso, detalle], i) => (
                <li key={paso} className="flex items-stretch gap-4">
                  <span className="flex min-h-[42px] w-[42px] shrink-0 items-center justify-center bg-brand-yellow text-lg font-bold text-black">
                    {i + 1}
                  </span>
                  <p className="self-center text-base leading-[1.3] text-white">
                    <b>{paso}</b> {detalle}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Columna>
      </section>

      {/* ¿Listo para publicar tus datos? */}
      <section className="pb-12 md:pb-20">
        <Columna>
          <div className="flex flex-col items-center gap-6 bg-brand-light px-6 pt-8 md:flex-row md:gap-10 md:px-8 md:py-0 lg:h-[283px]">
            <img
              src={ilustracionDatos}
              alt=""
              width={264}
              height={267}
              className="order-2 w-[200px] md:order-none md:ml-[27px] md:w-[220px] lg:w-[264px] shrink-0 self-end"
            />
            <div className="flex flex-col gap-8 md:py-8">
              <div className="flex flex-col gap-3.5 text-brand-gray">
                <h2 className="text-2xl md:text-[32px] font-bold leading-[1.3]">¿Listo para publicar tus datos?</h2>
                <p className="text-base leading-[1.3]">Explora el repositorio o escríbenos y te acompañamos en el proceso.</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3.5">
                <a href="https://opendata.icesi.edu.co/" target="_blank" rel="noreferrer" className={BOTON_PRIMARIO}>
                  Ir al repositorio
                </a>
                <a href="mailto:jforero@icesi.edu.co" className={BOTON_SECUNDARIO}>
                  Pedir asesoría para publicar
                </a>
              </div>
            </div>
          </div>
        </Columna>
      </section>

      <section className="pb-16 md:pb-20">
        <div className="mx-auto max-w-[1488px] px-4 md:px-8 lg:px-[120px]">
          <div className="md:px-16">
            <CondicionesDeUso secciones={DATOS_CONDICIONES} />
          </div>
        </div>
      </section>
    </div>
  );
}

/* ---------------------------------------------------------------------------------------------- */
/* Repositorio académico                                                                          */
/* ---------------------------------------------------------------------------------------------- */

type Coleccion = {
  titulo: string;
  texto: string;
  icono: string;
  /** Fondo de la tarjeta, fondo del chip del ícono y color del texto. */
  fondo: string;
  chip: string;
  tinta: string;
  ancha?: boolean;
};

const COLECCIONES: Coleccion[] = [
  { titulo: 'Academia', texto: 'Trabajos de grado y proyectos de los programas académicos.', icono: iconoBirrete, fondo: 'bg-brand-blue', chip: 'bg-white/20', tinta: 'text-white', ancha: true },
  { titulo: 'Centros', texto: 'Proyectos con empresas, gobierno y comunidad: ideas que salen del campus.', icono: iconoEdificio, fondo: 'bg-white border border-brand-border', chip: 'bg-brand-blue', tinta: 'text-black' },
  { titulo: 'Investigación', texto: 'Artículos, libros y datos de los grupos de investigación.', icono: iconoMatraz, fondo: 'bg-brand-yellow', chip: 'bg-black', tinta: 'text-black' },
  { titulo: 'Sello editorial', texto: 'Lo que Icesi ha publicado, listo para leer.', icono: iconoEstanteria, fondo: 'bg-black', chip: 'bg-brand-yellow', tinta: 'text-white' },
  { titulo: 'Documentos', texto: 'Informes, boletines y memorias de la universidad.', icono: iconoDocumentos, fondo: 'bg-brand-purple', chip: 'bg-white', tinta: 'text-white' },
];

const ACADEMICO_CONDICIONES: SeccionCondiciones[] = [
  {
    titulo: 'Consulta y descarga',
    puntos: [
      'La consulta y la descarga son libres y gratuitas, sin necesidad de registrarte.',
      'Algunos documentos pueden tener acceso restringido o un periodo de embargo por decisión de sus autores.',
    ],
  },
  {
    titulo: 'Citación',
    puntos: [
      'Cita cada documento con la referencia y el enlace permanente que aparecen en su ficha.',
      'Si usas fragmentos, tablas o figuras, reconoce siempre la autoría.',
    ],
  },
  {
    titulo: 'Derechos de autor',
    puntos: [
      'Los documentos se publican con licencias Creative Commons: revisa en cada ficha qué usos permite.',
      'Los autores conservan sus derechos; el uso comercial o la modificación requieren su autorización, salvo que la licencia lo permita.',
    ],
  },
];

export function RepositorioAcademico() {
  return (
    <div>
      <PageHeader
        title="Repositorio académico"
        description="Consulta y descarga la producción de la Universidad Icesi: trabajos, investigación y publicaciones."
        breadcrumbs={[{ label: 'Recursos de información', path: '/recursos-de-informacion' }, { label: 'Repositorio académico' }]}
      />

      {/* Explora lo que ha creado Icesi */}
      <section className="py-12 md:py-20">
        <Columna className="flex flex-col gap-8">
          <Encabezado titulo="Explora lo que ha creado Icesi" texto="Cada colección guarda un tipo de producción distinta." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[18px]">
            {COLECCIONES.map((c) => (
              <div
                key={c.titulo}
                className={`flex min-h-[180px] lg:h-[220px] flex-col justify-between gap-8 p-6 md:p-7 ${c.fondo} ${c.ancha ? 'sm:col-span-2' : ''}`}
              >
                <span className={`flex size-[52px] items-center justify-center ${c.chip}`}>
                  <img src={c.icono} alt="" width={26} height={26} />
                </span>
                <div className={`flex flex-col gap-2 ${c.tinta}`}>
                  <h3 className="text-[22px] md:text-[26px] font-bold">{c.titulo}</h3>
                  <p className="text-sm">{c.texto}</p>
                </div>
              </div>
            ))}
          </div>
        </Columna>
      </section>

      {/* ¿Listo para explorar? */}
      <section className="pb-12 md:pb-20">
        <Columna>
          <div className="flex flex-col gap-6 bg-brand-light px-6 py-8 md:flex-row md:items-center md:gap-10 md:px-14">
            <div className="flex flex-1 flex-col gap-3.5 text-black">
              <h2 className="text-2xl md:text-[32px] font-bold leading-[1.3]">¿Listo para explorar?</h2>
              <p className="text-base leading-[1.3]">Busca, lee y descarga.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3.5 shrink-0">
              <a href="https://repository.icesi.edu.co/home" target="_blank" rel="noreferrer" className={`${BOTON_PRIMARIO} md:text-sm`}>
                Ir al repositorio
              </a>
              <a href="mailto:mmarin@icesi.edu.co" className={`${BOTON_SECUNDARIO} md:text-sm`}>
                Pedir asesoría para publicar
              </a>
            </div>
          </div>
        </Columna>
      </section>

      <section className="pb-16 md:pb-20">
        <div className="mx-auto max-w-[1488px] px-4 md:px-8 lg:px-[120px]">
          <div className="md:px-16">
            <CondicionesDeUso secciones={ACADEMICO_CONDICIONES} />
          </div>
        </div>
      </section>
    </div>
  );
}
