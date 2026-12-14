import { useState, type ReactNode } from 'react';
import { Calendar, Book, Smartphone, Globe, Music, CheckCircle, ShoppingCart } from 'lucide-react';
import { PageHeader, HubDirectory } from '../components/UI';
import { Link } from 'react-router-dom';
import iconoCalendario from '../assets/iconos/calendar-check.svg';
import iconoGrupo from '../assets/iconos/group.svg';
import iconoTiempo from '../assets/iconos/time.svg';
import iconoChevron from '../assets/iconos/chevron-down.svg';
import ilustracionLlave from '../assets/ilustraciones/reserva-llave.png';

export function ServiciosPrestamos() {
  const services = [
    { 
      title: 'Reserva de salas', 
      description: 'Reserva espacios de trabajo colaborativo y reuniones académicas de co-creación.', 
      path: '/reserva-de-salas', 
      icon: <Calendar />, 
      externalUrl: 'https://salas.icesi.edu.co' 
    },
    { 
      title: 'Préstamo de material impreso', 
      description: 'Lleva libros y recursos de nuestra colección física a casa con renovación en línea.', 
      path: '/prestamo-de-material-impreso', 
      icon: <Book /> 
    },
    { 
      title: 'Préstamo de equipos', 
      description: 'Préstamo de computadores portátiles y audífonos para uso académico dentro del campus.', 
      path: '/prestamo-de-recursos-moviles', 
      icon: <Smartphone /> 
    },
    { 
      title: 'Tocadiscos', 
      description: 'Disfruta de nuestra colección de vinilos en estaciones de escucha de alta fidelidad.', 
      path: '/tocadiscos', 
      icon: <Music /> 
    },
    { 
      title: 'Préstamo interbibliotecario', 
      description: 'Pide a otra biblioteca el libro que no tenemos (convenios RUAV y nacionales).', 
      path: '/prestamo-interbibliotecario', 
      icon: <Globe /> 
    },
    { 
      title: 'Compra de material', 
      description: 'Solicita la adquisición de nuevos títulos para docencia e investigación.', 
      path: '/compra-de-material-bibliografico', 
      icon: <ShoppingCart /> 
    },
  ];

  return (
    <div>
      <PageHeader 
        title="Servicios" 
        description="Reserva una sala, llévate un portátil o pide un libro a otra biblioteca."
        breadcrumbs={[{ label: 'Servicios' }]}
      />

      <HubDirectory items={services} popular={{ path: '/prestamo-de-recursos-moviles', note: 'Portátiles y audífonos para usar en la biblioteca.' }} pillar="creatividad" />

      {/* Términos y condiciones generales de los servicios */}
      <section className="bg-brand-light py-20 border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2">
              <span className="text-brand-blue font-black text-xs uppercase tracking-[0.4em] mb-2 block">Normativa de uso</span>
              <h2 className="text-3xl font-black text-brand-gray mb-6 tracking-tight">Términos y condiciones de los servicios</h2>
              <p className="text-gray-500 leading-relaxed mb-8">
                Para acceder a cualquiera de los servicios de la biblioteca es indispensable portar el carné institucional vigente y encontrarse a paz y salvo con devoluciones o multas.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="text-emerald-600 w-5 h-5 shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-600 font-medium">Uso personal e intransferible del carné institucional para todos los préstamos.</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="text-emerald-600 w-5 h-5 shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-600 font-medium">Cuida los equipos y libros como si fueran tuyos.</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="text-emerald-600 w-5 h-5 shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-600 font-medium">Devuelve a tiempo y habla bajito en las salas: así todos encontramos lo que necesitamos.</p>
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/2 bg-white p-10 border border-brand-border shadow-xs">
              <h3 className="text-xl font-bold mb-4 text-brand-gray">Reglamento y preguntas frecuentes</h3>
              <p className="text-gray-500 text-sm mb-6 leading-relaxed">Consulta los detalles de tiempos de préstamo, límites de renovación, sanciones por mora y políticas de uso de espacios.</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/preguntas-frecuentes" className="bg-black text-white hover:bg-neutral-800 font-bold px-6 py-3 rounded-lg text-sm text-center transition-colors">
                  Ver preguntas frecuentes
                </Link>
                <Link to="/contacto" className="border border-gray-300 hover:border-black text-brand-gray font-bold px-6 py-3 rounded-lg text-sm text-center transition-colors">
                  Atención y PQRS
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const RESERVA_URL = 'https://banner9.icesi.edu.co/ic_reservas/login?expired=true';

const RESERVA_PASOS: ReactNode[] = [
  'Entra al portal de reservas con tu usuario institucional.',
  <>Haz clic en <b>Agregar reserva</b>.</>,
  'Completa los datos y confirma la reserva.',
  'Verifica que se registró y ¡listo!',
];

const RESERVA_RECOMENDACIONES = [
  'No se permite el consumo de alimentos dentro de las salas.',
  'Usa la sala solo durante tu reserva.',
  'La sala es un espacio libre de humo y vapeo.',
  'Entrega la sala ordenada y a tiempo.',
  'Mantén un volumen de voz moderado.',
];

const RESERVA_CONDICIONES = [
  'Cada reserva es por bloques de máximo 2 horas. Renovar bloques seguidos depende de la disponibilidad de salas.',
  'Para reclamar la llave en el puesto de préstamo y devolución (piso 2) deben estar presentes los integrantes del grupo con su carné vigente.',
  'Tienes 15 minutos de tolerancia: si el grupo no llega en ese tiempo, la reserva se libera automáticamente.',
  'Las llaves, marcadores y controles se devuelven en el mismo puesto donde se recibieron.',
];

export function ReservaSalas() {
  const [condicionesAbiertas, setCondicionesAbiertas] = useState(false);

  return (
    <div>
      <PageHeader
        title="Reserva de salas"
        description="Reserva una sala para el estudio colaborativo y las reuniones académicas."
        breadcrumbs={[{ label: 'Servicios', path: '/servicios' }, { label: 'Reserva de salas' }]}
      />

      <section className="py-12 md:py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,260fr)_minmax(0,585fr)_minmax(0,595fr)] gap-6">
          {/* Acceso a la plataforma */}
          <div className="lg:col-span-2 bg-brand-blue text-white p-8 md:p-10 flex flex-col items-start gap-6">
            <div className="bg-white size-[52px] flex items-center justify-center shrink-0">
              <img src={iconoCalendario} alt="" className="size-[26px]" />
            </div>
            <div className="flex flex-col gap-5">
              <h2 className="text-2xl md:text-[32px] font-bold leading-tight">Reserva tu espacio ahora</h2>
              <p className="text-base md:text-lg leading-[1.3]">
                Elige la sala, la fecha y el horario que necesitas. Entra con tu usuario institucional y realiza tu reserva desde cualquier lugar.
              </p>
            </div>
            <a
              href={RESERVA_URL}
              target="_blank"
              rel="noreferrer"
              className="bg-black text-white h-11 px-4 text-sm font-bold inline-flex items-center justify-center drop-shadow-[0_2px_6px_rgba(0,0,0,0.2)] hover:bg-neutral-800 transition-colors"
            >
              Ir a la plataforma de reservas
            </a>
          </div>

          {/* Datos clave */}
          <div className="flex flex-col gap-6">
            <div className="flex-1 bg-white border border-brand-border px-6 md:px-8 py-4 flex flex-col justify-center gap-4">
              <h3 className="text-lg font-bold leading-[1.3] text-brand-gray-400">¿Quiénes pueden reservar?</h3>
              {[
                ['Estudiantes de pregrado:', 'hasta 2 horas, una reserva cada 3 días.'],
                ['Estudiantes de posgrado:', 'hasta 2 horas, una reserva cada 15 días.'],
              ].map(([quien, regla]) => (
                <p key={quien} className="flex items-start gap-1.5 text-sm leading-[1.3] text-brand-gray-400 opacity-60">
                  <img src={iconoGrupo} alt="" className="size-3.5 mt-[2px] shrink-0" />
                  <span><b>{quien}</b> {regla}</span>
                </p>
              ))}
            </div>
            <div className="flex-1 bg-white border border-brand-border px-6 md:px-8 py-4 flex flex-col justify-center gap-4">
              <h3 className="text-lg font-bold leading-[1.3] text-brand-gray">Salas de estudio grupal</h3>
              <p className="text-sm leading-[1.3] text-brand-gray-400">
                Salas para el estudio colaborativo y las reuniones académicas, con tableros y algunas con pantallas.
              </p>
              <div className="flex flex-wrap gap-x-2 gap-y-2 text-sm leading-[1.3] text-brand-gray-400 opacity-60">
                <span className="flex-1 min-w-[160px] flex items-center gap-1.5">
                  <img src={iconoTiempo} alt="" className="size-3.5 shrink-0" /> Máximo 2 horas por uso
                </span>
                <span className="flex-1 min-w-[160px] flex items-center gap-1.5">
                  <img src={iconoGrupo} alt="" className="size-3.5 shrink-0" /> De 2 a 10 personas.
                </span>
              </div>
            </div>
          </div>

          {/* Ilustración */}
          <div className="flex items-end justify-center">
            <img src={ilustracionLlave} alt="" className="h-56 lg:h-auto lg:w-[233px] max-w-full object-contain object-bottom" />
          </div>

          {/* ¿Cómo reservar? */}
          <div className="bg-white border border-brand-border p-6 md:p-8 flex flex-col gap-6">
            <h2 className="text-2xl font-bold leading-[1.3] text-black">¿Cómo reservar?</h2>
            <ol className="flex flex-col gap-6">
              {RESERVA_PASOS.map((paso, i) => (
                <li key={i} className="flex items-stretch gap-4">
                  <span className="bg-brand-yellow w-[42px] min-h-[42px] shrink-0 flex items-center justify-center text-lg font-bold text-black">
                    {i + 1}
                  </span>
                  <span className="self-center text-base leading-[1.3] text-black">{paso}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Recomendaciones */}
          <div className="bg-brand-yellow border border-brand-border p-6 md:p-8 flex flex-col gap-6">
            <h2 className="text-2xl font-bold leading-[1.3] text-black">Recomendaciones</h2>
            <ul className="flex flex-col gap-3 text-base leading-[1.3] text-black">
              {RESERVA_RECOMENDACIONES.map((r) => (
                <li key={r} className="flex gap-2"><span aria-hidden="true">•</span>{r}</li>
              ))}
            </ul>
            <p className="border-t border-black/25 pt-4 text-base font-bold text-black">
              ¿No vas a usar la sala? Cancela la reserva para que otro grupo pueda usarla.
            </p>
          </div>
        </div>

        {/* Condiciones de uso */}
        <div className="mt-10 md:mt-12 md:px-16">
          <div className="bg-white border-b-[0.5px] border-brand-muted">
            <button
              type="button"
              onClick={() => setCondicionesAbiertas((v) => !v)}
              aria-expanded={condicionesAbiertas}
              aria-controls="reserva-condiciones"
              className="w-full flex items-center gap-4 p-4 text-left cursor-pointer"
            >
              <span className="flex-1 text-base font-bold leading-[1.3] text-black opacity-60">Condiciones de uso</span>
              <img
                src={iconoChevron}
                alt=""
                className={`size-4 brightness-0 opacity-60 transition-transform duration-200 ${condicionesAbiertas ? 'rotate-180' : ''}`}
              />
            </button>
            {condicionesAbiertas && (
              <ul id="reserva-condiciones" className="px-4 pb-5 flex flex-col gap-3 text-sm leading-[1.3] text-brand-gray-400">
                {RESERVA_CONDICIONES.map((c) => (
                  <li key={c} className="flex gap-2"><span aria-hidden="true">•</span>{c}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
