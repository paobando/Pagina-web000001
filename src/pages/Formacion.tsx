import { Fragment, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { PageHeader } from '../components/UI';
import { type SeccionCondiciones } from '../components/CondicionesDeUso';
import { BOTON_NEGRO, Campo, Columna, Condiciones, Dialogo, ENTRADA } from '../components/PaginaServicio';

import iconoUsuario from '../assets/iconos/formacion/user.svg';
import iconoGrupo from '../assets/iconos/formacion/group.svg';
import iconoFlechaAbajo from '../assets/iconos/formacion/arrow-down.svg';
import iconoEnlace from '../assets/iconos/formacion/external.svg';
import iconoHora from '../assets/iconos/formacion/time.svg';
import iconoLugar from '../assets/iconos/formacion/map-pin.svg';
import iconoPersona from '../assets/iconos/formacion/user-gris.svg';
import puntoRuta from '../assets/iconos/formacion/punto-ruta.svg';
import ilustracionSimilitud from '../assets/ilustraciones/similitud-lectora.png';
import portafolioVigilancia from '../assets/ilustraciones/vigilancia-portafolio.jpg';

/*
 * Formación y asesoría (nodo 5239:31919, panel abierto 5239:29632), Análisis de similitud (5239:29538)
 * y Vigilancia estratégica (5239:29566) según el Figma "Bib UX 🐇 Página web" (escritorio 1728).
 * En móvil las columnas se apilan y los talleres se recorren deslizando.
 */

const BREADCRUMB_FORMACION = { label: 'Formación e investigación', path: '/formacion-e-investigacion' };
const CORREO_SEI = 'basesdedatos@listas.icesi.edu.co';
const SOLICITUD_TALLER_GRUPAL = 'https://www.icesi.edu.co/servicios-biblioteca/index.php';
const PORTAFOLIO_VIGILANCIA = 'https://canva.link/portafolio-ve';

/* Ancho de contenido de Similitud y Vigilancia: 1728 − 2 × 280 = 1168 px. */
function ColumnaAngosta({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1232px] px-4 md:px-8 ${className}`}>{children}</div>;
}

function Chip({ children, tono = 'azul' }: { children: ReactNode; tono?: 'azul' | 'morado' }) {
  const color = tono === 'azul' ? 'bg-brand-blue/10 text-brand-blue' : 'bg-brand-purple/10 text-brand-purple';
  return <span className={`inline-flex p-2 text-xs leading-[1.3] ${color}`}>{children}</span>;
}

/* ───────────────────────────── Formación y asesoría ───────────────────────────── */

type Asesora = { id: string; nombre: string; inicial: string; avatar: string };

const ASESORAS: Asesora[] = [
  { id: 'sandra', nombre: 'Sandra Paola López', inicial: 'P', avatar: 'bg-brand-blue text-white' },
  { id: 'vivian', nombre: 'Vivian Quintero', inicial: 'V', avatar: 'bg-brand-green text-black' },
];

const HORAS = ['8:00 a. m.', '9:30 a. m.', '11:00 a. m.', '2:00 p. m.', '3:30 p. m.'];

/** Los próximos cinco días hábiles, para el calendario simulado de la asesora. */
function proximosDiasHabiles(cantidad = 5) {
  const dias: Date[] = [];
  const d = new Date();
  while (dias.length < cantidad) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0 && d.getDay() !== 6) dias.push(new Date(d));
  }
  return dias;
}

type Taller = {
  id: number;
  organiza: string;
  tono: 'azul' | 'morado';
  fecha: string;
  titulo: string;
  texto: string;
  hora: string;
  lugar: string;
  dicta: string;
};

const TALLERES: Taller[] = [
  {
    id: 1,
    organiza: 'Biblioteca',
    tono: 'azul',
    fecha: '15 de mayo, 2026',
    titulo: 'Taller: Citación y Referencias con Normas APA 7ma',
    texto: 'Aprende a estructurar tus trabajos académicos y citas bibliográficas bajo los lineamientos de APA 7ma, evitando el plagio de forma práctica.',
    hora: '10:00 a. m. - 12:00 p. m.',
    lugar: 'Salón 303D',
    dicta: 'Sandra López',
  },
  {
    id: 2,
    organiza: 'Elsevier',
    tono: 'morado',
    fecha: '26 de junio, 2026',
    titulo: 'Estrategias de Investigación con Scopus y ScienceDirect',
    texto: 'Optimiza la búsqueda de fuentes de alto impacto, analiza co-citaciones, mide métricas de autor e identifica revistas de prestigio para publicar.',
    hora: '9:00 a. m. - 11:00 a. m.',
    lugar: 'Teams',
    dicta: 'Maria Clara Silva (Trainer Elsevier)',
  },
  {
    id: 3,
    organiza: 'IEEE',
    tono: 'morado',
    fecha: '01 de julio, 2026',
    titulo: 'Búsqueda científica eficiente en IEEE Xplore',
    texto: 'Uso avanzado de términos de búsqueda, operadores booleanos y descarga de papers científicos en la plataforma IEEE para ingeniería.',
    hora: '3:00 p. m. - 4:30 p. m.',
    lugar: 'Zoom',
    dicta: 'Pepito Peréz',
  },
  {
    id: 4,
    organiza: 'Biblioteca',
    tono: 'azul',
    fecha: '07 de julio, 2026',
    titulo: 'Gestión de Bibliografía con Mendeley',
    texto: 'Sincroniza tus referencias, organiza colecciones, crea grupos de colaboración y genera citas automáticas en tus documentos de texto.',
    hora: '2:00 p. m.',
    lugar: 'Salón 407A',
    dicta: 'Vivian Quintero',
  },
  {
    id: 5,
    organiza: 'DynaMedex',
    tono: 'morado',
    fecha: '11 de agosto, 2026',
    titulo: 'Búsqueda para Ciencias de la Salud (DynaMedex y Scopus)',
    texto: 'Taller especializado en la formulación de búsquedas médicas estructuradas con términos MeSH en bases de datos clínicas.',
    hora: '1:00 p. m.',
    lugar: 'Sala general',
    dicta: 'Pepito Peréz',
  },
];

/* En el Figma el acordeón trae texto de relleno: este contenido lo redactó Claude (pendiente de validar). */
const CONDICIONES_FORMACION: SeccionCondiciones[] = [
  {
    titulo: 'Asesorías personalizadas',
    puntos: [
      'Pueden agendarlas estudiantes, profesores, investigadores y colaboradores activos de la Universidad Icesi.',
      'Cada sesión dura hasta 45 minutos y puede ser presencial en la biblioteca o virtual por Teams.',
      'Si no puedes asistir, cancela con al menos 24 horas de anticipación para liberar el espacio.',
    ],
  },
  {
    titulo: 'Talleres grupales',
    puntos: [
      'Los solicitan profesores, semilleros o colectivos estudiantiles con al menos una semana de anticipación.',
      'El equipo acuerda contigo el tema, la fecha y si la sesión es en el aula, en la biblioteca o virtual.',
    ],
  },
  {
    titulo: 'Talleres abiertos',
    puntos: [
      'La inscripción es gratuita y se cierra cuando se completan los cupos.',
      'Los talleres de proveedores (Elsevier, IEEE, DynaMedex) los dicta personal de cada plataforma.',
      'Recibirás el enlace o el salón en tu correo institucional antes de la sesión.',
    ],
  },
];

/** Tarjeta del Figma ("Card · Asesorías" y "Card · Talleres"): sombra, ícono en cuadro gris y enlace al pie. */
function TarjetaFormacion({
  icono,
  titulo,
  texto,
  linea,
  activa = false,
  children,
}: {
  icono: string;
  titulo: string;
  texto: string;
  linea: string;
  activa?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`group relative flex flex-col items-start gap-7 bg-white p-6 md:p-8 drop-shadow-[0_2px_7.55px_rgba(0,0,0,0.12)] border-2 transition-colors ${
        activa ? 'border-brand-blue' : 'border-transparent hover:border-brand-blue/40'
      }`}
    >
      <span className="flex items-center justify-center bg-brand-border/20 p-4">
        <img src={icono} alt="" width={20} height={20} className="size-5" />
      </span>
      <div className={`flex w-full flex-col gap-4 transition-opacity ${activa ? 'opacity-100' : 'opacity-60 group-hover:opacity-100'}`}>
        <div className="flex flex-col gap-[11px]">
          <h3 className="text-lg font-bold leading-[1.3] text-black">{titulo}</h3>
          <span className={`block h-[1.5px] bg-black ${linea}`} aria-hidden="true" />
        </div>
        <p className="text-sm md:text-xs leading-[1.3] text-black">{texto}</p>
      </div>
      {children}
    </div>
  );
}

function PanelAsesoria({ onCerrar }: { onCerrar: () => void }) {
  const [paso, setPaso] = useState<1 | 2 | 3>(1);
  const [asesoraId, setAsesoraId] = useState(ASESORAS[0].id);
  const [dia, setDia] = useState<number | null>(null);
  const [hora, setHora] = useState<string | null>(null);
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [tema, setTema] = useState('');
  const dias = useState(() => proximosDiasHabiles())[0];
  const asesora = ASESORAS.find((a) => a.id === asesoraId)!;
  const fecha = (d: Date) => d.toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' });

  const confirmar = (e: FormEvent) => {
    e.preventDefault();
    if (dia !== null && hora) setPaso(3);
  };

  return (
    <section
      id="panel-asesoria"
      aria-labelledby="titulo-asesoria"
      className="flex flex-col gap-8 border-2 border-brand-blue bg-white p-6 md:p-10"
    >
      <div className="flex items-start gap-6">
        <div className="flex flex-1 flex-col gap-1.5 leading-[1.3]">
          <h3 id="titulo-asesoria" className="text-xl md:text-2xl font-bold text-black">
            {paso === 3 ? 'Tu asesoría quedó agendada' : 'Agenda tu asesoría personalizada'}
          </h3>
          <p className="text-sm text-brand-gray-400">
            {paso === 1 && 'Elige con quién quieres agendar. Verás su calendario de horarios.'}
            {paso === 2 && `Horarios disponibles de ${asesora.nombre}.`}
            {paso === 3 && `Te enviamos la confirmación a ${correo}.`}
          </p>
        </div>
        <button type="button" onClick={onCerrar} className="shrink-0 cursor-pointer text-base font-bold leading-[1.3] text-black hover:text-brand-blue">
          Cerrar <span aria-hidden="true">✕</span>
        </button>
      </div>

      {paso === 1 && (
        <fieldset className="flex flex-col gap-4">
          <legend className="mb-4 text-sm font-bold leading-[1.3] text-black">¿Con quién quieres agendar?</legend>
          <div className="flex flex-col gap-4 md:flex-row md:gap-6">
            {ASESORAS.map((a) => {
              const elegida = a.id === asesoraId;
              return (
                <label
                  key={a.id}
                  className={`flex flex-1 cursor-pointer items-center gap-4 px-5 py-4 transition-colors ${
                    elegida ? 'border-2 border-brand-blue bg-brand-light' : 'border border-brand-border bg-white hover:border-brand-gray-200'
                  }`}
                >
                  <span className={`flex size-12 shrink-0 items-center justify-center text-lg font-bold ${a.avatar}`} aria-hidden="true">
                    {a.inicial}
                  </span>
                  <span className="flex flex-1 flex-col gap-0.5 leading-[1.3]">
                    <span className="text-base font-bold text-black">{a.nombre}</span>
                    <span className="text-xs text-[#525252]">Asesora de formación</span>
                  </span>
                  <input
                    type="radio"
                    name="asesora"
                    value={a.id}
                    checked={elegida}
                    onChange={() => setAsesoraId(a.id)}
                    className="size-5 shrink-0 cursor-pointer accent-brand-blue"
                  />
                </label>
              );
            })}
          </div>
          <div className="pt-2">
            <button type="button" onClick={() => setPaso(2)} className={BOTON_NEGRO}>
              Ver horarios
            </button>
          </div>
        </fieldset>
      )}

      {paso === 2 && (
        <form onSubmit={confirmar} className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <p className="text-sm font-bold text-black">Elige el día</p>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {dias.map((d, i) => (
                <button
                  key={d.toISOString()}
                  type="button"
                  onClick={() => {
                    setDia(i);
                    setHora(null);
                  }}
                  aria-pressed={dia === i}
                  className={`min-w-[120px] shrink-0 border px-4 py-3 text-left text-sm first-letter:uppercase leading-[1.3] transition-colors ${
                    dia === i ? 'border-brand-blue bg-brand-blue text-white' : 'border-brand-border bg-white text-black hover:border-brand-blue'
                  }`}
                >
                  {fecha(d)}
                </button>
              ))}
            </div>
          </div>
          {dia !== null && (
            <div className="flex flex-col gap-3">
              <p className="text-sm font-bold text-black">Elige la hora</p>
              <div className="flex flex-wrap gap-2">
                {HORAS.map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setHora(h)}
                    aria-pressed={hora === h}
                    className={`h-10 border px-4 text-sm transition-colors ${
                      hora === h ? 'border-brand-blue bg-brand-blue text-white' : 'border-brand-border bg-white text-black hover:border-brand-blue'
                    }`}
                  >
                    {h}
                  </button>
                ))}
              </div>
            </div>
          )}
          {hora && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <Campo etiqueta="Nombre completo">
                <input required value={nombre} onChange={(e) => setNombre(e.target.value)} className={ENTRADA} placeholder="Tu nombre y apellido" />
              </Campo>
              <Campo etiqueta="Correo institucional">
                <input required type="email" value={correo} onChange={(e) => setCorreo(e.target.value)} className={ENTRADA} placeholder="nombre@icesi.edu.co" />
              </Campo>
              <Campo etiqueta="¿En qué te ayudamos?">
                <input value={tema} onChange={(e) => setTema(e.target.value)} className={ENTRADA} placeholder="Ej: búsqueda en Scopus para mi tesis" />
              </Campo>
            </div>
          )}
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => setPaso(1)} className="inline-flex h-11 items-center border border-black px-4 text-sm font-bold hover:bg-brand-light">
              Cambiar asesora
            </button>
            <button type="submit" disabled={!hora} className={`${BOTON_NEGRO} disabled:cursor-not-allowed disabled:opacity-40`}>
              Confirmar asesoría
            </button>
          </div>
        </form>
      )}

      {paso === 3 && dia !== null && (
        <div className="flex flex-col gap-4 bg-brand-light p-5 text-sm leading-[1.3] text-black">
          <p>
            <strong>{asesora.nombre}</strong> te espera el <strong>{fecha(dias[dia])}</strong> a las <strong>{hora}</strong>. Recibirás el
            enlace de Teams o el lugar de encuentro en tu correo.
          </p>
          <div>
            <button type="button" onClick={onCerrar} className={BOTON_NEGRO}>
              Listo
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

function TarjetaTaller({ taller, inscrito, onInscribir }: { taller: Taller; inscrito: boolean; onInscribir: () => void }) {
  const color = taller.tono === 'azul' ? 'text-brand-blue' : 'text-brand-purple';
  const lineas = [
    { icono: iconoHora, texto: taller.hora, etiqueta: 'Horario' },
    { icono: iconoLugar, texto: taller.lugar, etiqueta: 'Lugar' },
    { icono: iconoPersona, texto: taller.dicta, etiqueta: 'Dicta' },
  ];
  return (
    <article className="flex w-[300px] shrink-0 snap-start flex-col justify-between gap-10 bg-white p-6 md:w-[350px] md:p-8">
      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-5">
          <Chip tono={taller.tono}>{taller.organiza}</Chip>
          <p className={`flex-1 text-right text-sm leading-[1.3] ${color}`}>{taller.fecha}</p>
        </div>
        <div className="flex flex-col gap-[11px]">
          <h3 className="text-lg font-bold leading-[1.3] text-black">{taller.titulo}</h3>
          <span className={`block h-[1.5px] w-[124px] ${taller.tono === 'azul' ? 'bg-brand-blue' : 'bg-brand-purple'}`} aria-hidden="true" />
        </div>
        <p className="text-base leading-[1.3] text-brand-muted">{taller.texto}</p>
      </div>
      <div className="flex flex-col gap-[18px] border-t border-brand-muted pt-2">
        <ul className="flex flex-col gap-2">
          {lineas.map((l) => (
            <li key={l.etiqueta} className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center">
                <img src={l.icono} alt={l.etiqueta} width={16} height={16} className="size-4" />
              </span>
              <span className="text-sm font-bold leading-[1.3] text-black">{l.texto}</span>
            </li>
          ))}
        </ul>
        <button type="button" onClick={onInscribir} disabled={inscrito} className={`${BOTON_NEGRO} h-10 w-full text-base disabled:bg-brand-green disabled:text-black`}>
          {inscrito ? 'Ya estás inscrito' : 'Inscribirme al taller'}
        </button>
      </div>
    </article>
  );
}

export function FormacionAsesoria() {
  const [panelAbierto, setPanelAbierto] = useState(false);
  const [inscribiendo, setInscribiendo] = useState<Taller | null>(null);
  const [inscritos, setInscritos] = useState<number[]>([]);
  const carrusel = useRef<HTMLDivElement>(null);

  const desplazar = (sentido: 1 | -1) => carrusel.current?.scrollBy({ left: sentido * 401, behavior: 'smooth' });

  const inscribir = (e: FormEvent) => {
    e.preventDefault();
    if (inscribiendo) setInscritos((v) => [...v, inscribiendo.id]);
    setInscribiendo(null);
  };

  return (
    <div className="bg-white">
      <PageHeader
        title="Formación y asesoría"
        description="Desarrolla habilidades para encontrar, evaluar y usar la información de manera ética y eficiente."
        breadcrumbs={[BREADCRUMB_FORMACION, { label: 'Formación y asesoría' }]}
      />

      {/* Asesorías y talleres grupales */}
      <section className="py-10 md:py-12">
        <Columna className="flex flex-col gap-6 md:pt-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <TarjetaFormacion
              icono={iconoUsuario}
              titulo="Asesorías personalizadas"
              linea="w-[155px]"
              activa={panelAbierto}
              texto="Acompañamiento individual para el desarrollo de tus investigaciones. Te ayudamos con búsquedas avanzadas en bases de datos, organización de referencias (Zotero, Mendeley) y optimización de tu flujo de trabajo académico."
            >
              <button
                type="button"
                onClick={() => setPanelAbierto((v) => !v)}
                aria-expanded={panelAbierto}
                aria-controls="panel-asesoria"
                className="flex cursor-pointer items-center gap-1 px-1 text-base leading-[1.3] text-black after:absolute after:inset-0 hover:underline"
              >
                Agendar asesoría
                <img src={iconoFlechaAbajo} alt="" width={18} height={18} className={`size-[18px] transition-transform ${panelAbierto ? 'rotate-180' : ''}`} />
              </button>
            </TarjetaFormacion>
            <TarjetaFormacion
              icono={iconoGrupo}
              titulo="Talleres grupales"
              linea="w-[110px]"
              texto="Sesiones programadas dirigidas a grupos de estudio o clases completas. Exploramos temas específicos de interés académico solicitados por docentes o colectivos estudiantiles."
            >
              <a
                href={SOLICITUD_TALLER_GRUPAL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 px-1 text-base leading-[1.3] text-black after:absolute after:inset-0 hover:underline"
              >
                Solicitar taller grupal
                <img src={iconoEnlace} alt="" width={18} height={18} className="size-[18px]" />
                <span className="sr-only">(abre en otra pestaña)</span>
              </a>
            </TarjetaFormacion>
          </div>
          {panelAbierto && <PanelAsesoria onCerrar={() => setPanelAbierto(false)} />}
        </Columna>
      </section>

      {/* Próximas capacitaciones */}
      <section className="bg-brand-light py-10 md:py-12">
        <Columna className="flex flex-col gap-8">
          <div className="flex items-end justify-between gap-6">
            <div className="flex flex-col items-start gap-4">
              <Chip>Formación abierta</Chip>
              <h2 className="text-2xl md:text-[32px] font-bold leading-[1.25] text-brand-gray">Próximas capacitaciones y talleres</h2>
              <p className="text-base leading-6 text-brand-gray-400">Únete a nuestras sesiones grupales abiertas.</p>
            </div>
            <div className="hidden shrink-0 gap-2 md:flex">
              {([-1, 1] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => desplazar(s)}
                  aria-label={s === -1 ? 'Talleres anteriores' : 'Más talleres'}
                  className="flex size-10 cursor-pointer items-center justify-center border border-black bg-white hover:bg-black hover:[&>img]:invert"
                >
                  <img src={iconoFlechaAbajo} alt="" width={18} height={18} className={`size-[18px] ${s === -1 ? 'rotate-90' : '-rotate-90'}`} />
                </button>
              ))}
            </div>
          </div>
          <div
            ref={carrusel}
            tabIndex={0}
            aria-label="Talleres abiertos"
            role="region"
            className="-mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-2 md:mx-0 md:gap-[51px] md:px-0 [scrollbar-width:thin]"
          >
            {TALLERES.map((t) => (
              <Fragment key={t.id}>
                <TarjetaTaller taller={t} inscrito={inscritos.includes(t.id)} onInscribir={() => setInscribiendo(t)} />
              </Fragment>
            ))}
          </div>
        </Columna>
      </section>

      <div className="pt-12 md:pt-0" />
      <Condiciones secciones={CONDICIONES_FORMACION} />

      <Dialogo abierto={inscribiendo !== null} onCerrar={() => setInscribiendo(null)} titulo={inscribiendo?.titulo ?? ''} etiqueta="Inscripción al taller">
        <form onSubmit={inscribir} className="flex flex-col gap-4">
          <p className="text-sm leading-[1.3] text-brand-gray-400">
            {inscribiendo?.fecha} · {inscribiendo?.hora} · {inscribiendo?.lugar}
          </p>
          <Campo etiqueta="Nombre completo">
            <input required className={ENTRADA} placeholder="Tu nombre y apellido" />
          </Campo>
          <Campo etiqueta="Correo institucional">
            <input required type="email" className={ENTRADA} placeholder="nombre@icesi.edu.co" />
          </Campo>
          <button type="submit" className={BOTON_NEGRO}>
            Confirmar inscripción
          </button>
        </form>
      </Dialogo>
    </div>
  );
}

/* ───────────────────────────── Análisis de similitud ───────────────────────────── */

const PASOS_SIMILITUD: { titulo: string; texto: ReactNode }[] = [
  {
    titulo: 'Envía el documento',
    texto: (
      <>
        Envía tu documento en PDF o Word a{' '}
        <a href={`mailto:${CORREO_SEI}`} className="font-bold underline">
          {CORREO_SEI}
        </a>{' '}
        con tus datos de contacto. Si eres estudiante y tu profesor activó Turnitin en un curso de Samán o Intu, también puedes subirlo allí.
      </>
    ),
  },
  {
    titulo: 'Indica el tipo de revisión',
    texto:
      'En el mensaje, escribe si es una primera revisión (sin depósito: no queda en la base de datos de Turnitin y podrás corregir y volver a enviarlo) o una revisión final (queda guardado en la base de datos).',
  },
  {
    titulo: 'Análisis de similitud',
    texto: 'El equipo de Servicios Especializados de Información (SEI) analiza tu documento y genera el reporte con el porcentaje de coincidencias.',
  },
  {
    titulo: 'Respuesta del equipo',
    texto:
      'Te enviamos el reporte por correo. Atendemos las solicitudes en orden de llegada y suele ser un proceso rápido. Si lo necesitas, puedes pedir acompañamiento para interpretarlo.',
  },
];

/* En el Figma el acordeón trae texto de relleno: este contenido lo redactó Claude (pendiente de validar). */
const CONDICIONES_SIMILITUD: SeccionCondiciones[] = [
  {
    titulo: 'Quién puede usarlo',
    puntos: [
      'Estudiantes, profesores, investigadores y colaboradores activos de la Universidad Icesi.',
      'Envía la solicitud desde tu correo institucional para que podamos verificar tu vínculo.',
    ],
  },
  {
    titulo: 'Documentos',
    puntos: [
      'Se reciben archivos en PDF o Word, con el texto seleccionable (no imágenes escaneadas).',
      'Envía un documento por solicitud e indica si es primera revisión o revisión final.',
    ],
  },
  {
    titulo: 'Uso del reporte',
    puntos: [
      'El porcentaje de coincidencias es una guía: revísalo junto con tus citas, no es un dictamen de plagio.',
      'La revisión final queda guardada en la base de datos de Turnitin y no se puede retirar.',
    ],
  },
];

export function AnalisisSimilitud() {
  return (
    <div className="bg-white">
      <PageHeader
        title="Análisis de similitud"
        description="Servicio de revisión de similitud de textos para apoyar la integridad académica y el correcto uso de citas."
        breadcrumbs={[BREADCRUMB_FORMACION, { label: 'Análisis de similitud' }]}
      />

      <section className="py-12 md:py-20">
        <ColumnaAngosta className="flex flex-col gap-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,766px)] md:gap-16">
            <img
              src={ilustracionSimilitud}
              alt="Revisa la originalidad de tus trabajos antes de entregarlos."
              width={338}
              height={571}
              className="mx-auto w-[220px] self-start md:mx-0 md:w-full md:max-w-[338px]"
            />
            <div className="flex flex-col gap-11">
              <div className="flex flex-col gap-[17px] leading-[1.3] text-brand-gray">
                <h2 className="text-2xl md:text-[32px] font-bold">¿En qué consiste el servicio?</h2>
                <p className="text-base md:text-sm">
                  Servicio que ayuda a la comunidad académica a comparar un documento con fuentes digitales para detectar coincidencias y fortalecer la
                  citación. Pueden usarlo estudiantes, profesores, investigadores y colaboradores activos de la Universidad.
                </p>
              </div>
              <h2 className="text-2xl md:text-[32px] font-bold leading-[1.3] text-brand-gray">¿Cómo funciona?</h2>
              <ol className="relative flex flex-col gap-8">
                <span className="absolute bottom-2 left-[6px] top-2 w-px bg-brand-blue/40" aria-hidden="true" />
                {PASOS_SIMILITUD.map((p) => (
                  <li key={p.titulo} className="relative flex items-start gap-[21px]">
                    <img src={puntoRuta} alt="" width={25} height={25} className="relative -m-1.5 size-[25px] shrink-0" />
                    <div className="flex flex-1 flex-col gap-1 text-base md:text-sm leading-[1.3]">
                      <h3 className="font-bold text-black">{p.titulo}</h3>
                      <p className="text-brand-gray-400">{p.texto}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="flex flex-col gap-6 md:flex-row md:gap-11">
            <div className="flex flex-1 flex-col justify-center gap-4 bg-brand-blue p-6 md:p-8 text-white">
              <h2 className="text-2xl font-bold leading-[1.3]">Solicita tu revisión</h2>
              <div className="flex flex-col gap-2 text-sm leading-[1.3]">
                <p>Envía tu documento al correo institucional indicando el tipo de revisión. Respondemos en orden de llegada.</p>
                <p>
                  Puedes encontrarnos de <strong>lunes a viernes de 8:00 a. m. a 9:00 p. m.</strong> o llamarnos al{' '}
                  <strong>(602) 555 2334, ext. 4201 y 4163</strong>.
                </p>
              </div>
              <div>
                <a
                  href={`mailto:${CORREO_SEI}?subject=${encodeURIComponent('Solicitud de análisis de similitud (primera revisión o revisión final)')}`}
                  className={BOTON_NEGRO}
                >
                  Enviar al correo
                </a>
              </div>
            </div>
            <div className="flex flex-1 flex-col items-start gap-4 bg-brand-light p-6 md:p-8">
              <h2 className="text-2xl font-bold text-black">¿Eres profesor?</h2>
              <p className="text-sm text-brand-gray-400">
                Escribe a{' '}
                <a href={`mailto:${CORREO_SEI}`} className="font-bold">
                  {CORREO_SEI}
                </a>{' '}
                con el nombre y el código del curso, y tu nombre y número de documento. El equipo gestiona la activación con Icesi virtual para que te
                inscriban y tengas acceso.
              </p>
              <p className="text-sm text-brand-gray-400">
                Con Turnitin activo en tu curso de Samán o Intu, tus estudiantes pueden revisar sus trabajos directamente desde allí.
              </p>
              <a href={`mailto:${CORREO_SEI}?subject=${encodeURIComponent('Activación de Turnitin en mi curso')}`} className={BOTON_NEGRO}>
                Solicitar activación
              </a>
            </div>
          </div>
        </ColumnaAngosta>
      </section>

      <Condiciones secciones={CONDICIONES_SIMILITUD} />
    </div>
  );
}

/* ───────────────────────────── Vigilancia estratégica ───────────────────────────── */

/* En el Figma el acordeón trae texto de relleno: este contenido lo redactó Claude (pendiente de validar). */
const CONDICIONES_VIGILANCIA: SeccionCondiciones[] = [
  {
    titulo: 'Quién puede solicitarlo',
    puntos: [
      'Profesores, investigadores, grupos y semilleros de investigación de la Universidad Icesi.',
      'La solicitud se hace con el correo institucional de quien lidera el proyecto.',
    ],
  },
  {
    titulo: 'Alcance y tiempos',
    puntos: [
      'El equipo revisa cada solicitud y te confirma si es posible atenderla antes de empezar.',
      'El tiempo de entrega se acuerda contigo según el alcance del reporte.',
    ],
  },
  {
    titulo: 'Uso de los reportes',
    puntos: [
      'Los reportes son para uso académico e institucional y citan las fuentes consultadas.',
      'Si publicas resultados basados en el reporte, menciona el servicio de Vigilancia estratégica de la Biblioteca.',
    ],
  },
];

const ENTRADA_AZUL =
  'w-full border-[0.5px] border-brand-gray-200 bg-white p-2 text-sm md:text-xs leading-[1.3] text-black placeholder:text-brand-gray-200 focus:border-black focus:outline-none';

export function VigilanciaEstrategica() {
  const [enviada, setEnviada] = useState(false);

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    setEnviada(true);
  };

  return (
    <div className="bg-white">
      <PageHeader
        title="Vigilancia estratégica"
        description="Analizamos tendencias y producimos inteligencia investigativa para fortalecer la toma de decisiones académicas."
        breadcrumbs={[BREADCRUMB_FORMACION, { label: 'Vigilancia estratégica' }]}
      />

      <section className="py-12 md:py-20">
        <ColumnaAngosta className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,678px)_minmax(0,460px)] lg:gap-[77px]">
          <div className="flex flex-col gap-10">
            <div className="flex flex-col items-start gap-4">
              <span className="bg-[#e5e5fc] px-3 py-1.5 text-xs font-bold text-brand-blue">Dirigido a profesores e investigadores</span>
              <div className="flex flex-col gap-[17px] leading-[1.3] text-black">
                <h2 className="text-2xl md:text-[32px] font-bold">¿En qué consiste el servicio?</h2>
                <p className="text-base">
                  Monitoreamos fuentes académicas y científicas y te entregamos reportes con los hallazgos más relevantes para tu investigación.
                </p>
              </div>
            </div>
            <figure className="flex flex-col gap-7">
              <a href={PORTAFOLIO_VIGILANCIA} target="_blank" rel="noreferrer" className="group block overflow-hidden">
                <img
                  src={portafolioVigilancia}
                  alt="Portada del portafolio de Vigilancia estratégica: Transformamos información en oportunidades estratégicas"
                  width={678}
                  height={381}
                  className="aspect-[678/381] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="sr-only">(abre el portafolio en otra pestaña)</span>
              </a>
              <figcaption className="text-sm text-brand-gray-400">
                Portafolio de Vigilancia estratégica. Pasa las páginas para ver qué podemos hacer por tu investigación.
              </figcaption>
            </figure>
          </div>

          <div className="flex flex-col gap-8 self-start bg-brand-blue p-6 md:p-8 text-white">
            <h2 className="text-2xl font-bold leading-[1.3]">Solicita tu reporte estratégico</h2>
            {enviada ? (
              <div className="flex flex-col gap-4 text-base leading-[1.3]">
                <p>¡Recibimos tu solicitud! El equipo la revisará y te escribirá a tu correo institucional para acordar el alcance y los tiempos.</p>
                <div>
                  <button type="button" onClick={() => setEnviada(false)} className={BOTON_NEGRO}>
                    Enviar otra solicitud
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={enviar} className="flex flex-col gap-8">
                <p className="text-base leading-[1.3]">
                  Cuéntanos qué necesitas. El tiempo de entrega depende del alcance: el equipo revisa tu solicitud, te confirma si es posible atenderla y
                  acuerda contigo los tiempos.
                </p>
                {[
                  { id: 've-nombre', etiqueta: 'Nombre completo', placeholder: 'Tu nombre y apellido', tipo: 'text' },
                  { id: 've-correo', etiqueta: 'Correo institucional', placeholder: 'nombre@icesi.edu.co', tipo: 'email' },
                  { id: 've-facultad', etiqueta: 'Facultad o semillero', placeholder: 'Ej: Facultad de Ingeniería · Semillero de energía', tipo: 'text' },
                ].map((c) => (
                  <div key={c.id} className="flex flex-col gap-4">
                    <label htmlFor={c.id} className="text-sm leading-[1.3]">
                      {c.etiqueta}
                    </label>
                    <input id={c.id} type={c.tipo} required className={ENTRADA_AZUL} placeholder={c.placeholder} />
                  </div>
                ))}
                <div className="flex flex-col gap-4">
                  <label htmlFor="ve-tema" className="text-sm leading-[1.3]">
                    ¿Qué quieres monitorear?
                  </label>
                  <textarea
                    id="ve-tema"
                    required
                    rows={3}
                    className={`${ENTRADA_AZUL} resize-y`}
                    placeholder="Ej: Tendencias en baterías de litio para almacenamiento de energía"
                  />
                </div>
                <div>
                  <button type="submit" className={BOTON_NEGRO}>
                    Enviar solicitud
                  </button>
                </div>
              </form>
            )}
            <p className="text-xs">
              ¿Dudas?{' '}
              <a href={`mailto:${CORREO_SEI}`} className="underline-offset-2 hover:underline">
                {CORREO_SEI}
              </a>{' '}
              ·{' '}
              <a href="tel:+576025552334" className="underline-offset-2 hover:underline">
                (602) 555 2334, ext. 4161
              </a>
            </p>
          </div>
        </ColumnaAngosta>
      </section>

      <Condiciones secciones={CONDICIONES_VIGILANCIA} />
    </div>
  );
}
