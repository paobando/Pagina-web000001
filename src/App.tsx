import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import React, { useEffect } from 'react';
import { Header, Footer } from './components/Layout';
import Inicio from './pages/Inicio';
import { RecursosInformacion, BuscarTodo } from './pages/RecursosInformacion';
import { BasesDeDatos } from './pages/BasesDeDatos';
import { CatalogoPublico, RepositorioAudiovisual, GuiasTutoriales } from './pages/RecursosEspecializados';
import { RepositorioAcademico, RepositorioDatos } from './pages/Repositorios';
import { ServiciosPrestamos, ReservaSalas } from './pages/ServiciosPrestamos';
import { CulturaCreatividad, ExtensionCultural } from './pages/CulturaCreatividad';
import { Tocadiscos } from './pages/Tocadiscos';
import { CompraMaterial } from './pages/CompraMaterial';
import { PrestamoInterbibliotecario, PrestamoEquipos, PrestamoMaterial } from './pages/Prestamos';
import { ApoyoAcademico, FormacionInvestigacion } from './pages/ApoyoAcademico';
import { FormacionAsesoria, AnalisisSimilitud, VigilanciaEstrategica } from './pages/Formacion';
import { YoSoy, EstudianteDashboard, ProfesorDashboard, GraduadoDashboard } from './pages/YoSoy';
import { SobreBiblioteca, LaBiblioteca, PreguntasFrecuentes, Contacto, QuienesSomos, NoticiasNovedades } from './pages/SobreBiblioteca';
import NoticiaDetalle from './pages/NoticiaDetalle';
import Agenda, { EventoDetalle } from './pages/Agenda';
import Login from './pages/Login';
import { CategoriaBasesDatos } from './pages/CategoriasConvenios';
import AIChatBot from './components/AIChatBot';
import { TerritorioRecorrido } from './components/UI';
import { elementoDeRuta, varsDeElemento } from './constants/territorio';
import { motion, AnimatePresence } from 'motion/react';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    if (!hash) return;
    // La página nueva entra después de la animación de salida: se espera a que exista el ancla (máx. 2 s).
    let intentos = 0;
    const espera = window.setInterval(() => {
      const destino = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (destino) destino.scrollIntoView();
      if (destino || ++intentos > 20) window.clearInterval(espera);
    }, 100);
    return () => window.clearInterval(espera);
  }, [pathname, hash]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="flex-grow flex flex-col"
        style={varsDeElemento(elementoDeRuta(location.pathname)) as React.CSSProperties}
      >
        <Routes location={location}>
          <Route path="/" element={<Navigate to="/inicio" replace />} />
          <Route path="/inicio" element={<Inicio />} />
          
          {/* Recursos de información */}
          <Route path="/recursos-de-informacion" element={<RecursosInformacion />} />
          <Route path="/buscar-todo" element={<BuscarTodo />} />
          <Route path="/bases-de-datos" element={<BasesDeDatos />} />
          <Route path="/ciencias-de-la-salud" element={<CategoriaBasesDatos title="Ciencias de la salud" description="Recursos especializados en medicina, enfermería y ciencias básicas de la salud." />} />
          <Route path="/ciencias-humanas" element={<CategoriaBasesDatos title="Ciencias humanas" description="Bases de datos sobre psicología, sociología, artes y humanidades." />} />
          <Route path="/ingenieria-diseno-ciencias-aplicadas" element={<CategoriaBasesDatos title="Ingeniería y diseño" description="Recursos técnicos para ingeniería, diseño industrial y ciencias aplicadas." />} />
          <Route path="/multidisciplinares" element={<CategoriaBasesDatos title="Multidisciplinares" description="Grandes agregadores de contenido que cubren múltiples áreas del conocimiento." />} />
          <Route path="/negocios-y-economia" element={<CategoriaBasesDatos title="Negocios y economía" description="Bases de datos especializadas en administración, finanzas y mercadeo." />} />
          <Route path="/libros-electronicos" element={<Navigate to="/bases-de-datos" replace />} />
          
          <Route path="/catalogo-publico" element={<CatalogoPublico />} />
          <Route path="/repositorio-academico" element={<RepositorioAcademico />} />
          <Route path="/repositorio-institucional" element={<Navigate to="/repositorio-academico" replace />} />
          <Route path="/repositorio-audiovisual" element={<RepositorioAudiovisual />} />
          <Route path="/datover" element={<RepositorioDatos />} />
          <Route path="/guias-y-tutoriales" element={<GuiasTutoriales />} />
          
          {/* Servicios */}
          <Route path="/servicios" element={<ServiciosPrestamos />} />
          <Route path="/servicios-y-prestamos" element={<ServiciosPrestamos />} />
          <Route path="/reserva-de-salas" element={<ReservaSalas />} />
          <Route path="/prestamo-de-material-impreso" element={<PrestamoMaterial />} />
          <Route path="/prestamo-de-recursos-moviles" element={<PrestamoEquipos />} />
          <Route path="/prestamo-de-equipos" element={<Navigate to="/prestamo-de-recursos-moviles" replace />} />
          <Route path="/prestamo-interbibliotecario" element={<PrestamoInterbibliotecario />} />
          <Route path="/convenios-interbibliotecarios" element={<PrestamoInterbibliotecario />} />
          <Route path="/ruav" element={<PrestamoInterbibliotecario />} />
          <Route path="/alianza-4u" element={<PrestamoInterbibliotecario />} />
          <Route path="/convenios-nacionales" element={<PrestamoInterbibliotecario />} />
          <Route path="/cultura-y-creatividad" element={<CulturaCreatividad />} />
          <Route path="/extension-cultural" element={<ExtensionCultural />} />
          <Route path="/tocadiscos" element={<Tocadiscos />} />
          
          {/* Formación e investigación */}
          <Route path="/formacion-e-investigacion" element={<FormacionInvestigacion />} />
          <Route path="/apoyo-academico-e-investigacion" element={<ApoyoAcademico />} />
          <Route path="/formacion-y-asesoria" element={<FormacionAsesoria />} />
          <Route path="/check-bit" element={<AnalisisSimilitud />} />
          <Route path="/vigilancia-estrategica" element={<VigilanciaEstrategica />} />
          <Route path="/compra-de-material-bibliografico" element={<CompraMaterial />} />
          
          {/* Yo soy */}
          <Route path="/yo-soy" element={<YoSoy />} />
          <Route path="/yo-soy/estudiante" element={<EstudianteDashboard />} />
          <Route path="/yo-soy/profesor" element={<ProfesorDashboard />} />
          <Route path="/yo-soy/graduado" element={<GraduadoDashboard />} />
          
          {/* La biblioteca */}
          <Route path="/la-biblioteca" element={<LaBiblioteca />} />
          <Route path="/sobre-la-biblioteca" element={<SobreBiblioteca />} />
          <Route path="/quienes-somos" element={<QuienesSomos />} />
          <Route path="/noticias-y-novedades" element={<NoticiasNovedades />} />
          <Route path="/noticia/:id" element={<NoticiaDetalle />} />
          <Route path="/agenda" element={<Agenda />} />
          <Route path="/agenda/evento/:id" element={<EventoDetalle />} />
          <Route path="/login" element={<Login />} />
          <Route path="/preguntas-frecuentes" element={<PreguntasFrecuentes />} />
          <Route path="/contacto" element={<Contacto />} />
          
          {/* Fallback */}
          <Route path="*" element={<Navigate to="/inicio" replace />} />
        </Routes>
        {location.pathname !== '/inicio' && location.pathname !== '/login' && location.pathname !== '/' && <TerritorioRecorrido />}
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Header />
        <AnimatedRoutes />
        <Footer />
        <AIChatBot />
      </div>
    </Router>
  );
}
