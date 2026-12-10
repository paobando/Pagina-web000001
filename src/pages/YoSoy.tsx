import { User, GraduationCap, Users, ArrowRight, Bookmark, Database, Globe, FileText, Calendar, Music, Smartphone, ShieldCheck, FileSearch, ShoppingCart, Award } from 'lucide-react';
import { PageHeader, WireframeCard, ServiceSLA } from '../components/UI';
import { Link } from 'react-router-dom';
import type React from 'react';

type ProfileLink = { label: string; path: string; icon: React.ReactNode; desc: string };

/** Tres acciones grandes arriba; el resto en una lista compacta que se lee sin hover. */
function ProfileLinks({ links, featured, className = '', restTitle = 'Todo lo demás' }: { links: ProfileLink[]; featured: string[]; className?: string; restTitle?: string }) {
  const top = featured.map((p) => links.find((l) => l.path === p)!).filter(Boolean);
  const rest = links.filter((l) => !featured.includes(l.path));
  return (
    <div className={className}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        {top.map((link) => (
          <Link key={link.path} to={link.path} className="group flex flex-col gap-3 p-6 border border-brand-border bg-white hover:border-brand-blue transition-colors">
            <span className="w-11 h-11 bg-brand-blue text-white flex items-center justify-center">{link.icon}</span>
            <span className="text-lg font-bold text-brand-gray group-hover:text-brand-blue transition-colors">{link.label}</span>
            <span className="text-sm text-gray-600 leading-relaxed">{link.desc}</span>
            <span className="mt-auto pt-2 text-sm font-bold text-brand-blue flex items-center gap-1">Ir <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
          </Link>
        ))}
      </div>
      <h2 className="text-sm font-bold text-brand-gray mb-3">{restTitle}</h2>
      <ul className="grid grid-cols-1 md:grid-cols-2 border-t border-brand-border">
        {rest.map((link) => (
          <li key={link.path} className="border-b border-brand-border">
            <Link to={link.path} className="group flex items-center gap-3 py-3 pr-2">
              <span className="w-8 h-8 shrink-0 bg-brand-light text-brand-blue flex items-center justify-center [&>svg]:w-4 [&>svg]:h-4">{link.icon}</span>
              <span className="min-w-0">
                <span className="block text-sm font-bold text-brand-gray group-hover:text-brand-blue transition-colors">{link.label}</span>
                <span className="block text-xs text-gray-500 truncate">{link.desc}</span>
              </span>
              <ArrowRight className="w-4 h-4 ml-auto text-gray-300 group-hover:text-brand-blue shrink-0" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function YoSoy() {
  const profiles = [
    { title: 'Estudiante', description: 'Accesos directos a reserva de salas, préstamos y formación.', path: '/yo-soy/estudiante', icon: <User /> },
    { title: 'Profesor', description: 'Servicios de apoyo a la investigación y gestión bibliográfica.', path: '/yo-soy/profesor', icon: <GraduationCap /> },
    { title: 'Graduado', description: 'Beneficios y recursos disponibles para egresados Icesi.', path: '/yo-soy/graduado', icon: <Users /> },
  ];

  return (
    <div>
      <PageHeader 
        title="Yo soy" 
        description="¿Quién eres? Te mostramos lo que te sirve."
        breadcrumbs={[{ label: 'Yo soy' }]}
      />
      
      <section className="wireframe-section">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {profiles.map((profile) => (
            <div key={profile.path}>
              <WireframeCard {...profile} />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-brand-light py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl font-black text-brand-gray mb-6 tracking-tight">¿No eres parte de la comunidad Icesi?</h2>
          <p className="text-gray-500 leading-relaxed mb-12 max-w-2xl mx-auto">
            También ofrecemos servicios para visitantes y usuarios externos a través de convenios interbibliotecarios y acceso a recursos de consulta en sala.
          </p>
          <Link to="/convenios-interbibliotecarios" className="wireframe-button-secondary">Ver convenios externos</Link>
        </div>
      </section>
    </div>
  );
}

export function EstudianteDashboard() {
  const FEATURED = ['/reserva-de-salas', '/bases-de-datos', '/prestamo-de-recursos-moviles'];
  const links = [
    { label: 'Análisis de similitud', path: '/check-bit', icon: <ShieldCheck />, desc: 'Verifica la originalidad y similitud académica en tus trabajos.' },
    { label: 'Contenidos digitales (Bases de datos)', path: '/bases-de-datos', icon: <Database />, desc: 'Accede a artículos, journals científicos y libros electrónicos.' },
    { label: 'Préstamo interbibliotecario', path: '/prestamo-interbibliotecario', icon: <Globe />, desc: 'Solicita a otra biblioteca el libro o artículo que no tenemos.' },
    { label: 'Cultura y creatividad', path: '/cultura-y-creatividad', icon: <Users />, desc: 'Participa en los 5 clubes, cine foro, vinilos y agenda cultural.' },
    { label: 'Formación y asesoría', path: '/formacion-y-asesoria', icon: <GraduationCap />, desc: 'Talleres en normas APA, gestores y asesorías individuales.' },
    { label: 'Préstamo de material impreso', path: '/prestamo-de-material-impreso', icon: <Bookmark />, desc: 'Lleva libros físicos a casa con opción de renovación en línea.' },
    { label: 'Préstamo de recursos móviles', path: '/prestamo-de-recursos-moviles', icon: <Smartphone />, desc: 'Préstamo de computadores portátiles y audífonos en campus.' },
    { label: 'Repositorio académico', path: '/repositorio-academico', icon: <FileText />, desc: 'Consulta tesis de grado, proyectos y memorias de Icesi.' },
    { label: 'Reserva de salas', path: '/reserva-de-salas', icon: <Calendar />, desc: 'Cubículos de trabajo grupal equipados para co-creación.' },
    { label: 'Tocadiscos', path: '/tocadiscos', icon: <Music />, desc: 'Disfruta colecciones en vinilo con sonido de alta fidelidad.' },
  ];

  return (
    <div>
      <PageHeader 
        title="Estudiante" 
        description="Lo que más usan los estudiantes, a un clic."
        breadcrumbs={[{ label: 'Yo soy', path: '/yo-soy' }, { label: 'Estudiante' }]}
      />
      
      <section className="wireframe-section">
        <ProfileLinks links={links} featured={FEATURED} />
      </section>
    </div>
  );
}

export function ProfesorDashboard() {
  const FEATURED = ['/vigilancia-estrategica', '/compra-de-material-bibliografico', '/formacion-y-asesoria'];
  const links = [
    { label: 'Vigilancia estratégica', path: '/vigilancia-estrategica', icon: <FileSearch />, desc: 'Estudios cienciométricos, mapeo de literatura y revistas Q1/Q2.' },
    { label: 'Compra de material', path: '/compra-de-material-bibliografico', icon: <ShoppingCart />, desc: 'Solicita nuevos títulos bibliográficos para docencia e investigación.' },
    { label: 'Repositorio de datos de investigación', path: '/datover', icon: <Globe />, desc: 'Depósito, citación con DOI y preservación segura de datasets abiertos.' },
    { label: 'Análisis de similitud', path: '/check-bit', icon: <ShieldCheck />, desc: 'Revisión y validación de originalidad en trabajos académicos.' },
    { label: 'Bases de datos especializadas', path: '/bases-de-datos', icon: <Database />, desc: 'Plataformas indexadas de alto factor de impacto científico.' },
    { label: 'Préstamo interbibliotecario', path: '/prestamo-interbibliotecario', icon: <Globe />, desc: 'Convenios RUAV y nacionales para conseguir libros externos.' },
    { label: 'Repositorio académico', path: '/repositorio-academico', icon: <FileText />, desc: 'Visibilidad e indexación de artículos y tesis que diriges.' },
    { label: 'Formación y asesoría docente', path: '/formacion-y-asesoria', icon: <GraduationCap />, desc: 'Capacitaciones grupales para tus cursos y gestores de citas.' },
    { label: 'Préstamo de material impreso', path: '/prestamo-de-material-impreso', icon: <Bookmark />, desc: 'Plazos y cupos preferenciales en colección física para docentes.' },
    { label: 'Préstamo de recursos móviles', path: '/prestamo-de-recursos-moviles', icon: <Smartphone />, desc: 'Laptops y accesorios para apoyo en docencia e investigación.' },
    { label: 'Cultura y creatividad', path: '/cultura-y-creatividad', icon: <Users />, desc: 'Participa en clubes, exposiciones y espacios de co-creación.' },
  ];

  return (
    <div>
      <PageHeader 
        title="Profesor e investigador" 
        description="Servicios especializados para apoyar tus procesos de docencia, formulación de proyectos, compras bibliográficas e investigación científica."
        breadcrumbs={[{ label: 'Yo soy', path: '/yo-soy' }, { label: 'Profesor' }]}
      />
      
      <section className="wireframe-section">
        <ProfileLinks links={links} featured={FEATURED} />
      </section>
    </div>
  );
}

export function GraduadoDashboard() {
  const FEATURED = ['/bases-de-datos', '/repositorio-academico', '/cultura-y-creatividad'];
  const links = [
    { label: 'Bases de datos en campus', path: '/bases-de-datos', icon: <Database />, desc: 'Entra a la biblioteca y consulta revistas y bases científicas desde nuestros equipos.' },
    { label: 'Préstamo interbibliotecario', path: '/prestamo-interbibliotecario', icon: <Globe />, desc: 'Solicitud de libros en bibliotecas aliadas de la red RUAV.' },
    { label: 'Cultura y creatividad', path: '/cultura-y-creatividad', icon: <Users />, desc: 'Clubes de lectura, exposiciones y talleres abiertos a egresados.' },
    { label: 'Formación y asesoría', path: '/formacion-y-asesoria', icon: <GraduationCap />, desc: 'Asesorías especializadas de búsqueda y recuperación bibliográfica.' },
    { label: 'Préstamo de material impreso', path: '/prestamo-de-material-impreso', icon: <Bookmark />, desc: 'Préstamo a domicilio de hasta 5 libros con carné de egresado.' },
    { label: 'Repositorio académico', path: '/repositorio-academico', icon: <FileText />, desc: 'Consulta permanente y preservación de tu trabajo de grado.' },
    { label: 'Reserva de salas', path: '/reserva-de-salas', icon: <Calendar />, desc: 'Espacios de estudio y reuniones profesionales en biblioteca.' },
    { label: 'Tocadiscos', path: '/tocadiscos', icon: <Music />, desc: 'Estaciones analógicas de vinilos para desconexión y disfrute.' },
  ];

  const benefits = [
    { title: 'Consulta en sala perpetua', desc: 'Acceso gratuito de por vida a todos los pisos de la biblioteca y consulta ilimitada de colecciones impresas.' },
    { title: 'Préstamo externo a domicilio', desc: 'Retiro de hasta 5 libros de la colección general o literatura por un plazo renovable de 15 días.' },
    { title: 'Contenidos digitales especiales', desc: 'Acceso a un catálogo seleccionado de recursos electrónicos y bases de datos desde el campus.' },
    { title: 'Cultura y espacios', desc: 'Invitación preferencial a clubes de lectura, auditorios, audiciones analógicas de vinilos y talleres.' },
  ];

  const graduadoSLA = [
    { compromiso: 'Activación y validación de afiliación de egresado en sistema de biblioteca', tiempo: '24 horas hábiles', canal: 'Oficina de Egresados al validar estatus' },
    { compromiso: 'Préstamo físico de colecciones impresas nacionales en mostrador', tiempo: 'Menos de 5 minutos', canal: 'Puesto de préstamo y devolución (Piso 2)' },
    { compromiso: 'Soporte de consulta en línea y localización de producción científica propia', tiempo: '48 horas hábiles', canal: 'servicios-biblioteca@listas.icesi.edu.co' },
  ];

  return (
    <div>
      <PageHeader 
        title="Graduado" 
        description="Beneficios y recursos exclusivos diseñados especialmente para mantener tu conexión con el conocimiento y respaldar tu desarrollo profesional."
        breadcrumbs={[{ label: 'Yo soy', path: '/yo-soy' }, { label: 'Graduado' }]}
      />
      
      <section className="wireframe-section">
        <p className="text-sm text-gray-600 mb-6">Sin carné ya puedes usar estos tres. Para llevar libros a casa, activa tu carné de egresado.</p>
        <ProfileLinks links={links} featured={FEATURED} className="mb-16" restTitle="Con tu carné de egresado" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
          <div className="lg:col-span-2 space-y-8">
            <h3 className="text-2xl font-black text-brand-gray tracking-tight">Tus beneficios como egresado Icesi</h3>
            <p className="text-gray-500 leading-relaxed">
              La Biblioteca de la Universidad Icesi considera a sus graduados como miembros permanentes de la comunidad del conocimiento. Al egresar, conservas acceso a herramientas especializadas que enriquecerán tu práctica profesional, investigación independiente o crecimiento cultural continuo.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {benefits.map((benefit, i) => (
                <div key={i} className="border border-brand-border p-6 hover:border-brand-blue transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-brand-light flex items-center justify-center text-brand-blue mt-0.5">
                      <Award className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-gray text-sm mb-1">{benefit.title}</h4>
                      <p className="text-gray-500 text-xs leading-relaxed">{benefit.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-brand-border p-8 bg-brand-light/30 flex flex-col justify-between">
            <div className="space-y-6">
              <h4 className="text-xs font-black uppercase tracking-widest text-brand-gray flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-yellow" />
                ¿Cómo activar tus servicios?
              </h4>
              <p className="text-gray-500 text-xs leading-relaxed">
                Para hacer uso de los servicios presenciales de préstamo a domicilio, debes contar con tu carné digital o físico de egresado expedido por la Oficina de Alianzas y Relaciones con Egresados.
              </p>
              
              <ul className="space-y-4">
                <li className="flex gap-3 text-xs">
                  <span className="font-black text-brand-blue">01.</span>
                  <span className="text-brand-gray font-medium">Verifica que tu carné de graduado esté activo en el portal institucional.</span>
                </li>
                <li className="flex gap-3 text-xs">
                  <span className="font-black text-brand-blue">02.</span>
                  <span className="text-brand-gray font-medium">Acércate al puesto de préstamo y devolución en el segundo piso en tu primera visita para activar el servicio de préstamo.</span>
                </li>
                <li className="flex gap-3 text-xs">
                  <span className="font-black text-brand-blue">03.</span>
                  <span className="text-brand-gray font-medium">Empieza a llevar colecciones impresas y a disfrutar de toda nuestra agenda cultural a su plenitud.</span>
                </li>
              </ul>
            </div>

            <div className="pt-8 border-t border-brand-border mt-8">
              <a href="mailto:egresados@icesi.edu.co" className="wireframe-button-primary w-full text-center block text-xs py-3">
                Contactar Oficina de Egresados
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <ServiceSLA 
            title="Biblioteca para egresados"
            items={graduadoSLA}
          />
        </div>
      </section>
    </div>
  );
}
