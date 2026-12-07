import ilustracionTerritorio from '../assets/territorio/territorio.svg';
import { Info, Newspaper, HelpCircle, Mail, Phone, Globe, ArrowRight, ChevronDown, Send, Calendar, BookOpen, Cpu, Compass, GraduationCap, MapPin, Plus, Minus, Check } from 'lucide-react';
import { PageHeader, WireframeCard, HubHighlights } from '../components/UI';
import { etiquetaDePilar, ELEMENTOS } from '../constants/territorio';
import { OPEN_HOURS } from '../constants/agenda';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import teamDirectorImg from '../assets/images/team_library_director_1796139252815.jpg';
import teamResearchImg from '../assets/images/team_library_research_1796139252900.jpg';
import teamCultureImg from '../assets/images/team_library_culture_1796139254347.jpg';
import teamTechImg from '../assets/images/team_library_tech_1796139253678.jpg';
import teamServicesImg from '../assets/images/team_library_services_1796139254683.jpg';

export function SobreBiblioteca() {
  const links = [
    { title: 'Quiénes somos', description: 'Conoce nuestro equipo, misión y visión institucional.', path: '/quienes-somos', icon: <Info /> },
    { title: 'Noticias y novedades', description: 'Mantente al día con las últimas actualizaciones y novedades.', path: '/noticias-y-novedades', icon: <Newspaper /> },
    { title: 'Agenda de eventos', description: 'Consulta el calendario de talleres, clubes de lectura y exposiciones.', path: '/agenda', icon: <Calendar /> },
    { title: 'Preguntas frecuentes', description: 'Resuelve tus dudas sobre servicios y recursos.', path: '/preguntas-frecuentes', icon: <HelpCircle /> },
    { title: 'Contacto', description: 'Canales de atención y ubicación de la biblioteca.', path: '/contacto', icon: <Mail /> },
  ];

  return (
    <div>
      <PageHeader 
        title="La biblioteca" 
        description="Información institucional, noticias, agenda de eventos y canales de atención para toda la comunidad universitaria."
        breadcrumbs={[{ label: 'La biblioteca' }]}
      />

      <HubHighlights popular={{ title: 'Agenda de eventos', note: 'Talleres, clubes de lectura y exposiciones de este mes.', path: '/agenda' }} pillar="cultura" />
      
      <section className="wireframe-section">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {links.map((link) => (
            <div key={link.path}>
              <WireframeCard {...link} />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-brand-light py-20 border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-black text-brand-gray mb-6 tracking-tight">Nuestra misión</h2>
              <p className="text-gray-500 leading-relaxed mb-8">
                Contribuir a la formación integral de la comunidad universitaria y al desarrollo de la investigación, mediante la gestión de recursos de información y la prestación de servicios innovadores que faciliten el aprendizaje y la generación de conocimiento.
              </p>
              <Link to="/quienes-somos" className="bg-black text-white hover:bg-neutral-800 font-bold px-6 py-3 rounded-lg text-sm inline-block transition-colors">
                Conoce más sobre nosotros
              </Link>
            </div>
            <img src={ilustracionTerritorio} alt="" aria-hidden="true" className="w-full max-w-md mx-auto opacity-40" />
          </div>
        </div>
      </section>
    </div>
  );
}

export const LaBiblioteca = SobreBiblioteca;

export function PreguntasFrecuentes() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { q: '¿Cómo puedo renovar mis libros en línea?', a: 'Ingresa a la sección "Yo soy", selecciona tu perfil y entra a "Mi Cuenta". Allí podrás ver tus préstamos vigentes y renovarlos si no tienen reserva.' },
    { q: '¿Cuántos libros puedo llevar en préstamo?', a: 'Los estudiantes de pregrado pueden llevar hasta 10 libros de la colección general por un periodo de 15 días.' },
    { q: '¿Cómo accedo a las bases de datos desde fuera de la universidad?', a: 'Debes ingresar a través del sitio web de la biblioteca con tu usuario y contraseña institucional de Icesi.' },
    { q: '¿Qué debo hacer si pierdo un libro?', a: 'Debes informar inmediatamente al punto de circulación y préstamo. Se te indicará el proceso para la reposición del material.' },
    { q: '¿Cómo reservo una sala de estudio?', a: 'Puedes hacerlo a través de nuestra plataforma de reservas en línea o directamente en el punto de atención de la biblioteca.' },
  ];

  return (
    <div>
      <PageHeader 
        title="Preguntas frecuentes" 
        description="Encuentra respuestas rápidas a las inquietudes más comunes sobre el uso de la biblioteca."
        breadcrumbs={[{ label: 'La biblioteca', path: '/la-biblioteca' }, { label: 'Preguntas frecuentes' }]}
      />
      
      <section className="wireframe-section">
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-brand-border">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-brand-light transition-colors"
              >
                <span className="font-bold text-brand-gray">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-brand-blue transition-transform ${openIndex === i ? 'rotate-180' : ''}`} />
              </button>
              {openIndex === i && (
                <div className="p-6 pt-0 text-sm text-gray-500 leading-relaxed border-t border-brand-border bg-brand-light/50">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
        
        <div className="mt-20 bg-brand-blue p-12 text-white text-center rounded-sm">
          <h3 className="text-2xl font-bold mb-4">¿No encontraste la respuesta?</h3>
          <p className="text-white/80 mb-8">Estamos aquí para ayudarte. Contáctanos a través de nuestros canales oficiales.</p>
          <Link to="/contacto" className="bg-brand-yellow text-brand-gray px-8 py-3 font-bold hover:opacity-90 transition-all">
            Contactar soporte
          </Link>
        </div>
      </section>
    </div>
  );
}

const PROMISES = [
  { title: 'Te respondemos en 2 días hábiles', text: 'Escríbenos por correo o por el chat. Si la pregunta es difícil, te decimos cuándo tendrás la respuesta.', cta: 'Escríbenos', path: '/contacto' },
  { title: 'Si no lo tenemos, lo conseguimos', text: 'Pedimos el libro o el artículo a otra biblioteca de la red, sin costo para ti.', cta: 'Préstamo interbibliotecario', path: '/prestamo-interbibliotecario' },
  { title: 'Te enseñamos a buscar', text: 'No solo te damos el resultado: en 30 minutos aprendes a encontrarlo tú.', cta: 'Agenda una asesoría', path: '/formacion-y-asesoria' },
];

export function QuienesSomos() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [openMember, setOpenMember] = useState<string | null>('clara-salazar');
  const [activeNeed, setActiveNeed] = useState<string>('todos');

  const pillars = [
    {
      number: '01',
      title: 'Conocimiento',
      elementLabel: etiquetaDePilar('investigacion'),
      barClass: 'bg-aire',
      textClass: 'text-aire-ink',
      path: '/recursos-de-informacion',
      cta: 'Explorar recursos',
      description:
        'Impulsamos el rigor académico mediante colecciones especializadas, datos de investigación abiertos y herramientas de descubrimiento científico.',
      focus: 'Piso 3 · Bases de datos, partituras, revistas y Salas de video',
    },
    {
      number: '02',
      title: 'Creatividad',
      elementLabel: etiquetaDePilar('creatividad'),
      barClass: 'bg-agua',
      textClass: 'text-agua',
      path: '/servicios',
      cta: 'Explorar espacios',
      description:
        'Diseñamos ambientes flexibles, laboratorios de experimentación y préstamo de tecnología para prototipar ideas y aprender haciendo.',
      focus: 'Piso 2 · Salas de estudio, portátiles, Sala General y Lab United Way',
    },
    {
      number: '03',
      title: 'Cultura',
      elementLabel: etiquetaDePilar('cultura'),
      barClass: 'bg-tierra',
      textClass: 'text-tierra-ink',
      path: '/cultura-y-creatividad',
      cta: 'Ver clubes y agenda',
      description:
        'Promovemos la lectura plural, las artes, la memoria regional y los clubes de diálogo como punto de encuentro vivo del campus.',
      focus: 'Piso 1 · Sala Oasis, Sala Patrimonial y Hall de biblioteca',
    },
  ];

  const axes = [
    {
      number: '01',
      title: 'Tecnologías',
      icon: <Cpu className="w-5 h-5" />,
      description:
        'Integramos descubridores académicos, repositorios digitales, analítica de información y préstamo de hardware para potenciar la vida universitaria.',
    },
    {
      number: '02',
      title: 'Lecturas',
      icon: <BookOpen className="w-5 h-5" />,
      description:
        'Acompañamos la lectura crítica, literaria y multimodal en formatos impresos, digitales y sonoros para fortalecer la formación integral.',
    },
    {
      number: '03',
      title: 'Investigación',
      icon: <Compass className="w-5 h-5" />,
      description:
        'Respaldamos el ciclo completo de producción científica: búsqueda sistemática, gestión bibliográfica, visibilidad de autores y datos FAIR.',
    },
    {
      number: '04',
      title: 'Pedagogías',
      icon: <GraduationCap className="w-5 h-5" />,
      description:
        'Co-diseñamos experiencias formativas, talleres y asesorías con docentes y estudiantes para desarrollar competencias informacionales.',
    },
  ];

  const teamMembers = [
    {
      id: 'clara-salazar',
      name: 'Clara Inés Salazar',
      initials: 'CS',
      role: 'Directora de Biblioteca',
      area: 'Dirección Estratégica',
      needLabel: 'Alianzas y dirección',
      pillar: 'Conocimiento · Creatividad · Cultura',
      axis: 'Investigación y Pedagogías',
      email: 'csalazar@icesi.edu.co',
      ext: 'Ext. 4101',
      office: 'Piso 1 · Oficinas administrativas de biblioteca',
      photo: teamDirectorImg,
      accentBar: 'bg-fuego',
      bio: 'Lidera la visión estratégica de la biblioteca como territorio de saberes, articulando docencia, investigación y proyección cultural.',
      helps: [
        'Alianzas institucionales y proyectos entre facultades',
        'Propuestas estratégicas para nuevos espacios y colecciones',
      ],
    },
    {
      id: 'andres-villalobos',
      name: 'Andrés Felipe Villalobos',
      initials: 'AV',
      role: 'Coordinador de Investigación y Datos',
      area: 'Apoyo a la Investigación',
      needLabel: 'Tesis, datos y bases científicas',
      pillar: 'Conocimiento',
      axis: 'Investigación y Tecnologías',
      email: 'avillalobos@icesi.edu.co',
      ext: 'Ext. 4114',
      office: 'Piso 3 · Puestos de atención de bases de datos',
      photo: teamResearchImg,
      accentBar: 'bg-aire',
      bio: 'Acompaña a grupos de investigación en vigilancia estratégica, métricas científicas, repositorio institucional y gestión de datos FAIR.',
      helps: [
        'Asesoría en búsquedas sistemáticas y normas APA',
        'Publicación de tesis y datasets en Datover',
      ],
    },
    {
      id: 'mariana-castaneda',
      name: 'Mariana Castañeda',
      initials: 'MC',
      role: 'Coordinadora de Cultura y Lecturas',
      area: 'Extensión Cultural',
      needLabel: 'Clubes, cine y exposiciones',
      pillar: 'Cultura',
      axis: 'Lecturas y Pedagogías',
      email: 'mcastaneda@icesi.edu.co',
      ext: 'Ext. 4128',
      office: 'Piso 1 · Hall de biblioteca',
      photo: teamCultureImg,
      accentBar: 'bg-tierra',
      bio: 'Diseña la programación de exposiciones, cineforos y clubes permanentes de lectura, textiles y creación comunitaria.',
      helps: [
        'Inscripción o creación de clubes y talleres abiertos',
        'Reserva del Hall de biblioteca para muestras culturales',
      ],
    },
    {
      id: 'sebastian-mosquera',
      name: 'Sebastián Mosquera',
      initials: 'SM',
      role: 'Líder de Tecnologías y Pedagogías Digitales',
      area: 'Innovación y Aprendizaje',
      needLabel: 'Salas, equipos y talleres',
      pillar: 'Creatividad',
      axis: 'Tecnologías y Pedagogías',
      email: 'smosquera@icesi.edu.co',
      ext: 'Ext. 4132',
      office: 'Piso 2 · Laboratorio United Way',
      photo: teamTechImg,
      accentBar: 'bg-agua',
      bio: 'Coordina talleres de alfabetización informacional, herramientas de descubrimiento, laboratorios creativos y recursos móviles.',
      helps: [
        'Talleres de Zotero, análisis de similitud y bases de datos',
        'Actividades en el Laboratorio United Way y Sala General',
      ],
    },
    {
      id: 'laura-montoya',
      name: 'Laura Cristina Montoya',
      initials: 'LM',
      role: 'Coordinadora de Servicios y Colecciones',
      area: 'Atención y Circulación',
      needLabel: 'Préstamos y convenios',
      pillar: 'Conocimiento y Cultura',
      axis: 'Lecturas e Investigación',
      email: 'lmontoya@icesi.edu.co',
      ext: 'Ext. 4108',
      office: 'Piso 2 · Puesto de préstamo y devolución',
      photo: teamServicesImg,
      accentBar: 'bg-brand-blue',
      bio: 'Gestiona el acceso a colecciones físicas y digitales, convenios interbibliotecarios y la experiencia diaria de préstamo y salas.',
      helps: [
        'Préstamo de libros, portátiles, diademas y salas',
        'Cartas para convenios RUAV, Alianza 4U y bibliotecas aliadas',
      ],
    },
  ];

  const current = teamMembers.find((m) => m.id === openMember);
  const hoursPerWeek = Object.values(OPEN_HOURS).reduce((t, h) => t + (h ? h[1] - h[0] : 0), 0);

  const handleSelectNeed = (memberId: string | 'todos') => {
    setActiveNeed(memberId);
    if (memberId !== 'todos') {
      setOpenMember(memberId);
    }
  };

  return (
    <div>
      <PageHeader 
        title="Quiénes somos" 
        description="Conoce a las personas detrás de la biblioteca y cómo trabajamos."
        breadcrumbs={[{ label: 'La biblioteca', path: '/la-biblioteca' }, { label: 'Quiénes somos' }]}
      />
      
      <section className="wireframe-section space-y-20">
        {/* Apertura institucional compacta */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center border-b border-brand-border pb-16">
          <div className="lg:col-span-7 space-y-4">
            <p className="eyebrow text-brand-muted">Identidad institucional</p>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-gray tracking-tight leading-tight text-balance">
              Un territorio vivo para aprender, crear y encontrarnos
            </h2>
            <p className="text-base text-brand-gray/80 leading-relaxed max-w-2xl">
              La Biblioteca de la Universidad Icesi articula colecciones científicas, tecnología, espacios colaborativos y agenda cultural para acompañar cada etapa de la vida académica e investigativa de nuestra comunidad.
            </p>
          </div>
          <div className="lg:col-span-5 flex items-center gap-6">
            <img src={ilustracionTerritorio} alt="" aria-hidden="true" className="w-32 md:w-40 shrink-0" />
            <ul className="space-y-3">
              {(['aire', 'agua', 'tierra'] as const).map((k) => (
                <li key={k} className="flex items-center gap-3">
                  <img src={ELEMENTOS[k].symbol} alt="" aria-hidden="true" className="w-6 h-6" />
                  <span>
                    <span className="block font-bold text-brand-gray">{ELEMENTOS[k].pillar}</span>
                    <span className="block text-sm text-brand-muted">Piso {ELEMENTOS[k].piso} · {ELEMENTOS[k].label}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Cifras: salen de datos reales del sitio */}
        <div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-brand-border border border-brand-border">
            {[
              { n: String(hoursPerWeek), l: 'horas abiertas a la semana' },
              { n: '100+', l: 'bases de datos suscritas y abiertas' },
              { n: '12', l: 'bibliotecas aliadas en convenio' },
              { n: '5', l: 'clubes gratuitos cada semana' },
            ].map((c) => (
              <div key={c.l} className="bg-white p-6">
                <span className="block text-4xl font-bold text-brand-gray tabular-nums">{c.n}</span>
                <span className="block text-sm text-gray-600 mt-1">{c.l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Equipo: filtro rápido por necesidad + tarjetas interactivas */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6">
            <div>
              <p className="eyebrow text-brand-muted mb-2">Equipo humano</p>
              <h2 className="text-3xl md:text-4xl font-bold text-brand-gray tracking-tight text-balance">
                Conoce al equipo de la Biblioteca
              </h2>
              <p className="text-sm text-brand-gray/75 mt-2 max-w-2xl leading-relaxed">
                Elige lo que necesitas o toca cualquier perfil para ver su correo, piso de atención y cómo puede ayudarte.
              </p>
            </div>
          </div>

          {/* Filtro por necesidad: "¿A quién le escribo según lo que necesito?" */}
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-muted mb-2.5">
              ¿A quién acudir según lo que necesitas?
            </p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar equipo por necesidad">
              <button
                type="button"
                aria-pressed={activeNeed === 'todos'}
                onClick={() => handleSelectNeed('todos')}
                className={`h-9 px-3.5 text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
                  activeNeed === 'todos'
                    ? 'bg-black text-white border-black'
                    : 'bg-white text-brand-gray border-brand-border hover:border-black'
                }`}
              >
                Todo el equipo
              </button>
              {teamMembers.map((m) => {
                const on = activeNeed === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => handleSelectNeed(m.id)}
                    className={`h-9 px-3.5 text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
                      on
                        ? 'bg-black text-white border-black'
                        : 'bg-white text-brand-gray border-brand-border hover:border-black'
                    }`}
                  >
                    {m.needLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {teamMembers.map((member) => {
              const on = openMember === member.id;
              const dimmed = activeNeed !== 'todos' && activeNeed !== member.id;
              return (
                <button
                  key={member.id}
                  type="button"
                  aria-expanded={on}
                  aria-controls="team-detail"
                  onClick={() => {
                    setActiveNeed('todos');
                    setOpenMember(on ? null : member.id);
                  }}
                  className={`group flex flex-col text-left bg-white border transition-all cursor-pointer ${
                    on
                      ? 'border-black ring-1 ring-black'
                      : 'border-brand-border hover:border-brand-gray'
                  } ${dimmed ? 'opacity-50 hover:opacity-100' : ''}`}
                >
                  <span className={`block h-1 w-full ${member.accentBar}`} aria-hidden="true" />
                  <span className="block w-full aspect-square overflow-hidden bg-brand-light">
                    {!failedImages[member.id] ? (
                      <img
                        src={member.photo}
                        alt=""
                        onError={() => setFailedImages((prev) => ({ ...prev, [member.id]: true }))}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <span className="w-full h-full flex items-center justify-center bg-brand-gray text-white text-3xl font-bold">{member.initials}</span>
                    )}
                  </span>
                  <span className="flex-1 flex flex-col justify-between p-4 w-full">
                    <span>
                      <span className="block font-bold text-brand-gray leading-snug">{member.name}</span>
                      <span className="block text-xs sm:text-sm text-gray-600 leading-snug mt-0.5">{member.role}</span>
                    </span>
                    <span className="mt-3 pt-2.5 border-t border-brand-border/70 flex items-center justify-between text-xs font-bold text-brand-blue">
                      <span>{on ? 'Ficha abierta' : 'Ver contacto'}</span>
                      {on ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {current && (
              <motion.div
                key={current.id}
                id="team-detail"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="relative mt-4 border border-black bg-brand-light p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-6"
              >
                <span className={`absolute top-0 inset-x-0 h-1 ${current.accentBar}`} aria-hidden="true" />
                <div className="md:col-span-7 space-y-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-blue">{current.area} · {current.pillar}</span>
                    <h3 className="text-2xl font-bold text-brand-gray mt-0.5">{current.name}</h3>
                    <p className="text-sm font-medium text-brand-muted">{current.role}</p>
                  </div>
                  <p className="text-sm md:text-base text-gray-700 leading-relaxed">{current.bio}</p>
                  <div className="pt-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-gray mb-2">¿En qué te puedo ayudar?</p>
                    <ul className="space-y-1.5">
                      {current.helps.map((help) => (
                        <li key={help} className="flex items-start gap-2 text-sm text-brand-gray">
                          <Check className="w-4 h-4 text-tierra-ink shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{help}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="md:col-span-5 bg-white border border-brand-border p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-3 text-sm text-brand-gray">
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-muted">Contacto directo</p>
                    <p className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                      <span>{current.office} · {current.ext}</span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-brand-blue shrink-0" />
                      <a href={`mailto:${current.email}`} className="text-brand-blue font-bold hover:underline break-all">
                        {current.email}
                      </a>
                    </p>
                  </div>
                  <Link
                    to="/contacto"
                    className="inline-flex items-center justify-center gap-1.5 h-10 px-4 bg-black text-white text-sm font-bold hover:bg-brand-blue transition-colors"
                  >
                    Pregúntale a {current.name.split(' ')[0]} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Pilares (uno por piso, enlazados a su sección) + ejes transversales */}
        <div className="space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-brand-border pb-6">
            <div>
              <p className="eyebrow text-brand-muted mb-2">Modelo de biblioteca</p>
              <h2 className="text-3xl md:text-4xl font-bold text-brand-gray tracking-tight text-balance">
                Tres pilares, un piso cada uno
              </h2>
            </div>
            <p className="text-sm text-brand-gray/75 max-w-md leading-relaxed">
              Cada pilar vive en un piso del Edificio L. Cuatro ejes los atraviesan a todos: tecnologías, lecturas, investigación y pedagogías.
            </p>
          </div>

          {/* 3 Pilares clicables */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((pillar) => (
              <Link
                key={pillar.number}
                to={pillar.path}
                className="group relative bg-white border border-brand-border hover:border-brand-gray p-8 flex flex-col justify-between gap-6 transition-colors"
              >
                <span className={`absolute top-0 inset-x-0 h-1 ${pillar.barClass}`} aria-hidden="true" />
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className={`font-bold ${pillar.textClass}`}>{pillar.elementLabel}</span>
                    <span className="font-mono font-bold text-brand-muted tabular-nums">{pillar.number}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-brand-gray group-hover:text-brand-blue transition-colors">{pillar.title}</h3>
                  <p className="text-sm text-brand-gray/80 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-brand-border space-y-2">
                  <p className="text-xs font-medium text-brand-muted">
                    {pillar.focus}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm font-bold text-brand-blue group-hover:gap-2 transition-all">
                    {pillar.cta} <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Los 4 ejes atraviesan los tres pilares: una sola fila, sin caja aparte */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6 border-t border-brand-border pt-8">
            {axes.map((axis) => (
              <div key={axis.number} className="flex gap-3">
                <span className="text-brand-blue shrink-0 mt-0.5">{axis.icon}</span>
                <div>
                  <h3 className="font-bold text-brand-gray">{axis.title}</h3>
                  <p className="text-sm text-brand-gray/75 leading-relaxed">{axis.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cómo trabajamos: promesas concretas en vez de valores genéricos */}
        <div>
          <p className="eyebrow text-brand-muted mb-2">Cómo trabajamos</p>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-gray tracking-tight mb-8">Lo que te prometemos</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PROMISES.map((pr) => (
              <Link key={pr.title} to={pr.path} className="group border border-brand-border p-6 hover:border-brand-gray transition-colors">
                <h3 className="text-lg font-bold text-brand-gray group-hover:text-brand-blue transition-colors">{pr.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed mt-2">{pr.text}</p>
                <span className="inline-flex items-center gap-1 text-sm font-bold text-brand-blue mt-4">{pr.cta} <ArrowRight className="w-4 h-4" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function NoticiasNovedades() {
  const news = [
    { title: 'Nuevas bases de datos especializadas en medicina', date: 'Mayo 02, 2026', category: 'Recursos', desc: 'Ampliamos nuestra colección digital para la Facultad de Ciencias de la Salud con 5 nuevos recursos de suscripción.' },
    { title: 'Exposición fotográfica: Caminos del Valle', date: 'Abril 28, 2026', category: 'Cultura', desc: 'Visita el hall de la biblioteca y conoce la muestra artística de los estudiantes de Diseño.' },
    { title: 'Horarios especiales por temporada de exámenes', date: 'Abril 25, 2026', category: 'Servicios', desc: 'La biblioteca extenderá su horario hasta media noche de lunes a jueves durante las próximas dos semanas.' },
    { title: 'Taller de normalización APA Séptima Edición', date: 'Abril 20, 2026', category: 'Apoyo', desc: 'Únete a nuestra sesión virtual sobre las actualizaciones más importantes de las normas APA.' },
  ];

  return (
    <div>
      <PageHeader 
        title="Noticias y novedades" 
        description="Explora las últimas noticias, eventos y actualizaciones de los servicios y recursos de la biblioteca."
        breadcrumbs={[{ label: 'La biblioteca', path: '/la-biblioteca' }, { label: 'Noticias y novedades' }]}
      />
      
      <section className="wireframe-section">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1 border-r border-brand-border pr-8">
            <h3 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-6">Filtrar por categoría</h3>
            <div className="space-y-2">
              {['Todas', 'Servicios', 'Recursos', 'Cultura', 'Investigación', 'Apoyo Académico'].map(cat => (
                <button key={cat} className="w-full text-left py-2 px-4 text-sm font-bold text-brand-gray hover:bg-brand-light transition-all rounded-sm flex items-center justify-between group">
                  {cat}
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-brand-blue" />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 space-y-12">
            <div className="grid grid-cols-1 gap-12">
              {news.map((item, i) => (
                <div key={i} className="flex flex-col md:flex-row gap-8 group">
                  <div className="w-full border-l-2 border-brand-border group-hover:border-brand-blue pl-6 transition-colors">
                    <div className="flex items-center gap-4 mb-3">
                      <span className="text-xs font-black uppercase tracking-widest text-brand-blue px-2 py-0.5 bg-brand-blue/5 border border-brand-blue/10">{item.category}</span>
                      <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">{item.date}</span>
                    </div>
                    <h3 className="text-xl font-bold text-brand-gray mb-3 group-hover:text-brand-blue transition-colors leading-tight">{item.title}</h3>
                    <p className="text-sm text-gray-500 mb-6 line-clamp-2">{item.desc}</p>
                    <Link to={`/noticia/${i}`} className="text-xs font-black uppercase tracking-widest flex items-center gap-2 text-brand-gray border-b-2 border-brand-yellow pb-1 self-start w-fit">Leer más</Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center pt-12">
               <button className="wireframe-button-secondary py-3 px-12">Cargar más noticias</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function Contacto() {
  return (
    <div>
      <PageHeader 
        title="Contacto" 
        description="Estamos disponibles para resolver tus dudas y recibir tus sugerencias a través de nuestros diferentes canales."
        breadcrumbs={[{ label: 'La biblioteca', path: '/la-biblioteca' }, { label: 'Contacto' }]}
      />
      
      <section className="wireframe-section">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-2xl font-black text-brand-gray mb-8 tracking-tight">Envíanos un mensaje</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Nombre completo</label>
                  <input type="text" className="wireframe-input py-2 text-sm" placeholder="Ej: Juan Pérez" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Correo institucional</label>
                  <input type="email" className="wireframe-input py-2 text-sm" placeholder="ejemplo@icesi.edu.co" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Asunto</label>
                <select className="wireframe-input py-2 text-sm bg-white">
                  <option>Consulta general</option>
                  <option>Problemas de acceso</option>
                  <option>Sugerencia de compra</option>
                  <option>Felicitaciones / Quejas</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Mensaje</label>
                <textarea className="wireframe-input h-32 resize-none py-2 text-sm" placeholder="Describe tu inquietud detalladamente..."></textarea>
              </div>
              <button className="bg-black text-white hover:bg-neutral-800 font-bold w-full flex items-center justify-center gap-2 py-4 rounded-lg text-sm transition-colors cursor-pointer shadow-sm">
                Enviar mensaje <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

          <div className="space-y-12">
            <div>
              <h2 className="text-2xl font-black text-brand-gray mb-8 tracking-tight">Canales de atención</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-brand-light text-brand-blue flex items-center justify-center rounded-sm shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Teléfono</h4>
                    <p className="text-sm text-gray-500">(602) 555 2334 ext. 4120</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-brand-light text-brand-blue flex items-center justify-center rounded-sm shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Correo electrónico</h4>
                    <p className="text-sm text-gray-500">biblioteca@icesi.edu.co</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-brand-light text-brand-blue flex items-center justify-center rounded-sm shrink-0">
                    <Globe className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Ubicación</h4>
                    <p className="text-sm text-gray-500">Calle 18 No. 122-135, Cali, Colombia. Edificio L.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-brand-light p-8 border border-brand-border">
              <h3 className="text-xl font-bold mb-4">Síguenos en redes</h3>
              <div className="flex flex-wrap gap-3">
                {['Facebook', 'Twitter', 'Instagram', 'YouTube'].map(social => (
                  <button key={social} className="px-5 py-2 bg-white border border-brand-border text-xs font-black uppercase tracking-widest text-brand-gray hover:bg-brand-blue hover:text-white transition-all">
                    {social}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
