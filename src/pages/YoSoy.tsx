import { User, GraduationCap, Users, ArrowRight, Bookmark, Database, Globe, FileText, Calendar, Music, Smartphone, ShieldCheck, FileSearch, ShoppingCart, Book, Video, ExternalLink } from 'lucide-react';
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
    { label: 'Cultura y creatividad', path: '/cultura-y-creatividad', icon: <Users />, desc: 'Participa en los 4 clubes, cine foro, vinilos y agenda cultural.' },
    { label: 'Formación y asesoría', path: '/formacion-y-asesoria', icon: <GraduationCap />, desc: 'Talleres en normas APA, gestores y asesorías individuales.' },
    { label: 'Préstamo de material impreso', path: '/prestamo-de-material-impreso', icon: <Bookmark />, desc: 'Lleva libros físicos a casa con opción de renovación en línea.' },
    { label: 'Préstamo de equipos', path: '/prestamo-de-recursos-moviles', icon: <Smartphone />, desc: 'Préstamo de computadores portátiles y audífonos en campus.' },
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
    { label: 'Préstamo de equipos', path: '/prestamo-de-recursos-moviles', icon: <Smartphone />, desc: 'Laptops y accesorios para apoyo en docencia e investigación.' },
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

/** Bases de datos suscritas con acceso para graduados, según las Preguntas frecuentes del sitio al aire. */
const BASES_GRADUADO = [
  { nombre: 'Springer', slug: 'springerlink' },
  { nombre: 'ScienceDirect', slug: 'sciencedirect' },
  { nombre: 'Taylor & Francis', slug: 'taylor-francis' },
  { nombre: 'Oxford Academic', slug: 'oxford-academic' },
  { nombre: 'SAGE', slug: 'sage-journals' },
  { nombre: 'Scopus', slug: 'scopus' },
  { nombre: 'DynaMedex', slug: 'dynamedex' },
];

export function GraduadoDashboard() {
  const FEATURED = ['/bases-de-datos', '/catalogo-publico', '/cultura-y-creatividad'];
  const links = [
    { label: 'Bases de datos', path: '/bases-de-datos', icon: <Database />, desc: 'Consulta las siete bases de datos suscritas con acceso para graduados.' },
    { label: 'Catálogo público', path: '/catalogo-publico', icon: <Book />, desc: 'Busca libros, revistas y recursos de la colección.' },
    { label: 'Cultura y creatividad', path: '/cultura-y-creatividad', icon: <Users />, desc: 'Clubes, exposiciones y agenda cultural.' },
    { label: 'Guías y tutoriales', path: '/guias-y-tutoriales', icon: <FileSearch />, desc: 'Material de apoyo para usar los recursos y servicios.' },
    { label: 'Préstamo de material impreso', path: '/prestamo-de-material-impreso', icon: <Bookmark />, desc: 'Tiempos, renovaciones y devoluciones por colección.' },
    { label: 'Repositorio académico', path: '/repositorio-academico', icon: <FileText />, desc: 'Trabajos de grado e investigación de Icesi.' },
    { label: 'Repositorio audiovisual', path: '/repositorio-audiovisual', icon: <Video />, desc: 'Fotografías del Valle del Cauca.' },
    { label: 'Tocadiscos', path: '/tocadiscos', icon: <Music />, desc: 'Escucha la colección de LPs en el tercer piso.' },
  ];

  return (
    <div>
      <PageHeader
        title="Graduado"
        description="Accesos y recursos para que sigas conectado con la biblioteca después de graduarte."
        breadcrumbs={[{ label: 'Yo soy', path: '/yo-soy' }, { label: 'Graduado' }]}
      />

      <section className="wireframe-section">
        <ProfileLinks links={links} featured={FEATURED} className="mb-16" restTitle="También puedes usar" />

        <div className="bg-brand-light p-6 md:p-10">
          <h2 className="text-2xl font-bold leading-[1.3] text-brand-gray">Tus bases de datos como graduado</h2>
          <p className="mt-2 mb-6 text-base leading-[1.4] text-brand-gray-400">
            Son siete bases suscritas. Entras desde cualquier lugar con tu usuario único y tu contraseña.
          </p>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {BASES_GRADUADO.map((b) => (
              <li key={b.slug}>
                <a
                  href={`https://www.icesi.edu.co/biblioteca/bases-de-datos/${b.slug}/`}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full items-center justify-between gap-3 border border-brand-border bg-white p-4 text-base font-bold text-brand-gray transition-colors hover:border-brand-blue hover:text-brand-blue"
                >
                  {b.nombre}
                  <ExternalLink className="size-4 shrink-0 text-brand-muted group-hover:text-brand-blue" aria-hidden="true" />
                  <span className="sr-only">(abre en otra pestaña)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
