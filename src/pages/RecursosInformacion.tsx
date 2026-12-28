import { useState, useMemo, FormEvent, useEffect } from 'react';
import { Search, Database, Book, FileText, Globe, ArrowRight, Info, Filter, Video } from 'lucide-react';
import { PageHeader, WireframeCard, HubDirectory } from '../components/UI';
import { Link, useSearchParams } from 'react-router-dom';

export function RecursosInformacion() {
  const resources = [
    { title: 'Catálogo público (EDS)', description: 'Descubre libros impresos, revistas y recursos en un solo punto con EBSCO Discovery Service (EDS).', path: '/catalogo-publico', icon: <Book />, externalUrl: 'https://biblioteca2.icesi.edu.co/cgi-olib/' },
    { title: 'Bases de datos', description: 'Accede a plataformas científicas, revistas indexadas y contenidos digitales especializados.', path: '/bases-de-datos', icon: <Database />, externalUrl: 'https://basesdedatos.icesi.edu.co' },
    { title: 'Repositorio académico', description: 'Tesis de grado, producción investigativa y publicaciones científicas de la comunidad Icesi.', path: '/repositorio-academico', icon: <FileText />, externalUrl: 'https://repository.icesi.edu.co' },
    { title: 'Repositorio audiovisual', description: 'Conferencias magistrales, lecciones académicas, podcasts institucionales y memoria audiovisual.', path: '/repositorio-audiovisual', icon: <Video />, externalUrl: 'https://audiovisuales.icesi.edu.co' },
    { title: 'Repositorio de datos de investigación', description: 'Gestión, preservación, citación con DOI y consulta de datasets científicos en acceso abierto.', path: '/datover', icon: <Globe />, externalUrl: 'https://datover.icesi.edu.co' },
  ];

  return (
    <div>
      <PageHeader 
        title="Recursos de información" 
        description="Accede a nuestra amplia colección de recursos físicos y digitales diseñados para apoyar tu aprendizaje e investigación."
        breadcrumbs={[{ label: 'Recursos de información' }]}
      />

      <HubDirectory items={resources} popular={{ path: '/bases-de-datos', note: 'Scopus, JSTOR y más de 100 plataformas, también desde casa.' }} pillar="investigacion" />

      <section className="bg-brand-light py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl font-black text-brand-gray mb-6 tracking-tight">¿No encuentras lo que buscas?</h2>
              <p className="text-gray-500 leading-relaxed mb-8">
                Nuestro equipo de especialistas en información está listo para ayudarte a localizar los recursos que necesitas para tus trabajos o investigaciones.
              </p>
              <div className="space-y-4">
                <Link to="/formacion-y-asesoria" className="wireframe-button-primary text-sm w-full md:w-auto">Solicitar asesoría</Link>
                <Link to="/preguntas-frecuentes" className="text-brand-blue font-bold text-sm flex items-center gap-2 ml-0 md:ml-6">Ver preguntas frecuentes <ArrowRight className="w-4 h-4" /></Link>
              </div>
            </div>
            <div className="w-full md:w-1/2 grid grid-cols-2 gap-4">
              <div className="bg-white p-6 border border-brand-border text-center">
                <span className="text-3xl font-black text-brand-blue block mb-2">100+</span>
                <span className="text-xs text-gray-500 font-bold uppercase tracking-widest">Bases de datos</span>
              </div>
              <div className="bg-white p-6 border border-brand-border text-center">
                <span className="text-3xl font-black text-brand-blue block mb-2">50k+</span>
                <span className="text-xs text-gray-500 font-bold uppercase tracking-widest">E-books</span>
              </div>
              <div className="bg-white p-6 border border-brand-border text-center">
                <span className="text-3xl font-black text-brand-blue block mb-2">12k+</span>
                <span className="text-xs text-gray-500 font-bold uppercase tracking-widest">Revistas</span>
              </div>
              <div className="bg-white p-6 border border-brand-border text-center">
                <span className="text-3xl font-black text-brand-blue block mb-2">24/7</span>
                <span className="text-xs text-gray-500 font-bold uppercase tracking-widest">Acceso remoto</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import { buscarEnSitio } from '../constants/searchableContent';
import { urlBusqueda } from '../constants/enlaces';

export function BuscarTodo() {
  const [searchParams, setSearchParams] = useSearchParams();
  const qParam = searchParams.get('q');
  const [hasSearched, setHasSearched] = useState(false);
  const [query, setQuery] = useState(qParam || '');

  useEffect(() => {
    if (qParam) {
      setQuery(qParam);
      setHasSearched(true);
    }
  }, [qParam]);

  const searchResults = useMemo(() => buscarEnSitio(query), [query]);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setSearchParams({ q: query });
      setHasSearched(true);
    }
  };

  return (
    <div>
      <PageHeader 
        title="Buscar todo" 
        description="Encuentra cualquier sección, servicio o recurso de información dentro de todo el portal de la biblioteca."
        breadcrumbs={[{ label: 'Recursos de información', path: '/recursos-de-informacion' }, { label: 'Buscar todo' }]}
      />
      
      <section className="wireframe-section">
        <div className="max-w-6xl mx-auto">
          <form onSubmit={handleSearch} className="relative mb-16">
            <input 
              type="text" 
              aria-label="Buscar en el sitio de la biblioteca"
              placeholder="Ingresa una sección, servicio, recurso o palabra clave..."
              className="w-full h-16 md:h-20 pl-8 pr-20 text-xl border-2 border-brand-blue focus:outline-none focus:ring-4 focus:ring-brand-blue/10 bg-white"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" aria-label="Buscar" className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-brand-blue text-white flex items-center justify-center rounded-sm hover:bg-brand-blue/90 transition-colors">
              <Search className="w-6 h-6" />
            </button>
          </form>

          {!hasSearched ? (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              <div className="md:col-span-1 space-y-8">
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-widest text-gray-500 mb-6 flex items-center gap-2">
                    <Filter className="w-4 h-4" /> Filtros por tipo
                  </h4>
                  <div className="space-y-4">
                    {['Secciones', 'Recursos', 'Servicios', 'Apoyo', 'Institucional'].map(filter => (
                      <label key={filter} className="flex items-center gap-3 cursor-pointer group">
                        <div className="w-5 h-5 border-2 border-brand-border group-hover:border-brand-blue transition-colors rounded-sm"></div>
                        <span className="text-xs font-bold text-gray-500 group-hover:text-brand-blue uppercase tracking-widest">{filter}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="md:col-span-3">
                <div className="bg-brand-light p-16 text-center border border-dashed border-brand-border rounded-sm">
                  <Globe className="w-16 h-16 text-gray-200 mx-auto mb-6" />
                  <h3 className="text-xl font-black text-brand-gray mb-3 tracking-tight">Encuentra información en todo el sitio</h3>
                  <p className="text-sm text-gray-500 max-w-sm mx-auto leading-relaxed">
                    Usa este buscador para localizar rápidamente cualquier página, sección o servicio que necesites de la biblioteca.
                  </p>
                </div>
                
                <div className="mt-16">
                  <h4 className="text-xs font-black text-gray-500 uppercase tracking-widest mb-8 border-b border-brand-border pb-4">Secciones populares</h4>
                  <div className="flex flex-wrap gap-3">
                    {['Bases de datos', 'Salas de estudio', 'Normas APA', 'Horarios', 'Agenda'].map(tag => (
                      <button 
                        key={tag} 
                        onClick={() => { setQuery(tag); setSearchParams({ q: tag }); setHasSearched(true); }}
                        className="px-6 py-3 bg-white border border-brand-border text-brand-blue text-xs font-black uppercase tracking-widest hover:bg-brand-blue hover:text-white transition-all shadow-sm"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
               <div className="md:col-span-1 border-r border-brand-border pr-8 space-y-10">
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-widest text-brand-gray mb-6">Categorías encontradas</h4>
                    <div className="space-y-3">
                      {Array.from(new Set(searchResults.map(r => r.type))).map(type => (
                        <label key={type} className="flex items-center gap-3 cursor-pointer group">
                           <div className="w-4 h-4 border border-brand-border group-hover:border-brand-blue transition-colors"></div>
                           <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">{type} ({searchResults.filter(r => r.type === type).length})</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <button onClick={() => { setHasSearched(false); setSearchParams({}); setQuery(''); }} className="text-xs font-black text-brand-blue uppercase tracking-widest border-b border-brand-blue pb-1">Nueva búsqueda</button>
               </div>

               <div className="md:col-span-3">
                  <div className="flex justify-between items-center mb-8 pb-4 border-b border-brand-border">
                     <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Encontramos {searchResults.length} resultados para "{query}"</span>
                  </div>

                  {query.trim() && (
                    <a
                      href={urlBusqueda('todo', query)}
                      target="_blank"
                      rel="noreferrer"
                      className="group mb-8 flex items-center justify-between gap-4 bg-brand-blue p-6 text-white transition-colors hover:bg-black"
                    >
                      <span className="flex min-w-0 flex-col gap-1 leading-[1.3]">
                        <span className="text-lg font-bold break-words">Buscar «{query.trim()}» en el catálogo</span>
                        <span className="text-sm">Libros, artículos, revistas y bases de datos. Abre en otra pestaña.</span>
                      </span>
                      <ArrowRight className="size-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </a>
                  )}

                  <div className="space-y-8">
                     {searchResults.length > 0 ? searchResults.map((result) => (
                       <Link to={result.path} key={result.id} className="p-8 border border-brand-border hover:border-brand-blue hover:shadow-lg transition-all group block bg-white">
                         <div className="flex items-center gap-4 mb-4">
                           <span className="text-xs font-black uppercase tracking-widest text-brand-blue px-2 py-0.5 bg-brand-blue/5 border border-brand-blue/10">{result.type}</span>
                           <span className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2"><Globe className="w-3 h-3" /> {result.source}</span>
                         </div>
                         <h4 className="text-xl font-black text-brand-gray mb-3 group-hover:text-brand-blue transition-colors">{result.title}</h4>
                         <p className="text-xs text-gray-500 mb-6 font-medium leading-relaxed">{result.description}</p>
                         <div className="flex gap-4 pt-6 border-t border-brand-border">
                            <span className="text-xs font-black uppercase tracking-widest flex items-center gap-2 text-brand-blue">Ir a esta sección <ArrowRight className="w-4 h-4" /></span>
                         </div>
                       </Link>
                     )) : (
                       <div className="p-12 bg-brand-light border border-dashed border-brand-border text-center">
                         <Info className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                         <p className="text-gray-500 uppercase text-xs font-black tracking-widest">No se encontraron secciones para "{query}"</p>
                       </div>
                     )}
                  </div>
               </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
