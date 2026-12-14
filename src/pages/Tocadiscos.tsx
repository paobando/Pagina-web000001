import { Fragment } from 'react';
import { PageHeader } from '../components/UI';
import { type SeccionCondiciones } from '../components/CondicionesDeUso';
import { BOTON_NEGRO, BREADCRUMB_SERVICIOS, Columna, Condiciones, Pasos, TarjetaServicio, Vinetas } from '../components/PaginaServicio';

import ilustracionTocadiscos from '../assets/ilustraciones/tocadiscos.png';
import iconoUsuario from '../assets/iconos/cultura/user.svg';
import iconoMusica from '../assets/iconos/cultura/music.svg';
import iconoLugar from '../assets/iconos/cultura/map-pin.svg';
import iconoEnlaceBlanco from '../assets/iconos/cultura/external-blanco.svg';
import iconoInfo from '../assets/iconos/prestamo/info-amarillo.svg';

/*
 * Tocadiscos según el Figma "Bib UX 🐇 Página web" (nodo 5239:28778, escritorio 1728).
 * En móvil: la ilustración va debajo del texto, y las tarjetas y los dos bloques se apilan.
 */

const CATALOGO_URL = 'https://biblioteca2.icesi.edu.co/cgi-olib/';

const DATOS = [
  {
    icono: iconoUsuario,
    titulo: 'Quién puede usarlo',
    texto: 'Cualquier usuario activo de la Universidad Icesi con su carnet o documento de identidad.',
    linea: 'w-[85px]',
  },
  {
    icono: iconoMusica,
    titulo: 'Qué puedes escuchar',
    texto: 'Una colección amplia de LPs de distintos géneros, que encuentras en el catálogo público.',
    linea: 'w-[85px]',
  },
  {
    icono: iconoLugar,
    titulo: 'Dónde y cómo',
    texto: 'En el módulo de atención del tercer piso. Los LPs se escuchan solo con audífonos.',
    linea: 'w-[85px]',
  },
];

const PASOS = [
  'Ve al módulo de atención, en el tercer piso de la biblioteca.',
  'Pide los audífonos y el LP que quieres escuchar.',
  'Presenta tu carnet o tu documento de identidad.',
  'Devuelve todo al terminar en buen estado.',
];

const REGLAS = [
  'Lleva tu carnet institucional o tu documento de identidad.',
  'No tengas multas ni sanciones vigentes.',
  'Los LPs se escuchan solo con audífonos, no con altavoces.',
  'Los tocadiscos y los audífonos no salen de la biblioteca.',
  'Toma los discos por los bordes y cuida la aguja.',
  'Si dañas la aguja, eres responsable y debes pagarla. El costo es de USD 69.',
];

/* En el Figma el contenido de las pestañas es de relleno: este texto lo redactó Claude (pendiente de validar). */
const CONDICIONES: SeccionCondiciones[] = [
  {
    titulo: 'Autorizaciones y permisos',
    puntos: [
      'El servicio es para usuarios activos de la Universidad Icesi: estudiantes, profesores, colaboradores y graduados con carnet vigente.',
      'El préstamo es personal y se registra a nombre de quien presenta el carnet o el documento.',
    ],
  },
  {
    titulo: 'Compromisos del usuario',
    puntos: [
      'Revisa el disco, la aguja y los audífonos con el auxiliar al recibirlos y al devolverlos.',
      'No cambies la configuración del equipo ni conectes otros dispositivos.',
      'Si algo se daña o se pierde, debes pagar su reparación o reponerlo.',
    ],
  },
  {
    titulo: 'Capacidad',
    puntos: [
      'Cada estación de escucha es para una persona a la vez.',
      'Si hay otras personas esperando, la sesión dura hasta una hora.',
    ],
  },
];

export function Tocadiscos() {
  return (
    <div>
      <PageHeader
        title="Tocadiscos"
        description="Redescubre el sonido analógico con nuestra colección de vinilos y estaciones de escucha de alta fidelidad."
        breadcrumbs={[BREADCRUMB_SERVICIOS, { label: 'Tocadiscos' }]}
      />

      <section className="py-12 md:py-20">
        <Columna className="flex flex-col gap-8">
          {/* Intro + ilustración */}
          <div className="flex flex-col items-center gap-8 md:flex-row md:gap-12 lg:gap-24">
            <div className="flex flex-1 flex-col items-start gap-7">
              <div className="flex flex-col gap-4">
                <h2 className="text-2xl md:text-[32px] font-bold leading-[1.3] text-black">Un refugio musical en el campus</h2>
                <p className="text-base leading-[1.3] text-brand-gray">
                  Escucha vinilos con audífonos en un espacio pensado para eso, con una amplia colección de LPs de distintos géneros.
                </p>
              </div>
              <a href={CATALOGO_URL} target="_blank" rel="noreferrer" className={BOTON_NEGRO}>
                Buscar LPs en el catálogo
                <img src={iconoEnlaceBlanco} alt="" width={20} height={20} className="size-5" />
              </a>
            </div>
            <img
              src={ilustracionTocadiscos}
              alt=""
              width={362}
              height={238}
              className="w-[260px] shrink-0 md:w-[300px] lg:w-[362px]"
            />
          </div>

          {/* Datos clave */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
            {DATOS.map((d) => (
              <Fragment key={d.titulo}>
                <TarjetaServicio {...d} />
              </Fragment>
            ))}
          </div>

          {/* Pasos y reglas */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="flex flex-col gap-5 bg-brand-light p-6 md:p-8">
              <h2 className="text-2xl font-bold leading-[1.3] text-brand-gray">¿Cómo solicitar?</h2>
              <Pasos pasos={PASOS} tinta="text-brand-gray" />
            </div>
            <div className="flex flex-col gap-5 bg-black p-6 md:p-8">
              <h2 className="flex items-center gap-2.5 text-2xl font-bold leading-[1.3] text-white">
                <img src={iconoInfo} alt="" width={24} height={24} className="size-6" />
                Reglas de la sesión
              </h2>
              <Vinetas items={REGLAS} className="text-base text-white" />
            </div>
          </div>
        </Columna>
      </section>

      <Condiciones secciones={CONDICIONES} />
    </div>
  );
}
