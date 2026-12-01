import { Info, Newspaper, HelpCircle, Mail, Phone, Globe, ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Send, Calendar, BookOpen, Cpu, Compass, GraduationCap, MapPin } from 'lucide-react';
import { PageHeader, WireframeCard } from '../components/UI';
import { Link } from 'react-router-dom';
import { useState, useRef } from 'react';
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
            <div className="aspect-video bg-gray-200 rounded-xl flex items-center justify-center text-gray-400 font-bold">
              IMAGEN INSTITUCIONAL
            </div>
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

export function QuienesSomos() {
  const teamSliderRef = useRef<HTMLDivElement>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const pillars = [
    {
      number: '01',
      title: 'Conocimiento',
      elementLabel: 'Investigación · Piso 3',
      barClass: 'bg-aire',
      textClass: 'text-aire-ink',
      description:
        'Impulsamos el rigor académico mediante colecciones especializadas, datos de investigación abiertos y herramientas de descubrimiento científico.',
      focus: 'Acceso abierto, curaduría científica y vigilancia tecnológica',
    },
    {
      number: '02',
      title: 'Creatividad',
      elementLabel: 'Co-creación · Piso 2',
      barClass: 'bg-agua',
      textClass: 'text-agua',
      description:
        'Diseñamos ambientes flexibles, laboratorios de experimentación y préstamo de tecnología para prototipar ideas y aprender haciendo.',
      focus: 'Espacios colaborativos, recursos móviles y producción multimedia',
    },
    {
      number: '03',
      title: 'Cultura',
      elementLabel: 'Comunidad · Piso 1',
      barClass: 'bg-tierra',
      textClass: 'text-tierra-ink',
      description:
        'Promovemos la lectura plural, las artes, la memoria regional y los clubes de diálogo como punto de encuentro vivo del campus.',
      focus: 'Clubes permanentes, exposiciones patrimoniales y agenda cultural',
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
      pillar: 'Conocimiento · Creatividad · Cultura',
      axis: 'Investigación y Pedagogías',
      email: 'csalazar@icesi.edu.co',
      ext: 'Ext. 4101',
      office: 'Edificio L · Piso 1',
      photo: teamDirectorImg,
      accentBar: 'bg-fuego',
      bio: 'Lidera la visión estratégica de la biblioteca como territorio de saberes, articulando docencia, investigación y proyección cultural.',
    },
    {
      id: 'andres-villalobos',
      name: 'Andrés Felipe Villalobos',
      initials: 'AV',
      role: 'Coordinador de Investigación y Datos',
      area: 'Apoyo a la Investigación',
      pillar: 'Conocimiento',
      axis: 'Investigación y Tecnologías',
      email: 'avillalobos@icesi.edu.co',
      ext: 'Ext. 4114',
      office: 'Edificio L · Piso 3',
      photo: teamResearchImg,
      accentBar: 'bg-aire',
      bio: 'Acompaña a grupos de investigación en vigilancia estratégica, métricas científicas, repositorio institucional y gestión de datos FAIR.',
    },
    {
      id: 'mariana-castaneda',
      name: 'Mariana Castañeda',
      initials: 'MC',
      role: 'Coordinadora de Cultura y Lecturas',
      area: 'Extensión Cultural',
      pillar: 'Cultura',
      axis: 'Lecturas y Pedagogías',
      email: 'mcastaneda@icesi.edu.co',
      ext: 'Ext. 4128',
      office: 'Edificio L · Piso 1',
      photo: teamCultureImg,
      accentBar: 'bg-tierra',
      bio: 'Diseña la programación de exposiciones, cineforos y clubes permanentes de lectura, textiles y creación comunitaria.',
    },
    {
      id: 'sebastian-mosquera',
      name: 'Sebastián Mosquera',
      initials: 'SM',
      role: 'Líder de Tecnologías y Pedagogías Digitales',
      area: 'Innovación y Aprendizaje',
      pillar: 'Creatividad',
      axis: 'Tecnologías y Pedagogías',
      email: 'smosquera@icesi.edu.co',
      ext: 'Ext. 4132',
      office: 'Edificio L · Piso 2',
      photo: teamTechImg,
      accentBar: 'bg-agua',
      bio: 'Coordina talleres de alfabetización informacional, herramientas de descubrimiento, laboratorios creativos y recursos móviles.',
    },
    {
      id: 'laura-montoya',
      name: 'Laura Cristina Montoya',
      initials: 'LM',
      role: 'Coordinadora de Servicios y Colecciones',
      area: 'Atención y Circulación',
      pillar: 'Conocimiento y Cultura',
      axis: 'Lecturas e Investigación',
      email: 'lmontoya@icesi.edu.co',
      ext: 'Ext. 4108',
      office: 'Edificio L · Piso 1',
      photo: teamServicesImg,
      accentBar: 'bg-brand-blue',
      bio: 'Gestiona el acceso a colecciones físicas y digitales, convenios interbibliotecarios y la experiencia diaria de préstamo y salas.',
    },
  ];

  const slideTeam = (direction: 'left' | 'right') => {
    if (!teamSliderRef.current) return;
    const { clientWidth } = teamSliderRef.current;
    const scrollAmount = direction === 'left' ? -Math.min(clientWidth * 0.8, 360) : Math.min(clientWidth * 0.8, 360);
    teamSliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  return (
    <div>
      <PageHeader 
        title="Quiénes somos" 
        description="Conoce la historia, misión y el equipo humano que hace de la biblioteca el corazón académico de la Icesi."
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
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <div className="bg-brand-light border border-brand-border p-5 min-h-[110px] flex flex-col justify-between">
              <span className="text-xs font-bold text-brand-muted tabular-nums">01</span>
              <span className="text-base font-bold text-brand-gray">Espacios</span>
            </div>
            <div className="bg-brand-gray text-white p-5 min-h-[110px] flex flex-col justify-between">
              <span className="text-xs font-bold text-white/60 tabular-nums">02</span>
              <span className="text-base font-bold">Tecnología</span>
            </div>
            <div className="bg-brand-yellow text-brand-gray p-5 min-h-[110px] flex flex-col justify-between">
              <span className="text-xs font-bold text-brand-gray/70 tabular-nums">03</span>
              <span className="text-base font-bold">Cultura</span>
            </div>
            <div className="bg-brand-blue text-white p-5 min-h-[110px] flex flex-col justify-between">
              <span className="text-xs font-bold text-white/75 tabular-nums">04</span>
              <span className="text-base font-bold">Comunidad</span>
            </div>
          </div>
        </div>

        {/* 3 Pilares y 4 Ejes transversales */}
        <div className="space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-brand-border pb-6">
            <div>
              <p className="eyebrow text-brand-muted mb-2">Modelo de biblioteca</p>
              <h2 className="text-3xl md:text-4xl font-bold text-brand-gray tracking-tight text-balance">
                Tres pilares y cuatro ejes de acción
              </h2>
            </div>
            <p className="text-sm text-brand-gray/75 max-w-md leading-relaxed">
              Nuestro quehacer se sostiene en tres pilares fundamentales que cobran vida a través de cuatro ejes transversales de trabajo.
            </p>
          </div>

          {/* 3 Pilares */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((pillar) => (
              <div
                key={pillar.number}
                className="relative bg-white border border-brand-border p-8 flex flex-col justify-between gap-6"
              >
                <span className={`absolute top-0 inset-x-0 h-1 ${pillar.barClass}`} aria-hidden="true" />
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className={`font-bold ${pillar.textClass}`}>{pillar.elementLabel}</span>
                    <span className="font-mono font-bold text-brand-muted tabular-nums">{pillar.number}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-brand-gray">{pillar.title}</h3>
                  <p className="text-sm text-brand-gray/80 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
                <p className="text-xs font-medium text-brand-muted pt-4 border-t border-brand-border">
                  {pillar.focus}
                </p>
              </div>
            ))}
          </div>

          {/* 4 Ejes que hacen parte de los pilares */}
          <div className="bg-brand-light border border-brand-border p-8 md:p-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-8">
              <h3 className="text-xl font-bold text-brand-gray">Ejes articuladores</h3>
              <span className="text-xs text-brand-muted">
                Tecnologías · Lecturas · Investigación · Pedagogías
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {axes.map((axis) => (
                <div key={axis.number} className="space-y-3 border-t border-brand-border pt-5">
                  <div className="flex items-center justify-between text-brand-blue">
                    {axis.icon}
                    <span className="font-mono text-xs font-bold text-brand-muted tabular-nums">{axis.number}</span>
                  </div>
                  <h4 className="text-lg font-bold text-brand-gray">{axis.title}</h4>
                  <p className="text-sm text-brand-gray/75 leading-relaxed">
                    {axis.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Slider del equipo de biblioteca */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <p className="eyebrow text-brand-muted mb-2">Equipo humano</p>
              <h2 className="text-3xl md:text-4xl font-bold text-brand-gray tracking-tight text-balance">
                Conoce al equipo de la Biblioteca
              </h2>
              <p className="text-sm text-brand-gray/75 mt-2 max-w-2xl leading-relaxed">
                Profesionales dedicados a conectar tus proyectos académicos con las colecciones, las tecnologías y la vida cultural del campus.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => slideTeam('left')}
                className="w-11 h-11 border border-brand-border hover:border-black hover:bg-black hover:text-white flex items-center justify-center transition-colors bg-white cursor-pointer"
                aria-label="Integrante anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => slideTeam('right')}
                className="w-11 h-11 border border-brand-border hover:border-black hover:bg-black hover:text-white flex items-center justify-center transition-colors bg-white cursor-pointer"
                aria-label="Siguiente integrante"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            ref={teamSliderRef}
            className="flex flex-nowrap items-stretch gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {teamMembers.map((member) => (
              <article
                key={member.id}
                className="relative w-[86%] sm:w-[320px] lg:w-[340px] shrink-0 snap-start bg-white border border-brand-border flex flex-col"
              >
                <span className={`absolute top-0 inset-x-0 h-1 z-10 ${member.accentBar}`} aria-hidden="true" />

                {/* Foto editorial */}
                <div className="aspect-[4/5] w-full bg-brand-light overflow-hidden border-b border-brand-border relative">
                  {!failedImages[member.id] ? (
                    <img
                      src={member.photo}
                      alt={`${member.name}, ${member.role}`}
                      referrerPolicy="no-referrer"
                      onError={() => setFailedImages((prev) => ({ ...prev, [member.id]: true }))}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-brand-gray text-white p-6 text-center">
                      <span className="text-3xl font-bold tracking-tight mb-1">{member.initials}</span>
                      <span className="text-xs text-white/70">{member.area}</span>
                    </div>
                  )}
                </div>

                {/* Datos del integrante */}
                <div className="p-6 flex flex-col justify-between flex-1 gap-5">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-brand-muted">
                      <span>{member.area}</span>
                      <span aria-hidden="true">·</span>
                      <span>{member.pillar}</span>
                    </div>
                    <h3 className="text-xl font-bold text-brand-gray leading-snug">{member.name}</h3>
                    <p className="text-xs font-bold text-brand-blue">{member.role}</p>
                    <p className="text-sm text-brand-gray/80 leading-relaxed pt-1">
                      {member.bio}
                    </p>
                  </div>

                  <dl className="border-t border-brand-border pt-4 space-y-2 text-xs">
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-brand-muted">Eje</dt>
                      <dd className="font-semibold text-brand-gray text-right">{member.axis}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-brand-muted">Ubicación</dt>
                      <dd className="font-medium text-brand-gray inline-flex items-center gap-1 text-right">
                        <MapPin className="w-3.5 h-3.5 text-brand-muted shrink-0" />
                        <span>{member.office} · {member.ext}</span>
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3 pt-1">
                      <dt className="text-brand-muted">Contacto</dt>
                      <dd className="text-right truncate">
                        <a
                          href={`mailto:${member.email}`}
                          className="font-semibold text-brand-blue hover:underline inline-flex items-center gap-1"
                        >
                          <Mail className="w-3.5 h-3.5 shrink-0" />
                          <span>{member.email}</span>
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Nuestros Valores */}
        <div className="bg-white border border-brand-border p-8 md:p-12">
          <div className="text-center max-w-xl mx-auto mb-10">
            <p className="eyebrow text-brand-muted mb-1">Principios de servicio</p>
            <h3 className="text-2xl md:text-3xl font-bold text-brand-gray">Nuestros valores</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { title: 'Excelencia', desc: 'Buscamos la máxima calidad, oportunidad y rigor en cada servicio y colección.' },
              { title: 'Integridad', desc: 'Promovemos la honestidad intelectual, el respeto por las fuentes y la ética académica.' },
              { title: 'Innovación', desc: 'Evolucionamos continuamente con las nuevas tecnologías y metodologías de aprendizaje.' },
            ].map((v, i) => (
              <div key={i} className="text-center space-y-2">
                <h4 className="text-lg font-bold text-brand-blue">{v.title}</h4>
                <p className="text-sm text-brand-gray/75 leading-relaxed">{v.desc}</p>
              </div>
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
            <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-6">Filtrar por categoría</h3>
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
                  <div className="w-full md:w-1/3 aspect-video bg-brand-light border border-brand-border flex items-center justify-center text-[10px] text-gray-300 font-bold uppercase overflow-hidden">
                    <div className="group-hover:scale-110 transition-transform duration-500">IMAGEN NOTICIA</div>
                  </div>
                  <div className="w-full md:w-2/3">
                    <div className="flex items-center gap-4 mb-3">
                      <span className="text-[10px] font-black uppercase tracking-widest text-brand-blue px-2 py-0.5 bg-brand-blue/5 border border-brand-blue/10">{item.category}</span>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{item.date}</span>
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
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Nombre completo</label>
                  <input type="text" className="wireframe-input py-2 text-sm" placeholder="Ej: Juan Pérez" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Correo institucional</label>
                  <input type="email" className="wireframe-input py-2 text-sm" placeholder="ejemplo@icesi.edu.co" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Asunto</label>
                <select className="wireframe-input py-2 text-sm bg-white">
                  <option>Consulta general</option>
                  <option>Problemas de acceso</option>
                  <option>Sugerencia de compra</option>
                  <option>Felicitaciones / Quejas</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Mensaje</label>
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
                  <button key={social} className="px-5 py-2 bg-white border border-brand-border text-[10px] font-black uppercase tracking-widest text-brand-gray hover:bg-brand-blue hover:text-white transition-all">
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
