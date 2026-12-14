import { Fragment, useCallback, useState, type FormEvent } from 'react';
import { PageHeader } from '../components/UI';
import { type SeccionCondiciones } from '../components/CondicionesDeUso';
import {
  BOTON_CONTORNO,
  BOTON_NEGRO,
  BREADCRUMB_SERVICIOS,
  Campo,
  Columna,
  Condiciones,
  Dialogo,
  ENTRADA,
  Vinetas,
} from '../components/PaginaServicio';

import ilustracionCarrito from '../assets/ilustraciones/compra-carrito.png';
import iconoLibro from '../assets/iconos/cultura/book-open.svg';
import iconoEnlace from '../assets/iconos/cultura/external-gris.svg';

/*
 * Compra de material bibliográfico según el Figma "Bib UX 🐇 Página web" (nodo 5239:28823, escritorio 1728).
 * En móvil: primero lo que más se busca (revisar el catálogo y pedir el título), luego proveedores y criterios.
 */

const CATALOGO_URL = 'https://biblioteca2.icesi.edu.co/cgi-olib/';
const CORREO_ADQUISICIONES = 'adquisicion-bib@listas.icesi.edu.co';

const CATALOGOS = [
  {
    titulo: 'Catálogo EUREKA',
    texto: <>Libros electrónicos de la base de datos Eureka.</>,
    url: 'https://www.medicapanamericana.com/es-CO/general/digital?desc=true&sort=masRecientes',
  },
  {
    titulo: 'Catálogo Ebooks 7-24',
    texto: <>Material bibliográfico de nuestro proveedor Ebooks 7-24.</>,
    url: 'https://icesi.catalogo-maestro.com/',
  },
  {
    titulo: 'Catálogo GOBI',
    texto: (
      <>
        Libros electrónicos de las editoriales académicas más importantes.
        <br />
        Requiere usuario y contraseña.{' '}
        <a href={`mailto:${CORREO_ADQUISICIONES}?subject=Acceso%20a%20GOBI`} className="relative z-10 font-bold underline hover:text-brand-blue">
          Escríbenos
        </a>{' '}
        si los necesitas.
      </>
    ),
    url: 'https://www.gobi3.com/Pages/Login.aspx',
  },
];

const CRITERIOS = [
  'Se prioriza el material citado en programas activos de la Universidad.',
  'Verificaremos cuál es el formato más accesible para que todos puedan acceder 24/7 desde cualquier dispositivo.',
  'El costo se carga al centro de costos (CENCO) del área que lo requiere.',
];

/* En el Figma el acordeón no tiene contenido: este texto lo redactó Claude (pendiente de validar). */
const CONDICIONES: SeccionCondiciones[] = [
  {
    titulo: 'Solicitudes',
    puntos: [
      'Profesores y colaboradores hacen la solicitud de compra; los estudiantes sugieren títulos.',
      'Cada solicitud se evalúa según su pertinencia académica, su costo y la disponibilidad con los proveedores.',
    ],
  },
  {
    titulo: 'Tiempos',
    puntos: [
      'Te respondemos en 3 días hábiles si tu solicitud fue aprobada.',
      'Un libro electrónico queda disponible en 5 a 10 días hábiles; uno impreso, en 30 a 60 días calendario.',
    ],
  },
  {
    titulo: 'Costos',
    puntos: ['El costo de las compras aprobadas se carga al centro de costos (CENCO) del área que las solicita.'],
  },
];

type Perfil = 'profesor' | 'estudiante';

function FormularioSolicitud({ perfil, onCerrar }: { perfil: Perfil; onCerrar: () => void }) {
  const [enviado, setEnviado] = useState(false);
  const esProfesor = perfil === 'profesor';

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    setEnviado(true);
  };

  if (enviado) {
    return (
      <div className="flex flex-col items-start gap-4">
        <p className="text-base leading-[1.3] text-brand-gray">
          {esProfesor
            ? 'Recibimos tu solicitud. Te contamos en 3 días hábiles si se aprobó y cuándo estará disponible.'
            : 'Gracias por tu sugerencia. La evaluamos y te escribimos a tu correo institucional.'}
        </p>
        <button type="button" onClick={onCerrar} className={`${BOTON_NEGRO} cursor-pointer`}>
          Entendido
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={enviar} className="flex flex-col gap-4">
      <Campo etiqueta="Título *">
        <input required className={ENTRADA} placeholder="Nombre completo de la obra" />
      </Campo>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Campo etiqueta="Autor o editor">
          <input className={ENTRADA} placeholder="Apellidos, nombres" />
        </Campo>
        <Campo etiqueta="ISBN">
          <input className={ENTRADA} placeholder="978-…" />
        </Campo>
      </div>
      <Campo etiqueta="Formato preferido">
        <select className={ENTRADA} defaultValue="Digital">
          <option value="Digital">Digital (libro electrónico)</option>
          <option value="Impreso">Impreso</option>
          <option value="Cualquiera">Cualquiera</option>
        </select>
      </Campo>
      {esProfesor && (
        <Campo etiqueta="Centro de costos (CENCO) *">
          <input required className={ENTRADA} placeholder="Ej. 1234" />
        </Campo>
      )}
      <Campo etiqueta={esProfesor ? 'Curso o línea de investigación *' : '¿Para qué lo necesitas?'}>
        <textarea
          required={esProfesor}
          rows={3}
          className={`${ENTRADA} resize-none`}
          placeholder={esProfesor ? 'Curso, programa o proyecto donde se usará' : 'Curso, trabajo de grado o interés personal'}
        />
      </Campo>
      <Campo etiqueta="Correo institucional *">
        <input required type="email" className={ENTRADA} placeholder="usuario@icesi.edu.co" />
      </Campo>
      <div className="flex justify-end gap-3 pt-2">
        <button type="button" onClick={onCerrar} className={`${BOTON_CONTORNO} cursor-pointer`}>
          Cancelar
        </button>
        <button type="submit" className={`${BOTON_NEGRO} cursor-pointer`}>
          {esProfesor ? 'Enviar solicitud' : 'Enviar sugerencia'}
        </button>
      </div>
    </form>
  );
}

export function CompraMaterial() {
  const [perfil, setPerfil] = useState<Perfil | null>(null);
  const cerrar = useCallback(() => setPerfil(null), []);

  return (
    <div>
      <PageHeader
        title="Compra de material"
        description="Solicita o sugiere la compra de libros y recursos para la colección de la biblioteca."
        breadcrumbs={[BREADCRUMB_SERVICIOS, { label: 'Compra de material bibliográfico' }]}
      />

      <section className="py-12 md:py-20">
        <Columna className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-16">
          {/* Columna izquierda: catálogo propio y criterios */}
          <div className="contents lg:flex lg:w-[547px] lg:shrink-0 lg:flex-col lg:gap-8">
            <div className="order-1 lg:order-none flex flex-col items-start gap-8 border border-brand-muted p-6 md:p-8">
              <div className="flex flex-col gap-3.5 text-black">
                <h2 className="text-2xl font-bold leading-[1.3]">¿Ya revisaste el catálogo?</h2>
                <p className="text-base leading-[1.3]">Antes de pedir una compra, revisa si ya lo tenemos en físico o digital.</p>
              </div>
              <a href={CATALOGO_URL} target="_blank" rel="noreferrer" className={BOTON_NEGRO}>
                Buscar en el catálogo
              </a>
            </div>

            <div className="order-4 lg:order-none flex flex-col items-start gap-2 bg-brand-light p-6 md:p-8">
              <img src={ilustracionCarrito} alt="" width={206} height={259} className="w-[150px] md:w-[206px]" />
              <div className="flex w-full flex-col gap-8">
                <div className="flex flex-col gap-[11px]">
                  <h2 className="text-2xl font-bold leading-[1.3] text-black">Criterios base de compra</h2>
                  <span className="block h-[1.5px] w-[155px] bg-black" aria-hidden="true" />
                </div>
                <Vinetas items={CRITERIOS} className="gap-4 text-base text-black" />
              </div>
            </div>
          </div>

          {/* Columna derecha: proveedores y solicitud */}
          <div className="contents lg:flex lg:flex-1 lg:flex-col lg:gap-11">
            <div className="order-3 lg:order-none flex flex-col gap-6">
              <div className="flex flex-col gap-4 text-black">
                <h2 className="text-2xl font-bold leading-[1.3]">Explora dónde conseguirlo</h2>
                <p className="text-base leading-[1.3]">
                  Revisa estos catálogos de proveedores. Si no encuentras lo que necesitas, pídelo por el formulario.
                </p>
              </div>
              <ul className="flex flex-col gap-6">
                {CATALOGOS.map((c) => (
                  <li
                    key={c.titulo}
                    className="relative flex items-center gap-4 bg-white p-5 drop-shadow-[0_2px_7.55px_rgba(0,0,0,0.12)] transition-shadow hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.18)] md:p-8"
                  >
                    <span className="flex shrink-0 items-center justify-center bg-brand-border/20 p-4">
                      <img src={iconoLibro} alt="" width={20} height={20} className="size-5" />
                    </span>
                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                      <div className="flex flex-col gap-[11px] opacity-60">
                        <h3 className="text-lg font-bold leading-[1.3] text-black">
                          {/* El enlace cubre toda la tarjeta */}
                          <a href={c.url} target="_blank" rel="noreferrer" className="after:absolute after:inset-0">
                            {c.titulo}
                          </a>
                        </h3>
                        <span className="block h-[1.5px] w-full max-w-[203px] bg-black" aria-hidden="true" />
                      </div>
                      <p className="text-sm leading-[1.3] text-brand-gray-400">{c.texto}</p>
                    </div>
                    <img src={iconoEnlace} alt="" width={24} height={24} className="size-6 shrink-0" />
                  </li>
                ))}
              </ul>
            </div>

            <div className="order-2 lg:order-none flex flex-col gap-6 md:gap-8">
              <div className="flex flex-col gap-2">
                <h2 className="text-2xl font-bold leading-[1.3] text-black">¿No encuentras el título?</h2>
                <p className="text-base text-brand-gray-400">Cuéntanos qué necesitas y lo evaluamos para la colección.</p>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6">
                <div className="flex flex-col items-start gap-3 border border-brand-border p-6">
                  <h3 className="text-lg font-bold text-black">Profesores y colaboradores</h3>
                  <p className="text-base leading-[1.3] text-black">Haz la solicitud de compra.</p>
                  <button type="button" onClick={() => setPerfil('profesor')} aria-haspopup="dialog" className={`${BOTON_NEGRO} mt-auto cursor-pointer`}>
                    Solicitar compra
                  </button>
                </div>
                <div className="flex flex-col items-start gap-3 border border-brand-border p-6">
                  <h3 className="text-lg font-bold text-black">Estudiantes</h3>
                  <p className="text-base leading-[1.3] text-black">Sugiérenos el título que necesitas.</p>
                  <button type="button" onClick={() => setPerfil('estudiante')} aria-haspopup="dialog" className={`${BOTON_NEGRO} mt-auto cursor-pointer`}>
                    Sugerir título
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Columna>
      </section>

      <Condiciones secciones={CONDICIONES} />

      <Dialogo
        abierto={perfil !== null}
        onCerrar={cerrar}
        etiqueta={perfil === 'profesor' ? 'Profesores y colaboradores' : 'Estudiantes'}
        titulo={perfil === 'profesor' ? 'Solicitar compra' : 'Sugerir un título'}
      >
        {perfil && (
          <Fragment key={perfil}>
            <FormularioSolicitud perfil={perfil} onCerrar={cerrar} />
          </Fragment>
        )}
      </Dialogo>
    </div>
  );
}
