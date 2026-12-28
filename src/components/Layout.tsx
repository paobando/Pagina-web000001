import { REDES } from '../constants/enlaces';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SearchModal } from './SearchModal';
// Marca e íconos exportados del Figma "Bib UX · Página web" (componentes Menú y Footer)
import logoIcesi from '../assets/marca/logo-icesi.svg';
import logoBiblioteca from '../assets/marca/logo-biblioteca.svg';
import iconoChevron from '../assets/iconos/chevron-down.svg';
import iconoBuscar from '../assets/iconos/search.svg';
import iconoFacebook from '../assets/iconos/facebook.svg';
import iconoInstagram from '../assets/iconos/instagram.svg';
import iconoYoutube from '../assets/iconos/youtube.svg';
import iconoTelefono from '../assets/iconos/phone.svg';
import iconoCorreo from '../assets/iconos/mail.svg';
import iconoUbicacion from '../assets/iconos/map-pin.svg';

interface SubNavItem {
  label: string;
  path: string;
  externalUrl?: string;
  desc?: string;
  badge?: string;
  isDivider?: boolean;
  icon?: any;
}

interface NavItem {
  label: string;
  path: string;
  children?: SubNavItem[];
}

const mainNav: NavItem[] = [
  { 
    label: 'Recursos de información', 
    path: '/recursos-de-informacion',
    children: [
      { label: 'Catálogo público', path: '/catalogo-publico', externalUrl: 'https://research.ebsco.com/c/umfcdn/search/results?limiters=&q=&type=0', desc: 'Encuentra libros físicos y colecciones mediante el descubridor EDS' },
      { label: 'Bases de datos', path: '/bases-de-datos', desc: 'Contenidos digitales y revistas científicas indexadas por área' },
      { label: 'Repositorio académico', path: '/repositorio-academico', desc: 'Tesis, producción científica y memoria intelectual de Icesi' },
      { label: 'Repositorio audiovisual', path: '/repositorio-audiovisual', externalUrl: 'https://audiovisuales.icesi.edu.co', desc: 'Conferencias magistrales, lecciones académicas y podcasts' },
      { label: 'Repositorio de datos de investigación', path: '/datover', desc: 'Conjuntos de datos abiertos para ciencia abierta, citación y preservación' },
    ]
  },
  { 
    label: 'Servicios', 
    path: '/servicios',
    children: [
      { label: 'Reserva de salas', path: '/reserva-de-salas', desc: 'Espacios colaborativos y salas de estudio grupal equipadas' },
      { label: 'Préstamo de material impreso', path: '/prestamo-de-material-impreso', desc: 'Lleva libros y material físico a casa con renovación en línea' },
      { label: 'Préstamo de equipos', path: '/prestamo-de-recursos-moviles', desc: 'Computadores portátiles y audífonos para uso dentro del campus' },
      { label: 'Tocadiscos', path: '/tocadiscos', desc: 'Estaciones de escucha analógica de vinilos de alta fidelidad' },
      { label: 'Préstamo interbibliotecario', path: '/prestamo-interbibliotecario', desc: 'Pide a otra biblioteca el libro que no tenemos (RUAV y nacional)' },
      { label: 'Compra de material', path: '/compra-de-material-bibliografico', desc: 'Solicita la adquisición de nuevos títulos para docencia e investigación' },
      { label: 'Cultura y creatividad', path: '/cultura-y-creatividad', desc: 'Clubes de lectura, cine foros, exposiciones y talleres abiertos', isDivider: true },
    ]
  },
  { 
    label: 'Formación e investigación', 
    path: '/formacion-e-investigacion',
    children: [
      { label: 'Formación y asesoría', path: '/formacion-y-asesoria', desc: 'Talleres en normas APA, gestores bibliográficos y búsquedas expertas' },
      { label: 'Guías y tutoriales', path: '/guias-y-tutoriales', desc: 'Instructivos paso a paso para el uso de bases de datos y software' },
      { label: 'Análisis de similitud', path: '/check-bit', desc: 'Validación de integridad académica y prevención de coincidencias textuales' },
      { label: 'Vigilancia estratégica', path: '/vigilancia-estrategica', desc: 'Estudios de tendencias científicas, patentes e inteligencia investigativa' },
    ]
  },
  { 
    label: 'La Biblioteca', 
    path: '/la-biblioteca',
    children: [
      { label: 'Quiénes somos', path: '/quienes-somos', desc: 'Conoce nuestro equipo de trabajo, misión y pilares institucionales' },
      { label: 'Noticias y novedades', path: '/noticias-y-novedades', desc: 'Últimas adquisiciones, anuncios y comunicados para la comunidad' },
      { label: 'Agenda de eventos', path: '/agenda', desc: 'Programación mensual de actividades académicas y culturales' },
      { label: 'Preguntas frecuentes', path: '/preguntas-frecuentes', desc: 'Respuestas inmediatas a las dudas más comunes sobre servicios' },
      { label: 'Contacto', path: '/contacto', desc: 'Canales de atención directa, ubicación y formulario de PQRS' },
    ]
  },
  { 
    label: 'Yo soy', 
    path: '/yo-soy',
    children: [
      { label: 'Estudiante', path: '/yo-soy/estudiante', desc: 'Salas de estudio, préstamo de portátiles, libros y asesorías' },
      { label: 'Profesor', path: '/yo-soy/profesor', desc: 'Vigilancia estratégica, compra de material y apoyo docente' },
      { label: 'Graduado', path: '/yo-soy/graduado', desc: 'Beneficios continuos, consulta en sala y préstamo externo' },
    ]
  },
];


/** Ítem de submenú: enlace externo (pestaña nueva) o ruta interna. */
function SubLink({ sub, onNavigate, className }: { key?: string; sub: SubNavItem; onNavigate: () => void; className: string }) {
  return sub.externalUrl ? (
    <a href={sub.externalUrl} target="_blank" rel="noopener noreferrer" onClick={onNavigate} className={className}>
      {sub.label}
    </a>
  ) : (
    <Link to={sub.path} onClick={onNavigate} className={className}>
      {sub.label}
    </Link>
  );
}

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [openNav, setOpenNav] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const location = useLocation();

  // Al cambiar de página se cierran los menús
  useEffect(() => {
    setOpenNav(null);
    setIsOpen(false);
  }, [location.pathname]);

  const openMenu = (path: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setOpenNav(path);
  };

  const closeMenuSoon = () => {
    timeoutRef.current = setTimeout(() => setOpenNav(null), 180);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-brand-blue text-white">
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Figma: Menú=Navbar · azul #5454E9, 100px de alto, padding lateral 64px */}
      <div className="mx-auto flex h-20 items-center justify-between px-6 xl:h-[100px] xl:px-8 2xl:px-16">
        <a
          href="https://www.icesi.edu.co"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0"
          aria-label="Universidad Icesi (abre en una pestaña nueva)"
        >
          <img src={logoIcesi} alt="" className="block h-10 w-auto xl:h-[52px]" />
        </a>

        {/* Escritorio */}
        <div className="hidden h-full items-center gap-7 xl:flex">
          <nav aria-label="Principal" className="flex h-full items-center gap-3.5">
            {mainNav.map((item) => {
              const isMenuOpen = openNav === item.path;
              const isActive = location.pathname.startsWith(item.path);

              return (
                <div
                  key={item.path}
                  className="relative flex h-full items-center"
                  onMouseEnter={() => openMenu(item.path)}
                  onMouseLeave={closeMenuSoon}
                >
                  <button
                    type="button"
                    aria-expanded={isMenuOpen}
                    aria-haspopup="true"
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setOpenNav(isMenuOpen ? null : item.path)}
                    onKeyDown={(e) => e.key === 'Escape' && setOpenNav(null)}
                    className={`flex h-full cursor-pointer items-center justify-center gap-1 px-4 text-base font-bold leading-[1.3] whitespace-nowrap text-white transition-colors ${
                      isMenuOpen ? 'bg-black' : 'hover:bg-black/20'
                    }`}
                  >
                    {item.label}
                    <img
                      src={iconoChevron}
                      alt=""
                      className={`size-5 transition-transform duration-200 ${isMenuOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {/* Figma: Dropdown · fondo negro, opciones de 16px separadas por línea gris */}
                  <AnimatePresence>
                    {isMenuOpen && item.children && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.15, ease: 'easeOut' }}
                        className="absolute left-0 top-full z-50 flex w-[351px] min-w-full flex-col gap-1 bg-black p-4"
                      >
                        {item.children.map((sub, i) => (
                          <SubLink
                            key={sub.path}
                            sub={sub}
                            onNavigate={() => setOpenNav(null)}
                            className={`flex items-center px-3 py-4 text-base leading-normal text-white transition-colors hover:bg-white/10 ${
                              i < item.children!.length - 1 ? 'border-b-[0.5px] border-brand-muted' : ''
                            }`}
                          />
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className="flex h-10 cursor-pointer items-center justify-center px-4 transition-opacity hover:opacity-80"
            aria-label="Buscar en la biblioteca"
          >
            <img src={iconoBuscar} alt="" className="size-5" />
          </button>

          <Link to="/inicio" aria-label="Biblioteca, ir al inicio" className="shrink-0">
            <img src={logoBiblioteca} alt="" className="block h-[15px] w-[90px]" />
          </Link>
        </div>

        {/* Móvil y tableta */}
        <div className="flex items-center gap-1 xl:hidden">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className="flex size-11 items-center justify-center"
            aria-label="Buscar en la biblioteca"
          >
            <img src={iconoBuscar} alt="" className="size-6" />
          </button>
          <button
            type="button"
            className="flex size-11 cursor-pointer items-center justify-center text-white"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {isOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Menú móvil: mismo lenguaje del dropdown de escritorio (negro, líneas grises) */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            aria-label="Principal"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute left-0 top-full z-40 max-h-[calc(100vh-5rem)] w-full overflow-y-auto bg-black px-6 pb-8 pt-2 xl:hidden"
          >
            <ul>
              {mainNav.map((item) => {
                const isExpanded = mobileExpanded === item.path;
                return (
                  <li key={item.path} className="border-b-[0.5px] border-brand-muted">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => setMobileExpanded(isExpanded ? null : item.path)}
                      className="flex w-full items-center justify-between py-4 text-left text-base font-bold leading-[1.3] text-white"
                    >
                      {item.label}
                      <img
                        src={iconoChevron}
                        alt=""
                        className={`size-5 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {isExpanded && item.children && (
                      <div className="flex flex-col pb-3 pl-3">
                        {item.children.map((sub) => (
                          <SubLink
                            key={sub.path}
                            sub={sub}
                            onNavigate={() => setIsOpen(false)}
                            className="py-3 text-base leading-normal text-white/90 hover:text-white"
                          />
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
            <Link to="/inicio" onClick={() => setIsOpen(false)} aria-label="Biblioteca, ir al inicio" className="mt-8 inline-block">
              <img src={logoBiblioteca} alt="" className="block h-[15px] w-[90px]" />
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

/** Título de columna del footer: 18px bold con línea blanca de 1.5px que cubre la mitad del título (Figma). */
function FooterTitle({ children }: { children: string }) {
  return (
    <div className="flex w-fit flex-col gap-[11px]">
      <h2 className="text-lg font-bold leading-[1.3] text-white">{children}</h2>
      <span className="h-[1.5px] w-1/2 bg-white" aria-hidden="true" />
    </div>
  );
}

const footerLinks: { label: string; to?: string; href?: string }[] = [
  { label: 'Catálogo público', href: 'https://research.ebsco.com/c/umfcdn/search/results?limiters=&q=&type=0' },
  { label: 'Reserva de salas', href: 'https://banner9.icesi.edu.co/ic_reservas/login?expired=true' },
  { label: 'Préstamo de equipos', to: '/prestamo-de-recursos-moviles' },
  { label: 'Formación y asesoría', to: '/formacion-y-asesoria' },
  { label: 'Preguntas frecuentes', to: '/preguntas-frecuentes' },
];

const socialLinks = [
  { label: 'Facebook', href: REDES.facebook, icon: iconoFacebook },
  { label: 'Instagram', href: REDES.instagram, icon: iconoInstagram },
  { label: 'YouTube', href: REDES.youtube, icon: iconoYoutube },
];

const horario = [
  { dias: 'Lunes - viernes:', horas: '7:00 a. m. - 9:00 p. m.' },
  { dias: 'Sábados:', horas: '7:00 a. m. - 5:00 p. m.' },
  { dias: 'Domingos y festivos:', horas: 'Cerrado' },
];

export function Footer() {
  const linkClass = 'text-base leading-normal text-white hover:underline underline-offset-4';

  return (
    // Figma: Footer (Property 1=Bib) · azul #5454E9, padding 64px / 48px
    <footer className="bg-brand-blue px-6 py-12 text-white md:px-10 xl:px-16">
      <div className="flex flex-col gap-[34px]">
        <div className="flex flex-col gap-10 md:flex-row md:flex-wrap md:justify-between md:gap-x-10 md:gap-y-12">
          {/* Marca */}
          <div className="flex w-full flex-col gap-8 md:w-[328px]">
            <Link to="/inicio" aria-label="Biblioteca, ir al inicio" className="self-start">
              <img src={logoBiblioteca} alt="" className="block h-[30.4px] w-[176.6px]" />
            </Link>
            <p className="text-base leading-[1.3] text-white">
              Conocimiento, creatividad y cultura en un solo lugar. Te acompañamos a estudiar, investigar y crear, con
              recursos confiables y espacios para encontrarte con otros.
            </p>
            <div className="flex items-center gap-6">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex size-8 items-center justify-center rounded-full border border-white transition-colors hover:bg-white/15"
                >
                  <img src={s.icon} alt="" className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Enlaces rápidos */}
          <div className="flex flex-col gap-6 self-start">
            <FooterTitle>Enlaces rápidos</FooterTitle>
            <ul className="flex w-[199px] flex-col gap-4">
              {footerLinks.map((l) => (
                <li key={l.label}>
                  {l.href ? (
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {l.label}
                    </a>
                  ) : (
                    <Link to={l.to!} className={linkClass}>
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div className="flex flex-col gap-6 self-start">
            <FooterTitle>Contacto</FooterTitle>
            <ul className="flex flex-col gap-4 text-base leading-[1.3]">
              <li className="flex items-center gap-3">
                <img src={iconoTelefono} alt="" className="size-6 shrink-0" />
                <a href="tel:+576025552334,4157" className="hover:underline underline-offset-4">
                  (602) 555 2334 ext. 4157
                </a>
              </li>
              <li className="flex items-center gap-3">
                <img src={iconoCorreo} alt="" className="size-6 shrink-0" />
                <a href="mailto:servicios-biblioteca@listas.icesi.edu.co" className="break-all hover:underline underline-offset-4">
                  servicios-biblioteca@listas.icesi.edu.co
                </a>
              </li>
              <li className="flex items-center gap-3">
                <img src={iconoUbicacion} alt="" className="size-6 shrink-0" />
                <span>Calle 18 No. 122-135, Cali, Colombia</span>
              </li>
            </ul>
          </div>

          {/* Horario */}
          <div className="flex w-full flex-col gap-6 self-start md:w-[300px]">
            <FooterTitle>Horario de atención</FooterTitle>
            <div className="flex flex-col gap-[13px] text-base text-white">
              {horario.map((h) => (
                <div key={h.dias} className="flex flex-col gap-1.5 leading-[1.3]">
                  <span>{h.dias}</span>
                  <span className="font-semibold">{h.horas}</span>
                </div>
              ))}
              <p className="font-extralight leading-normal">Jornada continua de lunes a sábado</p>
            </div>
          </div>
        </div>

        <hr className="border-0 border-t border-white" />

        <div className="flex flex-col gap-4 text-sm leading-[1.3] sm:flex-row sm:items-start sm:justify-between">
          <p>Universidad Icesi - Biblioteca</p>
          <a
            href="https://www.icesi.edu.co/politica-de-privacidad-de-los-sitios-web/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline underline-offset-4"
          >
            Políticas de privacidad
          </a>
        </div>
      </div>
    </footer>
  );
}
