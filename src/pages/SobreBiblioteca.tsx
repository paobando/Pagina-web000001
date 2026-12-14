import ilustracionTerritorio from '../assets/territorio/territorio.svg';
import { Info, Newspaper, HelpCircle, Mail, Calendar } from 'lucide-react';
import { PageHeader, HubDirectory } from '../components/UI';
import { Link } from 'react-router-dom';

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

      <HubDirectory items={links} popular={{ path: '/agenda', note: 'Talleres, clubes de lectura y exposiciones de este mes.' }} pillar="cultura" />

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

export { QuienesSomos, NoticiasNovedades, PreguntasFrecuentes, Contacto } from './Institucional';
