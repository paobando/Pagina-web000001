import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GraduationCap, FileSearch, ShieldCheck, ShoppingCart, FileText, Globe, ArrowRight, Mail, Phone, Clock, CheckCircle, Calendar, User, Search, BookOpen, Video, MapPin, Award, Filter, HelpCircle, Check, ArrowLeft, Users, ExternalLink, X } from 'lucide-react';
import { PageHeader, WireframeCard, ServiceSLA, HubHighlights } from '../components/UI';
import { Link } from 'react-router-dom';

export function FormacionInvestigacion() {
  const services = [
    { 
      title: 'Formación y asesoría', 
      description: 'Talleres formativos en normas APA, gestores bibliográficos y asesorías personalizadas.', 
      path: '/formacion-y-asesoria', 
      icon: <GraduationCap /> 
    },
    { 
      title: 'Guías y tutoriales', 
      description: 'Instructivos paso a paso para el uso efectivo de bases de datos, catálogos y herramientas.', 
      path: '/guias-y-tutoriales', 
      icon: <BookOpen /> 
    },
    { 
      title: 'Análisis de similitud', 
      description: 'Validación de integridad académica y prevención de coincidencias textuales.', 
      path: '/check-bit', 
      icon: <ShieldCheck /> 
    },
    { 
      title: 'Vigilancia estratégica', 
      description: 'Estudios de tendencias científicas, patentes e inteligencia investigativa para proyectos.', 
      path: '/vigilancia-estrategica', 
      icon: <FileSearch /> 
    },
  ];

  return (
    <div>
      <PageHeader 
        title="Formación e investigación" 
        description="Acompañamos a estudiantes, docentes e investigadores en el fortalecimiento de competencias informacionales y análisis de impacto científico."
        breadcrumbs={[{ label: 'Formación e investigación' }]}
      />

      <HubHighlights popular={{ title: 'Asesoría en normas APA', note: 'Agenda 30 minutos con un bibliotecólogo.', path: '/formacion-y-asesoria' }} pillar="investigacion" />
      
      <section className="wireframe-section">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div key={service.path}>
              <WireframeCard {...service} />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-brand-light py-20 border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <span className="text-brand-blue font-black text-xs uppercase tracking-[0.4em] mb-2 block">Acompañamiento docente</span>
          <h2 className="text-3xl font-black text-brand-gray mb-6 tracking-tight">¿Eres profesor o investigador?</h2>
          <p className="text-gray-500 leading-relaxed mb-10 max-w-2xl mx-auto">
            Ofrecemos servicios diseñados específicamente para acompañar tus programas de docencia, elaboración de sílabos, vigilancia tecnológica y producción científica.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/yo-soy/profesor" className="bg-black text-white hover:bg-neutral-800 font-bold px-8 py-3.5 rounded-lg text-sm transition-colors shadow-sm">
              Ver servicios para profesores
            </Link>
            <Link to="/contacto" className="border border-gray-300 hover:border-black text-brand-gray font-bold px-8 py-3.5 rounded-lg text-sm transition-colors">
              Contactar a un especialista
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export const ApoyoAcademico = FormacionInvestigacion;

const CAPACITACIONES = [
  {
    id: 1,
    title: 'Taller: Citación y Referencias con Normas APA 7ma',
    organizer: 'Biblioteca Icesi',
    type: 'biblioteca',
    date: '15 Mayo, 2026',
    time: '10:00 AM - 12:00 PM',
    location: 'Sala de Co-creación (Piso L)',
    speaker: 'Elena María Vivas (Formadora)',
    desc: 'Aprende a estructurar tus trabajos académicos y citas bibliográficas bajo los lineamientos de APA 7ma, evitando el plagio de forma práctica.',
  },
  {
    id: 2,
    title: 'Búsqueda Científica Eficiente en IEEE Xplore',
    organizer: 'IEEE Xplore (Proveedor)',
    type: 'proveedor',
    date: '19 Mayo, 2026',
    time: '02:00 PM - 03:30 PM',
    location: 'En línea (Microsoft Teams)',
    speaker: 'Ing. Carlos Gómez (Especialista IEEE)',
    desc: 'Uso avanzado de términos de búsqueda, operadores booleanos y descarga de papers científicos en la plataforma IEEE para ingeniería.',
  },
  {
    id: 3,
    title: 'Gestión de Bibliografía con Zotero Avanzado',
    organizer: 'Biblioteca Icesi',
    type: 'biblioteca',
    date: '21 Mayo, 2026',
    time: '03:00 PM - 04:30 PM',
    location: 'Sala de cómputo · Sala General (Piso 2 - Biblioteca)',
    speaker: 'Andrés Felipe Solarte (Formador)',
    desc: 'Sincroniza tus referencias, organiza colecciones, crea grupos de colaboración y genera citas automáticas en tus documentos de texto.',
  },
  {
    id: 4,
    title: 'Estrategias de Investigación con Scopus y ScienceDirect',
    organizer: 'Elsevier / Scopus (Proveedor)',
    type: 'proveedor',
    date: '26 Mayo, 2026',
    time: '09:00 AM - 10:30 AM',
    location: 'En línea (Zoom)',
    speaker: 'Dra. Maria Clara Silva (Trainer Elsevier)',
    desc: 'Optimiza la búsqueda de fuentes de alto impacto, analiza co-citaciones, mide métricas de autor e identifica revistas de prestigio para publicar.',
  },
  {
    id: 5,
    title: 'Búsqueda de Patentes y Vigilancia con Derwent Innovation',
    organizer: 'Clarivate (Proveedor)',
    type: 'proveedor',
    date: '29 Mayo, 2026',
    time: '11:00 AM - 12:30 PM',
    location: 'En línea (Webex)',
    speaker: 'Dr. José Luis Rúa (Consultor Clarivate)',
    desc: 'Aprende cómo rastrear patentes mundiales, patentes equivalentes y realizar vigilancia tecnológica sobre tendencias competitivas de patentes.',
  },
  {
    id: 6,
    title: 'Búsqueda para Ciencias de la Salud (PubMed y ClinicalKey)',
    organizer: 'Biblioteca Icesi',
    type: 'biblioteca',
    date: '02 Junio, 2026',
    time: '08:00 AM - 10:00 AM',
    location: 'Sala de Aprendizaje Activo (Edificio Medicina)',
    speaker: 'Andrés Felipe Solarte (Especialista)',
    desc: 'Taller especializado en la formulación de búsquedas médicas estructuradas con términos MeSH en bases de datos clínicas.',
  }
];

const GROUP_WORKSHOP_FORM_URL = 'https://forms.office.com/r/icesi-talleres-grupales';

export function FormacionAsesoria() {
  const [activeTab, setActiveTab] = useState<'individual' | 'grupal' | 'abiertos'>('individual');

  // States for Custom Advisory Booking
  const [step, setStep] = useState(1);
  const [selectedTrainerId, setSelectedTrainerId] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const [bookingName, setBookingName] = useState('');
  const [bookingEmail, setBookingEmail] = useState('');
  const [bookingTopic, setBookingTopic] = useState('');
  const [bookingProfile, setBookingProfile] = useState('Estudiante Pregrado');
  const [bookingFaculty, setBookingFaculty] = useState('');

  // States for Open Workshops
  const [trainingFilter, setTrainingFilter] = useState<'todos' | 'biblioteca' | 'proveedor'>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [registeredTrainings, setRegisteredTrainings] = useState<number[]>([]);
  const [registeringId, setRegisteringId] = useState<number | null>(null);
  const [registerName, setRegisterName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerProfile, setRegisterProfile] = useState('Estudiante Pregrado');
  const [registerFaculty, setRegisterFaculty] = useState('');
  const [lastRegisteredWorkshop, setLastRegisteredWorkshop] = useState<string | null>(null);

  // Solo dos personas dictan las asesorías personalizadas
  const trainers = [
    {
      id: 'elena',
      name: 'Elena María Vivas',
      initials: 'EV',
      specialty: 'Citación, Humanidades y Negocios',
      coverage: 'Normas APA 7ma · Zotero y Mendeley · Scopus · EMIS · Ciencias Sociales y Economía',
      modality: 'Microsoft Teams o Piso 3 · Biblioteca',
      desc: 'Acompañamiento en normas de citación, estructuración de referencias, recursos socio-humanísticos y bases de datos financieras y legales.',
    },
    {
      id: 'andres',
      name: 'Andrés Felipe Solarte',
      initials: 'AS',
      specialty: 'Investigación, Salud e Ingeniería',
      coverage: 'PubMed · Cochrane · IEEE Xplore · ScienceDirect · Patentes · ORCID y Google Scholar',
      modality: 'Microsoft Teams o Piso 3 · Biblioteca',
      desc: 'Asesoría en ecuaciones de búsqueda sistemática, literatura científica y clínica, vigilancia de patentes y visibilidad de autores.',
    },
  ];

  const currentTrainer = trainers.find((t) => t.id === selectedTrainerId) ?? null;

  const filteredCapacitaciones = CAPACITACIONES.filter((cap) => {
    const matchesCategory = trainingFilter === 'todos' || cap.type === trainingFilter;
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      cap.title.toLowerCase().includes(query) ||
      cap.organizer.toLowerCase().includes(query) ||
      cap.speaker.toLowerCase().includes(query) ||
      cap.desc.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  const timeSlotsMorning = ['08:00 AM', '09:30 AM', '11:00 AM'];
  const timeSlotsAfternoon = ['02:00 PM', '03:30 PM', '05:00 PM'];

  // Mayo 2026 inicia viernes (4 espacios previos L-J)
  const calendarOffsetSlots = Array.from({ length: 4 });
  const calendarDays = Array.from({ length: 31 }, (_, i) => i + 1);
  const getDayOfWeek = (day: number) => (day - 1 + 4) % 7;

  const handleResetBooking = () => {
    setStep(1);
    setSelectedTrainerId(null);
    setSelectedDate(null);
    setSelectedTime(null);
    setBookingName('');
    setBookingEmail('');
    setBookingTopic('');
    setBookingProfile('Estudiante Pregrado');
    setBookingFaculty('');
  };

  return (
    <div className="bg-white">
      <PageHeader
        title="Formación y asesoría"
        description="Desarrolla habilidades para buscar, evaluar y referenciar información científica con el acompañamiento de nuestros especialistas."
        breadcrumbs={[{ label: 'Formación e investigación', path: '/formacion-e-investigacion' }, { label: 'Formación y asesoría' }]}
      />

      {/* Selector principal de modalidad */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            type="button"
            onClick={() => setActiveTab('individual')}
            className={`relative text-left p-6 border transition-all cursor-pointer flex items-start gap-4 ${
              activeTab === 'individual'
                ? 'bg-white border-brand-gray shadow-card'
                : 'bg-brand-light border-brand-border hover:border-brand-gray'
            }`}
          >
            {activeTab === 'individual' && <span className="absolute top-0 inset-x-0 h-1 bg-brand-blue" aria-hidden="true" />}
            <div className={`w-11 h-11 shrink-0 flex items-center justify-center ${activeTab === 'individual' ? 'bg-brand-blue text-white' : 'bg-white border border-brand-border text-brand-gray'}`}>
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="space-y-1 min-w-0">
              <span className="text-xs font-semibold text-brand-blue block">2 especialistas disponibles</span>
              <h2 className="text-base font-bold text-brand-gray leading-snug">Asesorías personalizadas</h2>
              <p className="text-xs text-brand-gray/75 leading-relaxed">
                Sesiones individuales de 45 minutos en búsqueda de información, gestores y citación.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('grupal')}
            className={`relative text-left p-6 border transition-all cursor-pointer flex items-start gap-4 ${
              activeTab === 'grupal'
                ? 'bg-white border-brand-gray shadow-card'
                : 'bg-brand-light border-brand-border hover:border-brand-gray'
            }`}
          >
            {activeTab === 'grupal' && <span className="absolute top-0 inset-x-0 h-1 bg-brand-blue" aria-hidden="true" />}
            <div className={`w-11 h-11 shrink-0 flex items-center justify-center ${activeTab === 'grupal' ? 'bg-brand-blue text-white' : 'bg-white border border-brand-border text-brand-gray'}`}>
              <Users className="w-5 h-5" />
            </div>
            <div className="space-y-1 min-w-0">
              <span className="text-xs font-semibold text-brand-blue block">Solicitud vía formulario</span>
              <h2 className="text-base font-bold text-brand-gray leading-snug">Talleres grupales</h2>
              <p className="text-xs text-brand-gray/75 leading-relaxed">
                Capacitaciones a la medida para asignaturas, semilleros o equipos de investigación.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('abiertos')}
            className={`relative text-left p-6 border transition-all cursor-pointer flex items-start gap-4 ${
              activeTab === 'abiertos'
                ? 'bg-white border-brand-gray shadow-card'
                : 'bg-brand-light border-brand-border hover:border-brand-gray'
            }`}
          >
            {activeTab === 'abiertos' && <span className="absolute top-0 inset-x-0 h-1 bg-brand-blue" aria-hidden="true" />}
            <div className={`w-11 h-11 shrink-0 flex items-center justify-center ${activeTab === 'abiertos' ? 'bg-brand-blue text-white' : 'bg-white border border-brand-border text-brand-gray'}`}>
              <Calendar className="w-5 h-5" />
            </div>
            <div className="space-y-1 min-w-0">
              <span className="text-xs font-semibold text-brand-blue block">{CAPACITACIONES.length} sesiones programadas</span>
              <h2 className="text-base font-bold text-brand-gray leading-snug">Talleres abiertos</h2>
              <p className="text-xs text-brand-gray/75 leading-relaxed">
                Sesiones abiertas de la biblioteca y webinars con proveedores científicos.
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* Contenido según modalidad */}
      <section className="wireframe-section pt-10 pb-20">
        <AnimatePresence mode="wait">
          {activeTab === 'individual' ? (
            <motion.div
              key="individual-advisory"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10"
            >
              {/* Columna lateral: temas + acceso directo a talleres grupales + condiciones */}
              <div className="lg:col-span-4 space-y-6">
                <div className="bg-white border border-brand-border p-6">
                  <h3 className="text-sm font-bold text-brand-gray mb-4 flex items-center gap-2">
                    <Award className="w-4 h-4 text-brand-blue" /> Qué trabajamos en la asesoría
                  </h3>
                  <ul className="space-y-3 text-xs">
                    {[
                      { t: 'Búsqueda en bases de datos', d: 'Ecuaciones booleanas y filtros en plataformas científicas.' },
                      { t: 'Gestores bibliográficos', d: 'Organización de fuentes y citas automáticas en Zotero o Mendeley.' },
                      { t: 'Normas de citación', d: 'Aplicación práctica de normas APA 7ma, IEEE o Vancouver.' },
                      { t: 'Visibilidad académica', d: 'Perfil ORCID, Google Scholar y selección de revistas.' },
                    ].map((topic, i) => (
                      <li key={i} className="pb-3 border-b border-brand-border last:border-b-0 last:pb-0">
                        <span className="font-bold text-brand-gray block mb-0.5">{topic.t}</span>
                        <span className="text-brand-gray/75 leading-relaxed">{topic.d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Acceso directo al formulario de talleres grupales */}
                <div className="bg-brand-gray text-white p-6 space-y-4">
                  <span className="text-xs font-bold text-brand-yellow block">Docentes y semilleros</span>
                  <h3 className="text-lg font-bold leading-snug">¿Necesitas un taller para todo tu grupo?</h3>
                  <p className="text-xs text-white/75 leading-relaxed">
                    Para sesiones con cursos o grupos de 5 o más personas, diligencia la solicitud en el formulario de talleres grupales.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href={GROUP_WORKSHOP_FORM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="wireframe-button-primary !bg-brand-yellow !text-black hover:!bg-white !text-xs"
                    >
                      Ir al formulario grupal <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setActiveTab('grupal')}
                      className="text-xs font-bold text-white/85 hover:text-white underline underline-offset-4 cursor-pointer"
                    >
                      Ver condiciones
                    </button>
                  </div>
                </div>

                <div className="bg-brand-light border border-brand-border p-6 space-y-2.5 text-xs text-brand-gray/80">
                  <h4 className="font-bold text-brand-gray flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-brand-blue" /> Ten en cuenta
                  </h4>
                  <p>· Atención de lunes a viernes por Microsoft Teams o en el Piso 3 de Biblioteca.</p>
                  <p>· Puedes cancelar o reprogramar hasta con 4 horas de anticipación.</p>
                </div>
              </div>

              {/* Columna principal: Agendamiento paso a paso */}
              <div className="lg:col-span-8">
                <div className="bg-white border border-brand-border">
                  <div className="bg-brand-blue p-6 text-white flex flex-wrap justify-between items-center gap-4">
                    <div>
                      <h2 className="text-xl font-bold">Agenda tu asesoría personalizada</h2>
                      <p className="text-white/80 text-xs mt-1">Elige una de nuestras dos especialistas, selecciona fecha y confirma tu cita.</p>
                    </div>
                    {step > 1 && (
                      <button
                        type="button"
                        onClick={handleResetBooking}
                        className="text-xs bg-white/15 hover:bg-white/25 border border-white/25 px-3 py-1.5 font-bold transition-colors cursor-pointer"
                      >
                        Reiniciar reserva
                      </button>
                    )}
                  </div>

                  <div className="p-6 sm:p-8">
                    {/* Indicador de pasos */}
                    <div className="flex items-center gap-4 mb-8 overflow-x-auto pb-2 border-b border-brand-border">
                      {[
                        { num: 1, label: 'Especialista (2)' },
                        { num: 2, label: 'Fecha y hora' },
                        { num: 3, label: 'Tus datos' },
                      ].map((s) => {
                        const isActive = step === s.num;
                        const isDone = step > s.num;
                        return (
                          <div key={s.num} className="flex items-center gap-2 shrink-0 pb-2">
                            <span
                              className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs border tabular-nums ${
                                isActive
                                  ? 'bg-brand-blue text-white border-brand-blue'
                                  : isDone
                                    ? 'bg-brand-blue/10 text-brand-blue border-brand-blue/30'
                                    : 'bg-brand-light text-brand-muted border-brand-border'
                              }`}
                            >
                              {isDone ? <Check className="w-3.5 h-3.5" /> : s.num}
                            </span>
                            <span className={`text-xs font-bold ${isActive ? 'text-brand-gray' : isDone ? 'text-brand-blue' : 'text-brand-muted'}`}>
                              {s.label}
                            </span>
                            {s.num < 3 && <span className="w-6 h-px bg-brand-border ml-2" aria-hidden="true" />}
                          </div>
                        );
                      })}
                    </div>

                    {/* Paso 1: 2 especialistas */}
                    {step === 1 && (
                      <motion.div initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} className="space-y-5">
                        <p className="text-sm text-brand-gray/80">
                          Contamos con <strong>dos especialistas de formación</strong> asignadas para dictar las asesorías individuales. Selecciona según tu tema o facultad:
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          {trainers.map((t) => (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => {
                                setSelectedTrainerId(t.id);
                                setStep(2);
                              }}
                              className={`group flex flex-col justify-between p-6 border text-left transition-all cursor-pointer ${
                                selectedTrainerId === t.id
                                  ? 'border-brand-blue bg-brand-blue/5'
                                  : 'border-brand-border bg-white hover:border-brand-gray'
                              }`}
                            >
                              <div className="space-y-4">
                                <div className="flex items-center gap-3.5">
                                  <span className="w-11 h-11 bg-brand-light border border-brand-border flex items-center justify-center font-bold text-sm text-brand-blue group-hover:bg-brand-blue group-hover:text-white group-hover:border-brand-blue transition-colors shrink-0">
                                    {t.initials}
                                  </span>
                                  <div>
                                    <h3 className="text-base font-bold text-brand-gray leading-snug">{t.name}</h3>
                                    <p className="text-xs font-semibold text-brand-blue">{t.specialty}</p>
                                  </div>
                                </div>

                                <p className="text-sm text-brand-gray/80 leading-relaxed">{t.desc}</p>

                                <div className="space-y-1.5 pt-3 border-t border-brand-border text-xs text-brand-muted">
                                  <p><strong className="text-brand-gray">Áreas:</strong> {t.coverage}</p>
                                  <p><strong className="text-brand-gray">Modalidad:</strong> {t.modality}</p>
                                </div>
                              </div>

                              <div className="mt-5 pt-3 border-t border-brand-border flex items-center justify-between text-xs font-bold text-brand-blue w-full">
                                <span>Ver horarios disponibles</span>
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                              </div>
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* Paso 2: Calendario y horarios */}
                    {step === 2 && currentTrainer && (
                      <motion.div initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                        <div className="flex flex-wrap items-center justify-between gap-2 bg-brand-light border border-brand-border px-4 py-3 text-xs">
                          <span>
                            Especialista seleccionada: <strong className="text-brand-gray">{currentTrainer.name}</strong> · {currentTrainer.specialty}
                          </span>
                          <button
                            type="button"
                            onClick={() => setStep(1)}
                            className="font-bold text-brand-blue hover:underline cursor-pointer"
                          >
                            Cambiar especialista
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                          <div className="md:col-span-7">
                            <h3 className="text-xs font-bold text-brand-gray mb-3 flex items-center gap-1.5">
                              <Calendar className="w-4 h-4 text-brand-blue" /> 1. Elige un día hábil de mayo de 2026
                            </h3>
                            <div className="border border-brand-border bg-brand-light/40 p-4">
                              <div className="grid grid-cols-7 gap-1.5 text-center mb-2">
                                {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => (
                                  <div key={i} className="text-xs font-bold text-brand-muted py-1">{d}</div>
                                ))}
                              </div>
                              <div className="grid grid-cols-7 gap-1.5">
                                {calendarOffsetSlots.map((_, i) => (
                                  <div key={`offset-${i}`} className="aspect-square" />
                                ))}
                                {calendarDays.map((day) => {
                                  const dayOfWeek = getDayOfWeek(day);
                                  const isWeekend = dayOfWeek === 5 || dayOfWeek === 6;
                                  const isSelected = selectedDate === day;
                                  return (
                                    <button
                                      key={`day-${day}`}
                                      type="button"
                                      disabled={isWeekend}
                                      onClick={() => setSelectedDate(day)}
                                      className={`aspect-square text-xs font-bold border transition-colors flex items-center justify-center tabular-nums ${
                                        isWeekend
                                          ? 'bg-brand-light text-brand-gray-200 border-transparent cursor-not-allowed'
                                          : isSelected
                                            ? 'bg-brand-blue text-white border-brand-blue cursor-pointer'
                                            : 'bg-white text-brand-gray border-brand-border hover:border-brand-blue cursor-pointer'
                                      }`}
                                    >
                                      {day}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                            <p className="text-xs text-brand-muted mt-2">
                              Las asesorías individuales se programan de lunes a viernes.
                            </p>
                          </div>

                          <div className="md:col-span-5 flex flex-col justify-between space-y-5">
                            <div>
                              <h3 className="text-xs font-bold text-brand-gray mb-3">2. Selecciona la hora</h3>
                              {selectedDate ? (
                                <div className="space-y-4">
                                  <p className="text-xs font-bold text-brand-blue">
                                    Día seleccionado: {selectedDate} de mayo
                                  </p>

                                  <div className="space-y-1.5">
                                    <span className="text-xs font-semibold text-brand-muted block">Jornada mañana</span>
                                    <div className="grid grid-cols-1 gap-1.5">
                                      {timeSlotsMorning.map((time) => (
                                        <button
                                          key={time}
                                          type="button"
                                          onClick={() => setSelectedTime(time)}
                                          className={`py-2.5 px-3 border text-xs font-bold transition-colors cursor-pointer text-left flex justify-between items-center tabular-nums ${
                                            selectedTime === time
                                              ? 'bg-brand-blue text-white border-brand-blue'
                                              : 'bg-white border-brand-border text-brand-gray hover:border-brand-blue'
                                          }`}
                                        >
                                          <span>{time}</span>
                                          {selectedTime === time && <Check className="w-3.5 h-3.5" />}
                                        </button>
                                      ))}
                                    </div>
                                  </div>

                                  <div className="space-y-1.5">
                                    <span className="text-xs font-semibold text-brand-muted block">Jornada tarde</span>
                                    <div className="grid grid-cols-1 gap-1.5">
                                      {timeSlotsAfternoon.map((time) => (
                                        <button
                                          key={time}
                                          type="button"
                                          onClick={() => setSelectedTime(time)}
                                          className={`py-2.5 px-3 border text-xs font-bold transition-colors cursor-pointer text-left flex justify-between items-center tabular-nums ${
                                            selectedTime === time
                                              ? 'bg-brand-blue text-white border-brand-blue'
                                              : 'bg-white border-brand-border text-brand-gray hover:border-brand-blue'
                                          }`}
                                        >
                                          <span>{time}</span>
                                          {selectedTime === time && <Check className="w-3.5 h-3.5" />}
                                        </button>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              ) : (
                                <div className="h-44 border border-dashed border-brand-border flex flex-col items-center justify-center text-center p-4 bg-brand-light/40">
                                  <Clock className="w-7 h-7 text-brand-muted mb-2" />
                                  <span className="text-xs text-brand-muted leading-relaxed">
                                    Selecciona primero un día en el calendario para ver las horas disponibles.
                                  </span>
                                </div>
                              )}
                            </div>

                            <div className="pt-4 border-t border-brand-border flex justify-between items-center gap-3">
                              <button
                                type="button"
                                onClick={() => setStep(1)}
                                className="text-xs font-bold text-brand-muted hover:text-brand-gray cursor-pointer"
                              >
                                Regresar
                              </button>
                              <button
                                type="button"
                                disabled={!selectedDate || !selectedTime}
                                onClick={() => setStep(3)}
                                className={`wireframe-button-primary ${(!selectedDate || !selectedTime) ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                              >
                                Siguiente paso
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* Paso 3: Datos de confirmación */}
                    {step === 3 && currentTrainer && (
                      <motion.div initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                        <div className="bg-brand-light p-5 border border-brand-border flex flex-col sm:flex-row justify-between gap-4">
                          <div className="space-y-1">
                            <span className="text-xs font-semibold text-brand-blue block">Resumen de tu cita</span>
                            <h4 className="font-bold text-brand-gray text-base">{currentTrainer.name}</h4>
                            <p className="text-xs text-brand-muted">{currentTrainer.specialty}</p>
                          </div>
                          <div className="border-t sm:border-t-0 sm:border-l border-brand-border pt-3 sm:pt-0 sm:pl-5 flex flex-col justify-center gap-1 text-xs font-semibold text-brand-gray">
                            <span className="inline-flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5 text-brand-blue" /> {selectedDate} de mayo de 2026
                            </span>
                            <span className="inline-flex items-center gap-1.5 tabular-nums">
                              <Clock className="w-3.5 h-3.5 text-brand-blue" /> {selectedTime}
                            </span>
                          </div>
                        </div>

                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            if (bookingName.trim() && bookingEmail.trim() && bookingTopic.trim()) {
                              setStep(4);
                            }
                          }}
                          className="space-y-4"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                              <label className="text-xs font-bold text-brand-gray">Nombre completo *</label>
                              <input
                                type="text"
                                required
                                value={bookingName}
                                onChange={(e) => setBookingName(e.target.value)}
                                placeholder="Ej. Isabella Martínez"
                                className="wireframe-input py-2.5 text-xs"
                              />
                            </div>
                            <div className="space-y-1.5">
                              <label className="text-xs font-bold text-brand-gray">Correo institucional *</label>
                              <input
                                type="email"
                                required
                                value={bookingEmail}
                                onChange={(e) => setBookingEmail(e.target.value)}
                                placeholder="usuario@u.icesi.edu.co"
                                className="wireframe-input py-2.5 text-xs"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                              <label className="text-xs font-bold text-brand-gray">Rol en la Universidad *</label>
                              <select
                                value={bookingProfile}
                                onChange={(e) => setBookingProfile(e.target.value)}
                                className="wireframe-input py-2.5 text-xs bg-white"
                              >
                                <option>Estudiante Pregrado</option>
                                <option>Estudiante Posgrado</option>
                                <option>Profesor de Planta</option>
                                <option>Profesor Hora Cátedra</option>
                                <option>Investigador</option>
                                <option>Graduado Icesi</option>
                              </select>
                            </div>
                            <div className="space-y-1.5">
                              <label className="text-xs font-bold text-brand-gray">Facultad o programa académico</label>
                              <input
                                type="text"
                                value={bookingFaculty}
                                onChange={(e) => setBookingFaculty(e.target.value)}
                                placeholder="Ej. Ingeniería de Sistemas"
                                className="wireframe-input py-2.5 text-xs"
                              />
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-xs font-bold text-brand-gray">Tema o consulta específica *</label>
                            <textarea
                              required
                              value={bookingTopic}
                              onChange={(e) => setBookingTopic(e.target.value)}
                              placeholder="Describe brevemente en qué tema o base de datos necesitas apoyo..."
                              className="wireframe-input py-2.5 text-xs min-h-[90px]"
                            />
                          </div>

                          <div className="flex gap-4 pt-4 border-t border-brand-border">
                            <button
                              type="button"
                              onClick={() => setStep(2)}
                              className="wireframe-button-secondary flex-1 cursor-pointer"
                            >
                              Regresar
                            </button>
                            <button
                              type="submit"
                              className="wireframe-button-primary flex-1 cursor-pointer"
                            >
                              Confirmar asesoría
                            </button>
                          </div>
                        </form>
                      </motion.div>
                    )}

                    {/* Paso 4: Confirmación */}
                    {step === 4 && currentTrainer && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="py-6 max-w-md mx-auto text-center space-y-6"
                      >
                        <div className="w-12 h-12 bg-tierra/15 text-tierra-ink rounded-full flex items-center justify-center mx-auto">
                          <Check className="w-6 h-6" />
                        </div>
                        <div className="space-y-2">
                          <h3 className="text-xl font-bold text-brand-gray">Asesoría confirmada</h3>
                          <p className="text-sm text-brand-gray/75">
                            Reservamos tu cita con <strong>{currentTrainer.name}</strong> y enviamos el enlace de conexión a <strong>{bookingEmail}</strong>.
                          </p>
                        </div>

                        <dl className="bg-brand-light border border-brand-border p-5 text-left space-y-2.5 text-xs">
                          <div className="flex justify-between gap-4">
                            <dt className="text-brand-muted">Especialista</dt>
                            <dd className="font-bold text-brand-gray">{currentTrainer.name}</dd>
                          </div>
                          <div className="flex justify-between gap-4">
                            <dt className="text-brand-muted">Fecha y hora</dt>
                            <dd className="font-bold text-brand-blue tabular-nums">{selectedDate} de mayo · {selectedTime}</dd>
                          </div>
                          <div className="flex justify-between gap-4">
                            <dt className="text-brand-muted">Modalidad</dt>
                            <dd className="font-semibold text-brand-gray">{currentTrainer.modality}</dd>
                          </div>
                          <div className="flex justify-between gap-4">
                            <dt className="text-brand-muted">Solicitante</dt>
                            <dd className="font-medium text-brand-gray">{bookingName}</dd>
                          </div>
                        </dl>

                        <button
                          type="button"
                          onClick={handleResetBooking}
                          className="wireframe-button-secondary w-full cursor-pointer"
                        >
                          Agendar otra asesoría
                        </button>
                      </motion.div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : activeTab === 'grupal' ? (
            /* TALLERES GRUPALES: Redirección directa a formulario externo */
            <motion.div
              key="group-workshops-redirect"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="space-y-10"
            >
              {/* Banner protagonista hacia el formulario de solicitud */}
              <div className="bg-brand-gray text-white p-8 md:p-12 relative overflow-hidden">
                <span className="absolute top-0 inset-x-0 h-1 bg-brand-blue" aria-hidden="true" />
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-8 space-y-4">
                    <span className="text-xs font-bold text-brand-yellow block">
                      Soporte para cursos, semilleros y grupos de investigación
                    </span>
                    <h2 className="text-2xl md:text-3xl font-bold leading-snug text-balance">
                      Solicita un taller grupal a través del formulario institucional
                    </h2>
                    <p className="text-sm md:text-base text-white/80 leading-relaxed max-w-2xl">
                      Las solicitudes de talleres grupales se gestionan en nuestro formulario dedicado para coordinar disponibilidad de sala, horario y contenidos con el equipo de formación.
                    </p>
                  </div>
                  <div className="lg:col-span-4 flex lg:justify-end">
                    <a
                      href={GROUP_WORKSHOP_FORM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="wireframe-button-primary !bg-brand-yellow !text-black hover:!bg-white !h-12 !px-6"
                    >
                      Ir al formulario de solicitud <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Temáticas */}
                <div className="lg:col-span-7 bg-white border border-brand-border p-8 space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-brand-gray">Temáticas disponibles para tu grupo</h3>
                    <p className="text-sm text-brand-gray/75 mt-1">
                      Adaptamos la sesión al nivel del curso (pregrado, posgrado o semillero) y a las fuentes de tu facultad.
                    </p>
                  </div>
                  <div className="divide-y divide-brand-border">
                    {[
                      {
                        title: 'Búsqueda en bases de datos especializadas',
                        desc: 'Ecuaciones de búsqueda, operadores booleanos y filtros en Scopus, Web of Science, PubMed o IEEE.',
                      },
                      {
                        title: 'Gestores de referencias (Zotero y Mendeley)',
                        desc: 'Captura automática de fuentes, organización en colecciones y citación dinámica en Word o Google Docs.',
                      },
                      {
                        title: 'Normas de citación y estilo académico',
                        desc: 'Aplicación práctica de APA 7ma, IEEE o Vancouver para prevenir errores de citación.',
                      },
                      {
                        title: 'Vigilancia tecnológica y patentes',
                        desc: 'Exploración de tendencias científicas, métricas de impacto y bases de patentes.',
                      },
                      {
                        title: 'Visibilidad científica e identidad digital',
                        desc: 'Configuración de ORCID, Google Scholar y criterios para elegir revistas indexadas.',
                      },
                    ].map((topic, i) => (
                      <div key={i} className="py-4 first:pt-0 last:pb-0 flex gap-3 items-start">
                        <CheckCircle className="w-4 h-4 text-brand-blue mt-1 shrink-0" />
                        <div>
                          <h4 className="text-sm font-bold text-brand-gray">{topic.title}</h4>
                          <p className="text-xs text-brand-gray/75 mt-0.5 leading-relaxed">{topic.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Condiciones y requisitos antes de diligenciar */}
                <div className="lg:col-span-5 bg-brand-light border border-brand-border p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-5">
                    <h3 className="text-xl font-bold text-brand-gray">Ten en cuenta antes de solicitar</h3>
                    <dl className="space-y-4 text-sm">
                      <div className="border-t border-brand-border pt-3">
                        <dt className="font-bold text-brand-gray">Grupo mínimo</dt>
                        <dd className="text-xs text-brand-gray/75 mt-0.5">
                          Se requieren al menos 5 participantes confirmados para programar una sesión grupal.
                        </dd>
                      </div>
                      <div className="border-t border-brand-border pt-3">
                        <dt className="font-bold text-brand-gray">Anticipación</dt>
                        <dd className="text-xs text-brand-gray/75 mt-0.5">
                          Envía la solicitud con mínimo 3 días hábiles de antelación para preparar los ejercicios del curso.
                        </dd>
                      </div>
                      <div className="border-t border-brand-border pt-3">
                        <dt className="font-bold text-brand-gray">Modalidad y espacio</dt>
                        <dd className="text-xs text-brand-gray/75 mt-0.5">
                          Disponible en sala de cómputo de la Biblioteca, en el salón habitual de clase o en línea por Teams.
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <a
                    href={GROUP_WORKSHOP_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="wireframe-button-primary w-full justify-center"
                  >
                    Abrir formulario de talleres grupales <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ) : (
            /* TALLERES ABIERTOS */
            <motion.div
              key="open-workshops"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
            >
              {lastRegisteredWorkshop && (
                <div className="bg-tierra/10 border border-tierra/30 px-5 py-3.5 flex items-center justify-between gap-4 text-xs">
                  <span className="text-brand-gray">
                    <strong className="text-tierra-ink">Inscripción registrada:</strong> te enviamos los datos de acceso para <strong>{lastRegisteredWorkshop}</strong> a tu correo institucional.
                  </span>
                  <button
                    type="button"
                    onClick={() => setLastRegisteredWorkshop(null)}
                    className="text-brand-muted hover:text-brand-gray cursor-pointer"
                    aria-label="Cerrar aviso"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Buscador y filtros */}
              <div className="bg-brand-light border border-brand-border p-4 md:p-5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
                <div className="relative flex-grow max-w-xl">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-muted w-4 h-4" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar talleres por título, ponente o tema (Zotero, APA, Scopus)..."
                    className="w-full bg-white border border-brand-border pl-10 pr-16 py-2.5 text-xs focus:outline-none focus:border-brand-blue"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-brand-muted hover:text-brand-gray cursor-pointer"
                    >
                      Limpiar
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {[
                    { label: 'Todas', value: 'todos', count: CAPACITACIONES.length },
                    { label: 'De Biblioteca', value: 'biblioteca', count: CAPACITACIONES.filter((c) => c.type === 'biblioteca').length },
                    { label: 'Con Proveedores', value: 'proveedor', count: CAPACITACIONES.filter((c) => c.type === 'proveedor').length },
                  ].map((btn) => (
                    <button
                      key={btn.value}
                      type="button"
                      onClick={() => setTrainingFilter(btn.value as 'todos' | 'biblioteca' | 'proveedor')}
                      className={`px-3.5 py-2 text-xs font-bold border transition-colors cursor-pointer flex items-center gap-1.5 ${
                        trainingFilter === btn.value
                          ? 'bg-black border-black text-white'
                          : 'bg-white border-brand-border text-brand-gray hover:border-black'
                      }`}
                    >
                      <span>{btn.label}</span>
                      <span className="opacity-70 tabular-nums">({btn.count})</span>
                    </button>
                  ))}
                </div>
              </div>

              {filteredCapacitaciones.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredCapacitaciones.map((cap) => {
                    const isRegistered = registeredTrainings.includes(cap.id);
                    return (
                      <div
                        key={cap.id}
                        className="relative bg-white border border-brand-border p-6 flex flex-col justify-between gap-5"
                      >
                        <span
                          className={`absolute top-0 inset-x-0 h-1 ${cap.type === 'biblioteca' ? 'bg-brand-blue' : 'bg-aire'}`}
                          aria-hidden="true"
                        />

                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2 text-xs text-brand-muted">
                            <span className="font-semibold text-brand-gray">{cap.organizer}</span>
                            <span>{cap.date}</span>
                          </div>

                          <h3 className="text-lg font-bold text-brand-gray leading-snug">{cap.title}</h3>
                          <p className="text-sm text-brand-gray/75 leading-relaxed">{cap.desc}</p>

                          <div className="space-y-1.5 border-t border-brand-border pt-3 text-xs text-brand-muted">
                            <p className="flex items-center gap-2">
                              <Clock className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                              <span>{cap.time}</span>
                            </p>
                            <p className="flex items-center gap-2">
                              {cap.location.toLowerCase().includes('línea') || cap.location.toLowerCase().includes('zoom') || cap.location.toLowerCase().includes('teams') ? (
                                <Video className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                              ) : (
                                <MapPin className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                              )}
                              <span className="truncate">{cap.location}</span>
                            </p>
                            <p className="flex items-center gap-2">
                              <User className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                              <span className="truncate">{cap.speaker}</span>
                            </p>
                          </div>
                        </div>

                        {isRegistered ? (
                          <div className="w-full bg-tierra/10 text-tierra-ink border border-tierra/30 py-2.5 text-center text-xs font-bold flex items-center justify-center gap-1.5">
                            <CheckCircle className="w-4 h-4" />
                            Inscrito al taller
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setRegisteringId(cap.id)}
                            className="wireframe-button-secondary w-full cursor-pointer"
                          >
                            Inscribirme al taller
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="border border-dashed border-brand-border text-center py-16 px-4 bg-brand-light/40">
                  <BookOpen className="w-10 h-10 text-brand-muted mx-auto mb-3" />
                  <h4 className="text-base font-bold text-brand-gray">No se encontraron talleres</h4>
                  <p className="text-xs text-brand-muted mt-1 max-w-sm mx-auto">
                    Prueba con otro término de búsqueda o cambia el filtro superior.
                  </p>
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="mt-4 wireframe-button-secondary cursor-pointer"
                    >
                      Limpiar búsqueda
                    </button>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Modal de Inscripción a taller abierto */}
        <AnimatePresence>
          {registeringId !== null && (() => {
            const selectedCap = CAPACITACIONES.find((c) => c.id === registeringId);
            if (!selectedCap) return null;
            return (
              <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 12 }}
                  className="bg-white border border-brand-border shadow-2xl max-w-md w-full overflow-hidden"
                >
                  <div className="bg-brand-blue p-6 text-white relative">
                    <button
                      type="button"
                      onClick={() => setRegisteringId(null)}
                      className="absolute top-4 right-4 text-white/80 hover:text-white cursor-pointer"
                      aria-label="Cerrar"
                    >
                      <X className="w-5 h-5" />
                    </button>
                    <span className="text-xs font-semibold text-brand-yellow block mb-1">Inscripción a taller abierto</span>
                    <h3 className="text-lg font-bold leading-snug pr-6">{selectedCap.title}</h3>
                    <p className="text-white/80 text-xs mt-2 flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5" /> {selectedCap.date} · {selectedCap.time}
                    </p>
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (registerName.trim() && registerEmail.trim()) {
                        setRegisteredTrainings([...registeredTrainings, selectedCap.id]);
                        setLastRegisteredWorkshop(selectedCap.title);
                        setRegisteringId(null);
                        setRegisterName('');
                        setRegisterEmail('');
                      }
                    }}
                    className="p-6 space-y-4"
                  >
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-brand-gray">Nombre completo *</label>
                      <input
                        type="text"
                        required
                        value={registerName}
                        onChange={(e) => setRegisterName(e.target.value)}
                        placeholder="Ej. Juan Pérez"
                        className="wireframe-input py-2.5 text-xs"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-brand-gray">Correo institucional *</label>
                      <input
                        type="email"
                        required
                        value={registerEmail}
                        onChange={(e) => setRegisterEmail(e.target.value)}
                        placeholder="usuario@u.icesi.edu.co"
                        className="wireframe-input py-2.5 text-xs"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-brand-gray">Rol *</label>
                        <select
                          value={registerProfile}
                          onChange={(e) => setRegisterProfile(e.target.value)}
                          className="wireframe-input py-2.5 text-xs bg-white"
                        >
                          <option>Estudiante Pregrado</option>
                          <option>Estudiante Posgrado</option>
                          <option>Docente</option>
                          <option>Investigador</option>
                          <option>Graduado</option>
                        </select>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-brand-gray">Programa o facultad</label>
                        <input
                          type="text"
                          value={registerFaculty}
                          onChange={(e) => setRegisterFaculty(e.target.value)}
                          placeholder="Ej. Medicina, Diseño"
                          className="wireframe-input py-2.5 text-xs"
                        />
                      </div>
                    </div>

                    <div className="flex gap-3 pt-4 border-t border-brand-border">
                      <button
                        type="button"
                        onClick={() => setRegisteringId(null)}
                        className="wireframe-button-secondary flex-1 cursor-pointer"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        className="wireframe-button-primary flex-1 cursor-pointer"
                      >
                        Confirmar inscripción
                      </button>
                    </div>
                  </form>
                </motion.div>
              </div>
            );
          })()}
        </AnimatePresence>

        <div className="max-w-4xl mx-auto mt-16">
          <ServiceSLA
            title="ANS: Formación y Acompañamiento Académico"
            items={[
              { compromiso: 'Confirmación de asesorías personalizadas con nuestras dos especialistas', tiempo: 'Inmediata', canal: 'Agenda en línea' },
              { compromiso: 'Respuesta a solicitudes de talleres grupales para cursos o semilleros', tiempo: '3 días hábiles', canal: 'Formulario de solicitud grupal' },
              { compromiso: 'Envío de material complementario o grabación tras la sesión', tiempo: '24 horas hábiles', canal: 'Correo del especialista asignado' },
            ]}
          />
        </div>
      </section>
    </div>
  );
}

export function VigilanciaEstrategica() {
  return (
    <div>
      <PageHeader 
        title="Vigilancia estratégica" 
        description="Analizamos tendencias y producimos inteligencia investigativa para fortalecer la toma de decisiones académicas."
        breadcrumbs={[{ label: 'Formación e investigación', path: '/formacion-e-investigacion' }, { label: 'Vigilancia estratégica' }]}
      />
      
      <section className="wireframe-section">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          <div className="space-y-8">
            <h2 className="text-3xl font-black text-brand-gray tracking-tight uppercase text-xs tracking-[0.2em] text-brand-blue">Inteligencia Investigativa</h2>
            <p className="text-gray-500 text-lg leading-relaxed">
              El servicio de Vigilancia Estratégica busca identificar, capturar y analizar información científica y tecnológica relevante para los grupos de investigación y las facultades de la universidad.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: 'Estados del arte', desc: 'Revisiones exhaustivas sobre temas específicos de investigación.' },
                { title: 'Análisis bibliométrico', desc: 'Medición del impacto y visibilidad de la producción científica.' },
                { title: 'Alertas de convocatorias', desc: 'Identificación de oportunidades de financiación externa.' },
                { title: 'Tendencias emergentes', desc: 'Reportes sobre nuevas áreas del conocimiento y tecnologías.' },
              ].map((item, i) => (
                <div key={i} className="p-6 border border-brand-border bg-brand-light">
                  <h4 className="font-bold text-brand-gray mb-2">{item.title}</h4>
                  <p className="text-xs text-gray-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-brand-gray text-white p-10 rounded-sm">
            <h3 className="text-xl font-bold mb-8">Solicitud de informe</h3>
            <p className="text-sm text-gray-500 mb-8 leading-relaxed">
              Este servicio está dirigido principalmente a directores de programas, grupos de investigación y líderes de proyectos institucionales.
            </p>
            <form className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Facultad / Unidad</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 p-3 text-sm focus:outline-none focus:border-brand-yellow transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Tema o área de interés</label>
                <textarea className="w-full bg-white/5 border border-white/10 p-3 text-sm focus:outline-none focus:border-brand-yellow transition-colors h-32"></textarea>
              </div>
              <button className="wireframe-button-primary w-full py-4 text-xs">Enviar solicitud de análisis</button>
            </form>
          </div>
        </div>
        
        <div className="bg-brand-light p-12 border border-brand-border flex flex-col items-center text-center mb-12">
          <FileSearch className="w-12 h-12 text-brand-blue mb-6" />
          <h3 className="text-2xl font-bold mb-4">Reportes de Vigilancia</h3>
          <p className="text-gray-500 text-sm max-w-2xl mb-8">
            Consulta los últimos informes públicos sobre tendencias globales en educación superior, tecnología y bibliometría producidos por nuestro equipo.
          </p>
          <Link to="/recursos-de-informacion" className="text-brand-blue font-bold text-sm uppercase tracking-widest flex items-center gap-2 hover:translate-x-1 transition-transform">Ir al repositorio de informes <ArrowRight className="w-4 h-4" /></Link>
        </div>

        <div className="max-w-4xl mx-auto">
          <ServiceSLA 
            title="SLA: Vigilancia Tecnológica e Inteligencia Investigativa"
            items={[
              { compromiso: 'Evaluación inicial de viabilidad técnica y temática del reporte', tiempo: '3 días hábiles', canal: 'Formulario de Solicitud / Teams' },
              { compromiso: 'Entrega formal del informe de Vigilancia Tecnológica finalizado', tiempo: '10 a 15 días hábiles', canal: 'Especialista de Referencia (Correo)' },
              { compromiso: 'Asesoría remota para aclaración de resultados del estado del arte', tiempo: '48 horas de preaviso', canal: 'Agendamiento virtual Teams' }
            ]}
          />
        </div>
      </section>
    </div>
  );
}

export function CompraMaterial() {
  return (
    <div>
      <PageHeader 
        title="Compra de material bibliográfico" 
        description="Participa en el crecimiento de nuestra colección sugiriendo la compra de nuevos libros y recursos para docencia e investigación."
        breadcrumbs={[{ label: 'Servicios', path: '/servicios' }, { label: 'Compra de material' }]}
      />
      
      <section className="wireframe-section">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1 space-y-8">
            <div className="wireframe-card p-8 bg-brand-light">
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2"><ShoppingCart className="w-5 h-5 text-brand-blue" /> Criterios base de compra</h3>
              <ul className="space-y-4 text-xs text-gray-500">
                <li className="flex gap-3">
                  <span className="text-emerald-600 font-black">•</span>
                  <p>Prioridad para material solicitado en sílabos de cursos vigentes.</p>
                </li>
                <li className="flex gap-3">
                  <span className="text-emerald-600 font-black">•</span>
                  <p>Adquisición de libros electrónicos preferiblemente sobre material impreso.</p>
                </li>
                <li className="flex gap-3">
                  <span className="text-emerald-600 font-black">•</span>
                  <p>Evaluación de pertinencia académica y disponibilidad presupuestal.</p>
                </li>
              </ul>
            </div>
            
            <div className="p-8 border-2 border-dashed border-brand-border rounded-xl">
              <h3 className="text-lg font-bold mb-4">¿Ya revisaste el catálogo?</h3>
              <p className="text-sm text-gray-500 mb-6">Antes de solicitar una compra, por favor verifica que el material no se encuentre ya disponible en nuestras colecciones físicas o digitales.</p>
              <Link to="/catalogo-publico" className="bg-black text-white hover:bg-neutral-800 font-bold px-6 py-3 rounded-lg w-full text-xs text-center block transition-colors">
                Abrir catálogo público (EDS)
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white border border-brand-border p-10 shadow-sm rounded-xl">
              <h2 className="text-2xl font-black text-brand-gray mb-10 tracking-tight">Formulario de sugerencia</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Título del recurso *</label>
                  <input type="text" className="wireframe-input py-3" placeholder="Nombre completo de la obra" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Autor(es) / Editor</label>
                  <input type="text" className="wireframe-input py-3" placeholder="Apellidos, Nombres" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">ISBN / ISSN</label>
                  <input type="text" className="wireframe-input py-3" placeholder="978-..." />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Formato preferido</label>
                  <select className="wireframe-input py-3">
                    <option>Digital (E-book)</option>
                    <option>Físico (Impreso)</option>
                    <option>Cualquiera</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2 mb-10">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Justificación académica o curso asociado</label>
                <textarea className="wireframe-input py-3 h-32" placeholder="Indica el curso, programa académico o línea de investigación donde se requiere..."></textarea>
              </div>
              <div className="flex justify-end pt-6 border-t border-brand-border">
                <button className="bg-black text-white hover:bg-neutral-800 font-bold px-12 py-4 rounded-lg text-sm transition-colors cursor-pointer shadow-sm">
                  Enviar sugerencia de compra
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pb-12">
           {[
             { step: '01', title: 'Solicitud', desc: 'El usuario envía el formulario con los detalles del material.' },
             { step: '02', title: 'Evaluación', desc: 'Se revisa la pertinencia, costo y disponibilidad con proveedores.' },
             { step: '03', title: 'Procesamiento', desc: 'Si se aprueba, se realiza la compra y se cataloga el recurso.' },
           ].map(s => (
             <div key={s.step} className="flex gap-4 items-center bg-white p-6 border border-brand-border rounded-xl">
                <div className="w-8 h-8 rounded-full bg-emerald-600 text-white font-black text-xs flex items-center justify-center shrink-0">
                  {s.step}
                </div>
                <div>
                  <h4 className="font-bold text-brand-gray text-sm">{s.title}</h4>
                  <p className="text-xs text-gray-500 leading-tight mt-0.5">{s.desc}</p>
                </div>
             </div>
           ))}
        </div>

        <div className="max-w-4xl mx-auto mt-12">
          <ServiceSLA 
            title="SLA: Adquisición de Nuevos Recursos y Material Bibliográfico"
            items={[
              { compromiso: 'Evaluación de pertinencia de la sugerencia hecha por el usuario', tiempo: '3 días hábiles', canal: 'Formulario de sugerencia en línea' },
              { compromiso: 'Adquisición y activación de recursos y libros electrónicos (E-books)', tiempo: '5 a 10 días hábiles', canal: 'Catálogo de recursos / Alerta de Correo' },
              { compromiso: 'Compra, catalogación física y habilitación de material impreso nacional o importado', tiempo: '30 a 60 días calendario', canal: 'Alerta de disponibilidad física' }
            ]}
          />
        </div>
      </section>
    </div>
  );
}

export function CheckBit() {
  return (
    <div>
      <PageHeader 
        title="Análisis de similitud" 
        description="Servicio de revisión de similitud de textos para apoyar la integridad académica y el correcto uso de citas."
        breadcrumbs={[{ label: 'Formación e investigación', path: '/formacion-e-investigacion' }, { label: 'Análisis de similitud' }]}
      />
      
      <section className="wireframe-section">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white border border-brand-border p-12 mb-12">
            <h2 className="text-2xl font-black text-brand-gray mb-6 tracking-tight">¿En qué consiste el servicio?</h2>
            <p className="text-gray-500 leading-relaxed mb-8">
              Utilizamos herramientas especializadas para identificar coincidencias entre tu documento y millones de fuentes académicas y web, ayudándote a verificar que todas las referencias estén correctamente citadas.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-brand-light text-brand-blue flex items-center justify-center rounded-sm shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Integridad</h4>
                  <p className="text-xs text-gray-500">Promueve la honestidad académica en la producción de textos.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-brand-light text-brand-blue flex items-center justify-center rounded-sm shrink-0">
                  <FileSearch className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Verificación</h4>
                  <p className="text-xs text-gray-500">Identifica posibles omisiones en la citación de fuentes.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-brand-blue p-12 text-white rounded-sm text-center mb-12">
            <h3 className="text-2xl font-bold mb-4">¿Cómo solicitar la revisión?</h3>
            <p className="text-white/80 mb-8 max-w-lg mx-auto">Envía tu documento al correo institucional del servicio y recibe el informe de similitud en un plazo de 24 a 48 horas.</p>
            <div className="flex flex-col md:flex-row justify-center gap-6">
              <div className="flex items-center gap-3 bg-white/10 px-6 py-3 rounded-sm">
                <Mail className="w-5 h-5 text-brand-yellow" />
                <span className="font-bold">checkbit@icesi.edu.co</span>
              </div>
              <button className="bg-brand-yellow text-brand-gray px-8 py-3 font-bold hover:opacity-90 transition-all">
                Ver guía de envío
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <ServiceSLA 
            title="SLA: Servicio de Análisis de Similitud e Integridad Académica"
            items={[
              { compromiso: 'Emisión de informe detallado de similitud de textos', tiempo: '24 a 48 horas hábiles', canal: 'checkbit@icesi.edu.co' },
              { compromiso: 'Agendamiento para asesoría interpretativa de coincidencias', tiempo: '24 horas de antelación', canal: 'Oficina de Referencia / Teams' },
              { compromiso: 'Formatos admitidos para el procesamiento de archivos', tiempo: 'Inmediato (PDF, DOCX, TXT)', canal: 'Canal de recepción del correo' }
            ]}
          />
        </div>
      </section>
    </div>
  );
}
