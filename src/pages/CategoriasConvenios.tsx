import { useState, useMemo, useEffect } from 'react';
import { Search, Database, ArrowRight, Filter, ChevronDown, ExternalLink, X, Building, CheckCircle, MapPin } from 'lucide-react';
import { PageHeader } from '../components/UI';
import { Link } from 'react-router-dom';

// Recursos de ejemplo por área (nombres reales de bases de datos comunes en bibliotecas universitarias).
const AREA_DBS: Record<string, { name: string; note: string; open?: boolean }[]> = {
  'Ciencias de la salud': [
    { name: 'ClinicalKey', note: 'Libros, revistas y guías clínicas de Elsevier.' },
    { name: 'PubMed', note: 'Literatura biomédica de la Biblioteca Nacional de Medicina de EE. UU.', open: true },
    { name: 'UpToDate', note: 'Apoyo a la decisión clínica, actualizado por especialistas.' },
    { name: 'APA PsycInfo', note: 'Psicología y ciencias del comportamiento.' },
  ],
  'Ciencias humanas': [
    { name: 'JSTOR', note: 'Revistas y libros de humanidades y ciencias sociales.' },
    { name: 'SciELO', note: 'Revistas científicas de Iberoamérica en acceso abierto.', open: true },
    { name: 'Project MUSE', note: 'Publicaciones académicas de editoriales universitarias.' },
    { name: 'APA PsycInfo', note: 'Psicología y ciencias del comportamiento.' },
  ],
  'Ingeniería y diseño': [
    { name: 'IEEE Xplore', note: 'Ingeniería eléctrica, electrónica y computación.' },
    { name: 'ScienceDirect', note: 'Revistas y libros de ciencia y tecnología.' },
    { name: 'SpringerLink', note: 'Libros y revistas de ingeniería y ciencias aplicadas.' },
    { name: 'arXiv', note: 'Preprints de física, matemáticas y computación.', open: true },
  ],
  'Multidisciplinares': [
    { name: 'Scopus', note: 'Resúmenes y citas de literatura revisada por pares.' },
    { name: 'Web of Science', note: 'Índice de citas para medir el impacto de la investigación.' },
    { name: 'EBSCOhost', note: 'Varias bases de datos en una sola búsqueda.' },
    { name: 'DOAJ', note: 'Directorio de revistas en acceso abierto.', open: true },
  ],
  'Negocios y economía': [
    { name: 'Business Source Complete', note: 'Revistas de administración, mercadeo y finanzas.' },
    { name: 'Emerald Insight', note: 'Gestión, casos de estudio y políticas públicas.' },
    { name: 'Statista', note: 'Estadísticas y estudios de mercado.' },
    { name: 'Banco Mundial: datos abiertos', note: 'Indicadores de desarrollo por país.', open: true },
  ],
};

export function CategoriaBasesDatos({ title, description }: { title: string; description: string }) {
  const dbs = AREA_DBS[title] ?? AREA_DBS['Multidisciplinares'];
  const [filtersOpen, setFiltersOpen] = useState(false);
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  
  const filters = [
    { title: 'Tipo de recurso', items: ['Artículos', 'Libros electrónicos', 'Estadísticas', 'Videos'] },
    { title: 'Tipo de perfil', items: ['Estudiantes', 'Profesores', 'Investigadores'] },
    { title: 'Tipo de acceso', items: ['Suscripción', 'Acceso abierto'] },
  ];

  return (
    <div>
      <PageHeader 
        title={title} 
        description={description}
        breadcrumbs={[
          { label: 'Recursos de información', path: '/recursos-de-informacion' }, 
          { label: 'Bases de datos', path: '/bases-de-datos' },
          { label: title }
        ]}
      />
      
      <section className="wireframe-section">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Sidebar Filters */}
          <aside className="lg:col-span-1 space-y-4">
            <button
              type="button"
              onClick={() => setFiltersOpen((v) => !v)}
              aria-expanded={filtersOpen}
              className="lg:hidden w-full h-12 flex items-center justify-between px-4 border border-brand-border bg-white text-sm font-bold text-brand-gray"
            >
              <span className="inline-flex items-center gap-2"><Filter className="w-4 h-4" /> Buscar y filtrar</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${filtersOpen ? 'rotate-180' : ''}`} />
            </button>
            <div className={`${filtersOpen ? 'block' : 'hidden'} lg:block bg-white border border-brand-border p-6 lg:sticky lg:top-24`}>
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-black text-brand-gray text-sm uppercase tracking-tighter">Filtrar {title}</h3>
                <button className="text-xs font-bold text-brand-blue hover:underline uppercase tracking-widest">Limpiar</button>
              </div>

              <div className="space-y-6">
                {/* Search */}
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Buscador interno</label>
                  <div className="relative">
                    <input type="text" placeholder="Buscar en esta categoría..." className="wireframe-input py-2 text-sm pr-10" />
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  </div>
                </div>

                {/* Alphabetical */}
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Por orden alfabético</label>
                  <div className="grid grid-cols-6 gap-1">
                    {alphabet.map(letter => (
                      <button key={letter} className="aspect-square flex items-center justify-center text-xs font-bold border border-brand-border hover:bg-brand-blue hover:text-white transition-colors">
                        {letter}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Accordion Filters */}
                <div className="space-y-4 pt-4 border-t border-brand-border">
                  {filters.map((cat) => (
                    <div key={cat.title} className="space-y-2">
                      <button className="w-full flex justify-between items-center group">
                        <span className="text-xs font-bold uppercase tracking-widest text-brand-gray group-hover:text-brand-blue transition-colors">{cat.title}</span>
                        <ChevronDown className="w-3 h-3 text-gray-500" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            <div className="flex justify-between items-center border-b border-brand-border pb-4">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">{dbs.length} recursos en {title.toLowerCase()}</span>
            </div>

            <div className="space-y-3">
              {dbs.map((db) => (
                <article key={db.name} className="bg-white border border-brand-border hover:border-brand-gray transition-colors p-5 md:p-6">
                  <div className="flex gap-4 md:gap-5">
                    <span aria-hidden="true" className={`w-12 h-12 md:w-14 md:h-14 shrink-0 flex items-center justify-center text-base md:text-lg font-bold ${db.open ? 'bg-tierra/15 text-tierra-ink' : 'bg-brand-blue/10 text-brand-blue'}`}>
                      {db.name.split(/\s+/).filter((w) => /^[A-Z]/.test(w)).slice(0, 2).map((w) => w[0]).join('')}
                    </span>
                    <div className="flex-grow min-w-0">
                      <h3 className="text-lg md:text-xl font-bold text-brand-gray leading-tight mb-1">{db.name}</h3>
                      <p className="text-sm text-brand-gray/80 leading-relaxed mb-3">{db.note}</p>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className={`inline-flex items-center gap-1.5 text-sm font-bold ${db.open ? 'text-tierra-ink' : 'text-brand-blue'}`}>
                          <Database className="w-4 h-4" /> {db.open ? 'Acceso abierto' : 'Suscrito por la biblioteca'}
                        </span>
                        <Link to="/login" className="inline-flex items-center gap-1 h-10 px-4 bg-brand-blue hover:bg-brand-blue/90 text-white text-sm font-bold transition-colors">
                          Consultar <ExternalLink className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export interface Aliado {
  id: string;
  nombre: string;
  sigla: string;
  tipo: 'RUAV' | '4U' | 'Nacional' | 'Especial';
  tipoLabel: string;
  ubicacion: string;
  cobertura: string;
  requisitos: string[];
  colorTheme: {
    bg: string;
    text: string;
    border: string;
    primary: string;
  };
}

const ALL_ALIADOS: Aliado[] = [
  {
    id: 'end',
    nombre: 'Escuela Nacional del Deporte',
    sigla: 'END',
    tipo: 'RUAV',
    tipoLabel: 'Convenio Regional (RUAV)',
    ubicacion: 'Cali, Valle del Cauca',
    cobertura: 'Préstamo externo de hasta 3 libros de colección general por 8 días, consulta física en sala abierta y acceso a catálogos en sala.',
    requisitos: [
      'Presentar carné digital de la Universidad Icesi activo.',
      'Documento de identidad original físico.',
      'Estar a paz y salvo con la biblioteca de origen (Icesi).'
    ],
    colorTheme: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200', primary: '#DC2626' }
  },
  {
    id: 'uniajc',
    nombre: 'Institución Universitaria Antonio José Camacho',
    sigla: 'UNIAJC',
    tipo: 'RUAV',
    tipoLabel: 'Convenio Regional (RUAV)',
    ubicacion: 'Cali, Valle del Cauca',
    cobertura: 'Préstamo externo recíproco de libros académicos de colección general, consulta libre en sala para toda la comunidad académica.',
    requisitos: [
      'Carné institucional digital o físico vigente.',
      'Validación de estado activo en el sistema interbibliotecario.'
    ],
    colorTheme: { bg: 'bg-brand-blue/10', text: 'text-brand-blue', border: 'border-brand-blue/25', primary: '#5454E9' }
  },
  {
    id: 'cenicana',
    nombre: 'Centro de Investigación de la Caña de Azúcar (Cenicaña)',
    sigla: 'CENICAÑA',
    tipo: 'Especial',
    tipoLabel: 'Centro de Investigación Especial',
    ubicacion: 'Florida, Valle del Cauca',
    cobertura: 'Consulta especializada técnica in-situ en temas de agroindustria, caña de azúcar, biotecnología y suelos. Servicio de conmutación bibliográfica ágil.',
    requisitos: [
      'Carta de presentación oficial emitida por la Biblioteca de Icesi.',
      'Coordinación de visita previa por correo electrónico.'
    ],
    colorTheme: { bg: 'bg-green-50', text: 'text-green-800', border: 'border-green-200', primary: '#15803D' }
  },
  {
    id: 'uninorte',
    nombre: 'Universidad del Norte',
    sigla: 'UNINORTE',
    tipo: '4U',
    tipoLabel: 'Alianza 4U (Nacional)',
    ubicacion: 'Barranquilla, Atlántico',
    cobertura: 'Préstamo externo directo con los mismos privilegios de usuario local. Acceso completo a sus modernas salas de estudio y colecciones de reserva.',
    requisitos: [
      'Carné digital activo de la Universidad Icesi.',
      'Someterse al reglamento interno de préstamos de Uninorte.'
    ],
    colorTheme: { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200', primary: '#FF6735' }
  },
  {
    id: 'banrep',
    nombre: 'Red de Bibliotecas del Banco de la República',
    sigla: 'BANREP',
    tipo: 'Nacional',
    tipoLabel: 'Convenio Nacional Especial',
    ubicacion: 'Colección nacional (29 ciudades principales)',
    cobertura: 'Acceso a una de las colecciones de arte, historia y economía más grandes del continente. Consulta presencial libre en sus salas de investigadores.',
    requisitos: [
      'Presentación de carné Icesi.',
      'Carta de presentación para acceso a salas especializadas de investigación.'
    ],
    colorTheme: { bg: 'bg-yellow-50', text: 'text-yellow-800', border: 'border-yellow-200', primary: '#CA8A04' }
  },
  {
    id: 'externado',
    nombre: 'Universidad Externado de Colombia',
    sigla: 'EXTERNADO',
    tipo: 'Nacional',
    tipoLabel: 'Convenio Nacional Directo',
    ubicacion: 'Bogotá D.C.',
    cobertura: 'Préstamo de material bibliográfico especializado en derecho, finanzas y ciencias sociales mediante el uso de carta interbibliotecaria física.',
    requisitos: [
      'Formato de convenio de préstamo diligenciado y firmado por Icesi.',
      'Carné estudiantil/docente vigente.'
    ],
    colorTheme: { bg: 'bg-teal-50', text: 'text-teal-700', border: 'border-teal-200', primary: '#0D9488' }
  },
  {
    id: 'cun',
    nombre: 'Corporación Unificada Nacional (CUN)',
    sigla: 'CUN',
    tipo: 'Nacional',
    tipoLabel: 'Convenio Nacional',
    ubicacion: 'Sedes a Nivel Nacional',
    cobertura: 'Acceso a préstamo externo y consulta en sala para estudiantes de programas modulares y postgrados.',
    requisitos: [
      'Presentación de carné físico o digital con holograma de seguridad activo.'
    ],
    colorTheme: { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200', primary: '#4F46E5' }
  },
  {
    id: 'unicuces',
    nombre: 'Colegio Mayor de Ciencias (UNICUCES)',
    sigla: 'UNICUCES',
    tipo: 'RUAV',
    tipoLabel: 'Convenio Regional (RUAV)',
    ubicacion: 'Cali, Valle del Cauca',
    cobertura: 'Préstamo interbibliotecario general presencial y acceso a referencias locales.',
    requisitos: [
      'Carné vigente de estudiante o egresado registrado en el sistema.'
    ],
    colorTheme: { bg: 'bg-pink-50', text: 'text-pink-700', border: 'border-pink-200', primary: '#DB2777' }
  },
  {
    id: 'javeriana',
    nombre: 'Pontificia Universidad Javeriana Cali',
    sigla: 'PUJ Cali',
    tipo: 'RUAV',
    tipoLabel: 'Convenio Regional Recíproco',
    ubicacion: 'Cali, Valle del Cauca',
    cobertura: 'Acceso a préstamo externo libre en el campus de Cali de hasta 3 materiales simultáneos por 8 días. Consulta autorizada en salas grupales y de estudio individual.',
    requisitos: [
      'Carné digital de Icesi en estado vigente.',
      'Cédula de ciudadanía o documento de identidad físico.',
      'Estar registrado previamente en el sistema RUAV de mutua cooperación.'
    ],
    colorTheme: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', primary: '#059669' }
  },
  {
    id: 'cesa',
    nombre: 'Colegio de Estudios Superiores de Administración (CESA)',
    sigla: 'CESA',
    tipo: '4U',
    tipoLabel: 'Alianza 4U (Nacional)',
    ubicacion: 'Bogotá D.C.',
    cobertura: 'Préstamo recíproco a domicilio y uso de salas de estudio en su biblioteca especializada de negocios y finanzas corporativas.',
    requisitos: [
      'Carné digital activo de la Universidad Icesi.',
      'Estar debidamente matriculado en el periodo académico vigente.'
    ],
    colorTheme: { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200', primary: '#7C3AED' }
  },
  {
    id: 'eafit',
    nombre: 'Universidad EAFIT',
    sigla: 'EAFIT',
    tipo: '4U',
    tipoLabel: 'Alianza 4U (Nacional)',
    ubicacion: 'Medellín, Antioquia',
    cobertura: 'Préstamo de colecciones generales y de literatura de forma física directa, acceso preferencial a salas inteligentes de co-creación.',
    requisitos: [
      'Presentación de carné digital o físico emitido por Icesi.',
      'Validación en línea en tiempo real con la administración de Icesi.'
    ],
    colorTheme: { bg: 'bg-sky-50', text: 'text-sky-700', border: 'border-sky-200', primary: '#0284C7' }
  },
  {
    id: 'univalle',
    nombre: 'Universidad del Valle',
    sigla: 'UNIVALLE',
    tipo: 'RUAV',
    tipoLabel: 'Convenio Regional (RUAV)',
    ubicacion: 'Cali (Sedes Meléndez y San Fernando)',
    cobertura: 'Consulta libre in-situ a la recopilación bibliográfica y revistas indexadas más grande del suroccidente colombiano. Préstamos autorizados bajo convenio.',
    requisitos: [
      'Presentar el formato de préstamo interbibliotecario sellado originalmente.',
      'Carné estudiantil de Icesi activo.'
    ],
    colorTheme: { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200', primary: '#E11D48' }
  }
];

/**
 * Directorio de bibliotecas aliadas (RUAV, Alianza 4U y convenios nacionales), en una ventana modal.
 * Se abre desde "Ver bibliotecas aliadas" en Préstamo interbibliotecario.
 */
export function DirectorioAliados({ abierto, onCerrar }: { abierto: boolean; onCerrar: () => void }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'Todos' | 'RUAV' | '4U' | 'Nacional' | 'Especial'>('Todos');
  const [selectedAliado, setSelectedAliado] = useState<Aliado | null>(null);

  useEffect(() => {
    if (!abierto) return;
    const alEscape = (e: KeyboardEvent) => { if (e.key === 'Escape') { onCerrar(); setSelectedAliado(null); } };
    window.addEventListener('keydown', alEscape);
    return () => window.removeEventListener('keydown', alEscape);
  }, [abierto, onCerrar]);

  const filteredAliados = useMemo(() => {
    return ALL_ALIADOS.filter(aliado => {
      const matchesSearch = aliado.nombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            aliado.sigla.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            aliado.ubicacion.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = activeFilter === 'Todos' || aliado.tipo === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, activeFilter]);

  if (!abierto) return null;

  return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 animate-opacity duration-200">
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-brand-gray/80 backdrop-blur-sm transition-opacity" 
          onClick={() => {
            onCerrar();
            setSelectedAliado(null);
          }}
        />
        
        {/* Content Container */}
        <div role="dialog" aria-modal="true" aria-labelledby="directorio-aliados-titulo" className="bg-white border-2 border-brand-border w-full max-w-5xl h-[85vh] flex flex-col relative z-20 shadow-2xl animate-in fade-in zoom-in-95 duration-250">
          {/* Modal Header */}
          <div className="p-4 sm:p-6 border-b border-brand-border bg-brand-light flex items-center justify-between">
            <div>
              <h3 id="directorio-aliados-titulo" className="text-base sm:text-xl font-black text-brand-gray flex items-center gap-2">
                <Building className="w-5 h-5 text-brand-blue" />
                Convenios Vigentes y Bibliotecas Aliadas
              </h3>
              <p className="text-xs sm:text-xs text-gray-500 mt-1">
                Consulta el alcance, requisitos y sedes de préstamo de las universidades aliadas (RUAV, 4U, Nacionales).
              </p>
            </div>
            <button 
              id="close-allied-modal"
              onClick={() => {
                onCerrar();
                setSelectedAliado(null);
              }}
              className="w-10 h-10 border border-brand-border hover:border-brand-blue hover:text-brand-blue flex items-center justify-center rounded-sm transition-colors text-brand-gray bg-white shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            {/* Left Side: Search, Filters & Grid */}
            <div className={`flex-1 flex flex-col p-4 sm:p-6 overflow-hidden ${selectedAliado ? 'hidden md:flex md:w-3/5 border-r border-brand-border' : 'w-full'}`}>
              {/* Search and Filters */}
              <div className="space-y-4 mb-4 shrink-0">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Busca la universidad o entidad que te interese..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="wireframe-input pl-11 pr-4 py-2.5 text-sm"
                  />
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-500" />
                </div>

                {/* Filter Tabs */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {(['Todos', 'RUAV', '4U', 'Nacional', 'Especial'] as const).map((filter) => (
                    <button
                      key={filter}
                      onClick={() => {
                        setActiveFilter(filter);
                      }}
                      className={`px-3 py-1.5 text-xs font-black uppercase tracking-wider border rounded-sm transition-all ${
                        activeFilter === filter 
                          ? 'bg-brand-blue text-white border-brand-blue shadow-sm' 
                          : 'bg-white text-brand-gray border-brand-border hover:border-brand-blue'
                      }`}
                    >
                      {filter === 'Todos' ? 'Todos los convenios' : filter === 'RUAV' ? 'Regionales (RUAV)' : filter === '4U' ? 'Alianza 4U' : filter === 'Nacional' ? 'Nacionales' : 'Especiales'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid of Allies */}
              <div className="flex-1 overflow-y-auto pr-1">
                {filteredAliados.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-4">
                    {filteredAliados.map((aliado) => (
                      <div
                        key={aliado.id}
                        id={`aliado-item-${aliado.id}`}
                        className={`p-3 border cursor-pointer transition-all flex items-start gap-3 hover:border-brand-blue ${
                          selectedAliado?.id === aliado.id 
                            ? 'border-brand-blue bg-brand-blue/5 ring-1 ring-brand-blue' 
                            : 'border-brand-border bg-white'
                        }`}
                        onClick={() => setSelectedAliado(aliado)}
                      >
                        <div className={`w-10 h-10 shrink-0 border flex items-center justify-center font-black text-xs rounded-sm tracking-tight ${aliado.colorTheme.bg} ${aliado.colorTheme.text} ${aliado.colorTheme.border}`}>
                          {aliado.sigla}
                        </div>
                        <div className="overflow-hidden">
                          <h4 className="font-bold text-xs text-brand-gray tracking-tight leading-snug break-words">
                            {aliado.nombre}
                          </h4>
                          <div className="flex items-center gap-1.5 mt-1">
                            <span className="text-xs font-black px-1.5 py-0.5 bg-brand-light text-brand-gray border border-brand-border uppercase tracking-wide rounded-sm shrink-0">
                              {aliado.tipo}
                            </span>
                            <span className="text-xs text-gray-500 font-medium truncate flex items-center gap-0.5">
                              <MapPin className="w-2.5 h-2.5 shrink-0" />
                              {aliado.ubicacion.split(',')[0]}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-12 text-center text-gray-500">
                    <div className="w-12 h-12 rounded-full bg-brand-light flex items-center justify-center mx-auto mb-3">
                      <Building className="w-6 h-6 text-gray-300" />
                    </div>
                    <p className="text-xs font-bold text-brand-gray">No se encontraron instituciones aliadas</p>
                    <p className="text-xs text-gray-500 mt-1">Intenta con otra palabra clave o selecciona otra categoría.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Side: Detailed View */}
            <div className={`w-full md:w-2/5 bg-brand-light p-4 sm:p-6 overflow-y-auto flex flex-col justify-between border-t md:border-t-0 md:border-l border-brand-border ${!selectedAliado ? 'hidden md:flex md:items-center md:justify-center text-center text-gray-500' : 'flex bg-white'}`}>
              {selectedAliado ? (
                <div className="space-y-6">
                  <button 
                    onClick={() => setSelectedAliado(null)}
                    className="md:hidden flex items-center gap-1.5 text-xs font-black text-brand-blue uppercase tracking-wider mb-2"
                  >
                    <ArrowRight className="w-4 h-4 rotate-180" /> Volver a la lista
                  </button>

                  <div className="space-y-4">
                    <div>
                      <span className="text-xs font-black uppercase tracking-widest text-brand-blue px-2 py-0.5 bg-brand-blue/5 border border-brand-blue/10 rounded-sm">
                        {selectedAliado.tipoLabel}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 border flex items-center justify-center font-black text-xs rounded-sm tracking-tight shrink-0 ${selectedAliado.colorTheme.bg} ${selectedAliado.colorTheme.text} ${selectedAliado.colorTheme.border}`}>
                        {selectedAliado.sigla}
                      </div>
                      <div>
                        <h3 className="text-sm font-black text-brand-gray tracking-tight leading-snug">
                          {selectedAliado.nombre}
                        </h3>
                        <p className="text-xs text-gray-500 font-medium flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-brand-blue shrink-0" />
                          {selectedAliado.ubicacion}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-brand-border space-y-4">
                    <div>
                      <h5 className="text-xs font-black uppercase tracking-wider text-aire-ink mb-1.5 flex items-center gap-1">
                        Cobertura y Alcance del Convenio:
                      </h5>
                      <p className="text-xs text-brand-gray leading-relaxed font-semibold bg-brand-light/40 p-3.5 border border-brand-border rounded-sm">
                        {selectedAliado.cobertura}
                      </p>
                    </div>

                    <div>
                      <h5 className="text-xs font-black uppercase tracking-wider text-aire-ink mb-2">Requisitos para solicitar el préstamo:</h5>
                      <ul className="space-y-2">
                        {selectedAliado.requisitos.map((req, i) => (
                          <li key={i} className="flex gap-2 items-start text-xs text-gray-500 leading-relaxed font-semibold">
                            <CheckCircle className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-brand-border text-xs text-gray-500 font-medium leading-normal">
                    * De conformidad con el reglamento general de conmutación de la Universidad Icesi, debes estar completamente a paz y salvo con la biblioteca Icesi al momento de presentarse.
                  </div>
                </div>
              ) : (
                <div className="space-y-4 max-w-xs mx-auto text-center py-12">
                  <div className="w-14 h-14 rounded-full border border-dashed border-brand-border flex items-center justify-center mx-auto text-gray-300">
                    <Building className="w-7 h-7" />
                  </div>
                  <h4 className="font-bold text-xs text-brand-gray">Elige una Entidad</h4>
                  <p className="text-xs text-gray-500 leading-normal">
                    Haz clic sobre cualquier institución de la lista para ver la cobertura específica, requisitos vigentes y condiciones del servicio de préstamo.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Modal Footer */}
          <div className="p-4 border-t border-brand-border bg-brand-light flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-center sm:text-left shrink-0">
            <span className="text-xs font-black text-gray-500 uppercase tracking-widest">
              Convenios oficiales de la Biblioteca Icesi ({ALL_ALIADOS.length} Entidades)
            </span>
            <button 
              id="close-allied-modal-footer"
              onClick={() => {
                onCerrar();
                setSelectedAliado(null);
              }}
              className="wireframe-button-primary bg-brand-gray text-white text-xs font-black uppercase tracking-widest py-2 px-6 self-center sm:self-auto border-none hover:bg-brand-blue rounded-sm"
            >
              Cerrar Directorio
            </button>
          </div>
        </div>
      </div>
  );
}
