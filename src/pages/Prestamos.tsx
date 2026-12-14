import { Fragment, useCallback, useState, type ReactNode } from 'react';
import { PageHeader } from '../components/UI';
import { CondicionesDeUso, type SeccionCondiciones } from '../components/CondicionesDeUso';
import { DirectorioAliados } from './CategoriasConvenios';

import ilustracionInterbibliotecario from '../assets/ilustraciones/interbibliotecario-libro.png';
import ilustracionEquipos from '../assets/ilustraciones/equipos-portatil.png';
import ilustracionMaterial from '../assets/ilustraciones/material-libro.png';
import iconoEquipo from '../assets/iconos/prestamo/team.svg';
import iconoGrupo from '../assets/iconos/prestamo/group-2.svg';
import iconoTierra from '../assets/iconos/prestamo/earth.svg';
import iconoAgregar from '../assets/iconos/prestamo/add-circle.svg';
import iconoPortatil from '../assets/iconos/prestamo/macbook.svg';
import iconoAudifonos from '../assets/iconos/prestamo/customer-service.svg';
import iconoTiempo from '../assets/iconos/prestamo/time-morado.svg';
import iconoAlerta from '../assets/iconos/prestamo/alert-blanco.svg';
import iconoInfo from '../assets/iconos/prestamo/info-amarillo.svg';
import iconoEnlace from '../assets/iconos/prestamo/share-box.svg';
import iconoEnlaceBlanco from '../assets/iconos/prestamo/share-box-blanco.svg';

/*
 * Páginas de préstamo según el Figma "Bib UX 🐇 Página web":
 * Préstamo interbibliotecario (5239:28524), Préstamo de equipos (5239:28742)
 * y Préstamo de material impreso (5431:69589).
 * El Figma solo tiene escritorio (1728, columna de contenido de 1312 px); en móvil las tarjetas se apilan
 * y la ilustración pasa debajo del bloque principal.
 */

const BREADCRUMB_SERVICIOS = { label: 'Servicios', path: '/servicios' };

const BOTON_NEGRO =
  'inline-flex h-11 items-center justify-center gap-1 bg-black px-4 text-sm font-bold leading-[1.3] text-white transition-colors hover:bg-neutral-800';
const BOTON_CONTORNO =
  'inline-flex h-11 items-center justify-center gap-1 border border-black bg-white px-4 text-sm font-bold leading-[1.3] text-black transition-colors hover:bg-brand-light';

/** Columna de contenido alineada con el encabezado (en el Figma de 1728 mide 1312 px). */
function Columna({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 md:px-8 ${className}`}>{children}</div>;
}

/** Acordeón "Condiciones de uso" con el mismo margen que en Reserva de salas y Repositorios. */
function Condiciones({ secciones }: { secciones: SeccionCondiciones[] }) {
  return (
    <section className="pb-16 md:pb-20">
      <div className="mx-auto max-w-[1488px] px-4 md:px-8 lg:px-[120px]">
        <div className="md:px-16">
          <CondicionesDeUso secciones={secciones} />
        </div>
      </div>
    </section>
  );
}

/** Tarjeta con sombra, ícono en cuadro gris y título subrayado (componente "card" del Figma). */
function TarjetaServicio({
  icono,
  titulo,
  texto,
  linea,
  pie,
}: {
  icono: string;
  titulo: string;
  texto: string;
  /** Ancho del subrayado bajo el título. */
  linea: string;
  pie?: ReactNode;
}) {
  return (
    <div className="flex flex-1 flex-col items-start gap-4 bg-white px-6 py-6 md:px-8 drop-shadow-[0_2px_7.55px_rgba(0,0,0,0.12)]">
      <span className="flex items-center justify-center bg-brand-border/20 p-4">
        <img src={icono} alt="" width={20} height={20} className="size-5" />
      </span>
      <div className="flex w-full flex-col gap-4 opacity-60">
        <div className="flex flex-col gap-[11px]">
          <h3 className="text-lg font-bold leading-[1.3] text-black">{titulo}</h3>
          <span className={`block h-[1.5px] bg-black ${linea}`} aria-hidden="true" />
        </div>
        <p className="text-sm leading-[1.3] text-black">{texto}</p>
      </div>
      {pie}
    </div>
  );
}

/** Lista numerada con cuadros amarillos ("Item card" del Figma). */
function Pasos({ pasos, className = '', texto = 'text-base' }: { pasos: ReactNode[]; className?: string; texto?: string }) {
  return (
    <ol className={`flex flex-col gap-4 ${className}`}>
      {pasos.map((paso, i) => (
        <li key={i} className="flex items-stretch gap-4">
          <span className="flex min-h-[42px] w-[42px] shrink-0 items-center justify-center bg-brand-yellow text-lg font-bold text-black">
            {i + 1}
          </span>
          <span className={`self-center leading-[1.3] text-white ${texto}`}>{paso}</span>
        </li>
      ))}
    </ol>
  );
}

function Vinetas({ items, className = '' }: { items: ReactNode[]; className?: string }) {
  return (
    <ul className={`flex list-disc flex-col gap-3.5 pl-6 leading-[1.3] ${className}`}>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

/* ---------------------------------------------------------------------------------------------- */
/* Préstamo interbibliotecario                                                                    */
/* ---------------------------------------------------------------------------------------------- */

const INTER_CONVENIOS = [
  {
    icono: iconoEquipo,
    titulo: 'RUAV',
    texto: 'Bibliotecas de la Red Universitaria de Alta Velocidad del Valle del Cauca. Vas en persona con tu carnet y tu documento.',
  },
  {
    icono: iconoGrupo,
    titulo: 'Alianza 4U',
    texto: 'Convenio entre las universidades Icesi, CESA, EAFIT y del Norte. Nos das título, autor y año, y pedimos el libro por ti.',
  },
  {
    icono: iconoTierra,
    titulo: 'Convenios nacionales',
    texto: 'Bibliotecas de todo el país. Envías la solicitud en el portal de servicios; tarda cerca de 10 días hábiles.',
  },
];

const INTER_PASOS = [
  'Busca el libro en el catálogo de la biblioteca aliada.',
  'Pídelo según tu convenio: en persona (RUAV) o con una solicitud (4U y nacionales).',
  'Recoge el libro y firma el registro. Te dirán la fecha de devolución.',
  'Devuélvelo a tiempo para evitar sanciones.',
];

const INTER_ANTES = [
  'Es gratis. En RUAV y 4U puedes llevar hasta 2 libros por una semana.',
  'Lleva tu carnet institucional vigente y tu documento de identidad.',
  'No debes tener multas ni sanciones vigentes.',
  'El servicio funciona durante el semestre académico.',
];

const INTER_CONDICIONES: SeccionCondiciones[] = [
  {
    titulo: 'Préstamo',
    puntos: [
      'El préstamo es personal: solo puede recoger el libro quien hizo la solicitud, con su carnet vigente.',
      'En convenios nacionales, el plazo y la cantidad de libros los define la biblioteca que presta.',
    ],
  },
  {
    titulo: 'Devolución',
    puntos: [
      'Devuelve el libro en la biblioteca donde lo recogiste, en la fecha que te indicaron.',
      'Si te retrasas, aplican las multas de la biblioteca que presta y puedes perder el acceso al servicio.',
    ],
  },
  {
    titulo: 'Material',
    puntos: [
      'Cada biblioteca decide qué material presta. Por lo general no se prestan obras de referencia, tesis ni revistas.',
    ],
  },
];

export function PrestamoInterbibliotecario() {
  const [directorioAbierto, setDirectorioAbierto] = useState(false);
  const cerrarDirectorio = useCallback(() => setDirectorioAbierto(false), []);

  return (
    <div>
      <PageHeader
        title="Préstamo interbibliotecario"
        description="Pide prestados libros de otras bibliotecas gracias a los convenios de Icesi."
        breadcrumbs={[BREADCRUMB_SERVICIOS, { label: 'Préstamo interbibliotecario' }]}
      />

      <section className="py-12 md:py-20">
        <Columna className="flex flex-col gap-10 md:gap-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {INTER_CONVENIOS.map((c) => (
              <Fragment key={c.titulo}>
                <TarjetaServicio {...c} linea="w-[25px]" />
              </Fragment>
            ))}
          </div>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-stretch lg:gap-12">
            <img
              src={ilustracionInterbibliotecario}
              alt=""
              width={300}
              height={278}
              className="order-3 mx-auto w-[220px] shrink-0 self-center lg:order-none lg:w-[220px] xl:w-[300px]"
            />

            <div className="flex flex-1 flex-col gap-6 bg-black p-6 md:p-10">
              <h2 className="text-2xl md:text-[32px] font-bold leading-[1.3] text-white">¿Cómo pedir un libro?</h2>
              <Pasos pasos={INTER_PASOS} texto="text-base md:text-lg" />
            </div>

            <div className="flex flex-1 flex-col gap-6 border border-brand-border px-6 py-8 md:px-8 md:py-10">
              <h2 className="text-2xl md:text-[32px] font-bold leading-[1.3] text-black">Antes de ir</h2>
              <Vinetas items={INTER_ANTES} className="text-base md:text-lg text-black" />
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="https://www.icesi.edu.co/servicios-biblioteca/index.php"
                  target="_blank"
                  rel="noreferrer"
                  className={`${BOTON_NEGRO} sm:flex-1`}
                >
                  Hacer una solicitud
                </a>
                <button
                  type="button"
                  onClick={() => setDirectorioAbierto(true)}
                  aria-haspopup="dialog"
                  className={`${BOTON_CONTORNO} cursor-pointer`}
                >
                  Ver bibliotecas aliadas
                  <img src={iconoAgregar} alt="" width={20} height={20} className="size-5" />
                </button>
              </div>
            </div>
          </div>
        </Columna>
      </section>

      <Condiciones secciones={INTER_CONDICIONES} />

      <DirectorioAliados abierto={directorioAbierto} onCerrar={cerrarDirectorio} />
    </div>
  );
}

/* ---------------------------------------------------------------------------------------------- */
/* Préstamo de equipos                                                                            */
/* ---------------------------------------------------------------------------------------------- */

const EQUIPOS = [
  { icono: iconoPortatil, titulo: 'Portátiles', texto: 'Para trabajar, presentar y consultar recursos digitales. Incluye cargador.' },
  { icono: iconoAudifonos, titulo: 'Audífonos', texto: 'Diadema USB con micrófono con cancelación de ruido y almohadillas acolchadas.' },
];

const EQUIPOS_PASOS = [
  'Dirígete al punto de circulación y préstamo en el segundo piso.',
  'Presenta tu carnet vigente y tu documento de identidad.',
  'Úsalo entre 1 y 5 horas. Si necesitas más tiempo, renuévalo por 3 horas.',
  'Devuelve el equipo y sus accesorios en buen estado.',
];

const EQUIPOS_ANTES = [
  'Ten tu carnet vigente y tu documento de identidad.',
  'No tengas multas ni sanciones vigentes.',
  'Usa el equipo solo dentro del campus.',
  'Eres responsable del equipo y sus accesorios.',
  'Si te retrasas, pagas $5.000 por hora por cada elemento (portátil, cargador o diadema).',
];

const EQUIPOS_CONDICIONES: SeccionCondiciones[] = [
  {
    titulo: 'Uso',
    puntos: [
      'El préstamo es personal: no prestes a otra persona el equipo que está a tu nombre.',
      'Los equipos se usan solo dentro del campus y se devuelven en el mismo punto donde los recibiste.',
    ],
  },
  {
    titulo: 'Cuidado y daños',
    puntos: [
      'Revisa el equipo y sus accesorios con el auxiliar al recibirlos y al devolverlos.',
      'Si el equipo o un accesorio se daña o se pierde, debes pagar su reparación o reponerlo.',
    ],
  },
  {
    titulo: 'Retrasos',
    puntos: [
      'Por cada hora de retraso pagas $5.000 por cada elemento (portátil, cargador o diadema).',
      'Mientras tengas multas pendientes no puedes pedir otro préstamo.',
    ],
  },
];

export function PrestamoEquipos() {
  return (
    <div>
      <PageHeader
        title="Préstamo de equipos"
        description="Portátiles y audífonos para estudiar e investigar dentro del campus."
        breadcrumbs={[BREADCRUMB_SERVICIOS, { label: 'Préstamo de equipos' }]}
      />

      <section className="py-12 md:py-20">
        <Columna className="flex flex-col gap-10 md:gap-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {EQUIPOS.map((e) => (
              <Fragment key={e.titulo}>
                <TarjetaServicio
                  {...e}
                  linea="w-[42px]"
                  pie={
                    <p className="flex items-center gap-1.5 text-sm leading-[1.3] text-brand-purple">
                      <img src={iconoTiempo} alt="" width={16} height={16} className="size-4 shrink-0" />
                      De 1 a 5 horas · se renueva por 3 horas más
                    </p>
                  }
                />
              </Fragment>
            ))}
          </div>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-stretch lg:gap-12">
            <img
              src={ilustracionEquipos}
              alt=""
              width={240}
              height={375}
              className="order-3 mx-auto w-[180px] shrink-0 self-center lg:order-none lg:w-[200px] lg:self-start xl:w-[240px]"
            />

            <div className="flex flex-1 flex-col gap-6 bg-brand-blue p-6 md:p-10">
              <h2 className="text-2xl md:text-[32px] font-bold leading-[1.3] text-white">¿Cómo solicitarlos?</h2>
              <Pasos pasos={EQUIPOS_PASOS} />
            </div>

            <div className="flex flex-1 flex-col items-start gap-6 border border-brand-border px-6 py-8 md:p-10">
              <h2 className="text-2xl md:text-[32px] font-bold leading-[1.3] text-black">Antes de pedirlo</h2>
              <Vinetas items={EQUIPOS_ANTES} className="text-base text-black" />
              <a href="mailto:servicios-biblioteca@listas.icesi.edu.co?subject=Reporte%20de%20da%C3%B1o%20de%20equipo" className={BOTON_NEGRO}>
                Reportar un daño
                <img src={iconoAlerta} alt="" width={20} height={20} className="size-5" />
              </a>
            </div>
          </div>
        </Columna>
      </section>

      <Condiciones secciones={EQUIPOS_CONDICIONES} />
    </div>
  );
}

/* ---------------------------------------------------------------------------------------------- */
/* Préstamo de material impreso                                                                   */
/* ---------------------------------------------------------------------------------------------- */

const MATERIAL_COLECCIONES = [
  { coleccion: 'Colección general', plazo: '7 días', detalle: 'hasta 5 ejemplares' },
  { coleccion: 'Colección de reserva', plazo: 'Todo el día', detalle: 'Consulta interna' },
  { coleccion: 'Referencia', plazo: '2 días', detalle: 'hasta 2 ejemplares' },
  { coleccion: 'Colección de literatura', plazo: '15 días', detalle: 'hasta 5 ejemplares' },
  { coleccion: 'Revistas', plazo: '8 días', detalle: 'última edición: 1 día' },
];

const MATERIAL_PASOS = [
  'Ve al módulo de circulación, en el segundo piso.',
  'Entrega tu carnet o documento y los libros que quieres llevar.',
  'Verifica la fecha de devolución.',
  'Devuélvelos en el mismo módulo.',
];

const CATALOGO_URL = 'https://biblioteca2.icesi.edu.co/cgi-olib/';

const MATERIAL_RENOVAR: ReactNode[][] = [
  [
    <><b>En persona:</b> Lleva el libro al módulo de circulación, en el segundo piso, y lo renovamos ahí.</>,
    <>
      <b>En línea:</b> Ingresa al{' '}
      <a href={CATALOGO_URL} target="_blank" rel="noreferrer" className="font-bold underline hover:text-brand-blue">
        catálogo
      </a>{' '}
      con tu usuario institucional y renueva tus libros. Puedes renovar hasta 5 veces.
    </>,
  ],
  [
    <>
      <b>Por correo:</b> Escríbenos a{' '}
      <a href="mailto:servicios-biblioteca@listas.icesi.edu.co" className="font-bold hover:text-brand-blue">
        servicios-biblioteca@<wbr />listas.icesi.edu.co
      </a>{' '}
      con tu código de estudiante o documento y el código de cada libro.
    </>,
    <><b>Por teléfono:</b> Llámanos al (602) 555 2334, ext. 4157, y dinos tu código o documento y el código del libro.</>,
  ],
];

const MATERIAL_CONDICIONES: SeccionCondiciones[] = [
  {
    titulo: 'Préstamo',
    puntos: [
      'El préstamo es personal: no prestes a otra persona los libros que están a tu nombre.',
      'El material de reserva y de referencia se consulta dentro de la Biblioteca o por el tiempo que indica cada colección.',
    ],
  },
  {
    titulo: 'Cuidado del material',
    puntos: [
      'No subrayes, dobles ni recortes los libros.',
      'Si dañas o pierdes un libro, debes reponerlo con un ejemplar igual o con el que te indique la Biblioteca.',
    ],
  },
  {
    titulo: 'Multas',
    puntos: [
      'Pagas $7.000 por cada día de retraso y por cada libro.',
      'Si el libro es de Reserva, pagas $5.000 por cada hora de retraso.',
      'Mientras tengas multas pendientes no puedes prestar ni renovar.',
    ],
  },
];

export function PrestamoMaterial() {
  return (
    <div>
      <PageHeader
        title="Préstamo de material impreso"
        description="Reglas, tiempos y procesos para el préstamo y devolución de libros de nuestras colecciones físicas."
        breadcrumbs={[BREADCRUMB_SERVICIOS, { label: 'Préstamo de material impreso' }]}
      />

      <section className="py-12 md:py-20">
        <Columna className="flex flex-col gap-10 md:gap-12">
          {/* Plazos por colección */}
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:flex lg:justify-center">
            {MATERIAL_COLECCIONES.map((c, i) => (
              <li
                key={c.coleccion}
                className={`flex flex-col items-center justify-center gap-2 border border-brand-border bg-white px-3 py-6 text-center md:p-8 lg:w-[246px] ${
                  i === MATERIAL_COLECCIONES.length - 1 ? 'col-span-2 md:col-span-1' : ''
                }`}
              >
                <span className="text-sm font-bold leading-[1.3] text-brand-gray-400">{c.coleccion}</span>
                <span className="flex flex-col gap-0.5">
                  <span className="text-2xl md:text-[32px] font-bold leading-[1.3] text-brand-blue">{c.plazo}</span>
                  <span className="text-sm leading-[1.3] text-brand-gray-400">{c.detalle}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-8">
            {/* Cómo prestar y devolver */}
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2 text-black">
                <h2 className="text-2xl md:text-[32px] font-bold leading-[1.3]">Cómo prestar y devolver</h2>
                <p className="text-base leading-[1.3]">
                  Para prestar necesitas tu carnet vigente (físico o virtual) o tu documento de identidad, y no tener multas ni sanciones.
                </p>
              </div>
              <div className="flex flex-col gap-[17px] bg-brand-blue p-6 md:p-8">
                <h3 className="text-2xl font-bold leading-[1.3] text-white">Paso a paso</h3>
                <Pasos pasos={MATERIAL_PASOS} className="md:grid md:grid-cols-2 md:gap-6 lg:grid-cols-4" />
              </div>
            </div>

            {/* Renovaciones */}
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2 text-black">
                <h2 className="text-2xl md:text-[32px] font-bold leading-[1.3]">Renovaciones</h2>
                <p className="text-base leading-[1.3]">No puedes renovar si tienes multas o si otra persona reservó el libro.</p>
              </div>
              <div className="flex flex-col gap-[17px] border border-brand-border p-6 md:p-8">
                <h3 className="text-2xl font-bold leading-[1.3] text-brand-gray">¿Cómo renovar?</h3>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {MATERIAL_RENOVAR.map((columna, i) => (
                    <div key={i} className="flex flex-col gap-6">
                      {columna.map((forma, j) => (
                        <p key={j} className="border-l-4 border-brand-yellow pl-4 pr-2 text-base leading-[1.3] text-black">
                          {forma}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Multas y búsqueda */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-stretch lg:gap-12">
            <img
              src={ilustracionMaterial}
              alt=""
              width={208}
              height={245}
              className="order-3 mx-auto w-[180px] shrink-0 self-center lg:order-none lg:w-[208px] lg:self-start"
            />

            <div className="flex flex-col items-start gap-6 bg-black px-6 py-8 md:px-12 lg:w-[585px] lg:shrink-0">
              <div className="flex flex-col gap-4">
                <h2 className="flex items-center gap-2 text-2xl font-bold leading-[1.3] text-white">
                  <img src={iconoInfo} alt="" width={24} height={24} className="size-6" />
                  Multas
                </h2>
                <Vinetas
                  className="gap-4 text-base text-white"
                  items={[
                    'Pagas $7.000 por cada día de retraso y por cada libro.',
                    <>Si el libro es de <b>Reserva</b>, pagas $5.000 por cada hora de retraso.</>,
                  ]}
                />
              </div>
              <a
                href="https://www.icesi.edu.co/wp-content/uploads/2025/10/Reso-1649-de-2025-valores-derechos-pecuniarios-2026.pdf"
                target="_blank"
                rel="noreferrer"
                className={BOTON_CONTORNO}
              >
                Ver resolución de valores
                <img src={iconoEnlace} alt="" width={20} height={20} className="size-5" />
              </a>
            </div>

            <div className="flex flex-1 flex-col items-start justify-between gap-6 border border-brand-border bg-white px-6 py-8 md:px-12">
              <div className="flex flex-col gap-4 text-black">
                <h2 className="text-2xl font-bold leading-[1.3]">Buscar libro</h2>
                <p className="text-base leading-[1.3]">
                  Consulta en el catálogo público el material que necesitas, su disponibilidad y dónde encontrarlo.
                </p>
              </div>
              <a
                href="https://research.ebsco.com/c/umfcdn/search/results?limiters=&q=&type=0"
                target="_blank"
                rel="noreferrer"
                className={BOTON_NEGRO}
              >
                Ir al catálogo
                <img src={iconoEnlaceBlanco} alt="" width={20} height={20} className="size-5" />
              </a>
            </div>
          </div>
        </Columna>
      </section>

      <Condiciones secciones={MATERIAL_CONDICIONES} />
    </div>
  );
}
