import { GraduationCap, FileSearch, ShieldCheck, BookOpen } from 'lucide-react';
import { PageHeader, HubDirectory } from '../components/UI';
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

      <HubDirectory items={services} popular={{ path: '/formacion-y-asesoria', note: 'Agenda 30 minutos con un bibliotecólogo.' }} pillar="investigacion" />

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
