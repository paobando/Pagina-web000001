import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Share2, Printer, Tag, Clock, ChevronRight } from 'lucide-react';
import { PageHeader } from '../components/UI';
import FotoRemota from '../components/FotoRemota';
import RelatedForYou from '../components/RelatedForYou';
import type { Pillar } from '../constants/agenda';
import { NOTICIAS, fechaNoticia } from '../constants/noticias';

const PILLAR_DE_CATEGORIA: Record<string, Pillar> = { Recursos: 'investigacion', Cultura: 'cultura', Servicios: 'creatividad', Actualizaciones: 'creatividad', Formación: 'investigacion' };

export default function NoticiaDetalle() {
  const { id } = useParams();
  
  const item = NOTICIAS.find((n) => n.id === Number(id)) ?? NOTICIAS[0];
  const otras = NOTICIAS.filter((n) => n.id !== item.id).slice(0, 3);
  // Un ":" al final abre una lista con las líneas que siguen
  const listaDesde = item.content.findIndex((p) => p.trim().endsWith(':'));

  return (
    <div>
      <div className="bg-white border-b border-brand-border py-8">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <Link to="/noticias-y-novedades" className="text-xs font-black uppercase tracking-widest text-brand-blue flex items-center gap-2 mb-10 hover:-translate-x-1 transition-transform">
             <ArrowLeft className="w-4 h-4" /> Volver a noticias
          </Link>
          
          <div className="flex items-center gap-4 mb-6">
            <span className="text-xs font-black uppercase tracking-widest text-brand-blue px-2 py-0.5 bg-brand-blue/5 border border-brand-blue/10">{item.category}</span>
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Publicado: {fechaNoticia(item)}</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black text-brand-gray tracking-tighter leading-tight mb-8">{item.title}</h1>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-t border-brand-border pt-8">
            <div className="flex items-center gap-4">
               <div className="w-10 h-10 bg-brand-light rounded-full flex items-center justify-center text-xs font-black text-brand-blue uppercase overflow-hidden border border-brand-border">EQUIPO</div>
               <div>
                  <span className="block text-xs font-bold text-gray-500 uppercase tracking-widest">Por:</span>
                  <span className="text-sm font-black text-brand-gray">Comunicaciones Biblioteca Icesi</span>
               </div>
            </div>
            <div className="flex gap-2">
               <button className="w-10 h-10 border border-brand-border flex items-center justify-center hover:bg-brand-light transition-colors text-brand-gray" title="Compartir"><Share2 className="w-4 h-4" /></button>
               <button className="w-10 h-10 border border-brand-border flex items-center justify-center hover:bg-brand-light transition-colors text-brand-gray" title="Imprimir"><Printer className="w-4 h-4" /></button>
            </div>
          </div>
        </div>
      </div>

      <section className="wireframe-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-8">
            <div key={item.id} className="mb-10">
              <FotoRemota src={item.imagen} alt="" className="aspect-[1024/451] w-full" />
            </div>
            <div className="prose prose-brand max-w-none">
              <p className="text-xl font-medium text-brand-gray leading-relaxed mb-8">
                {item.lead}
              </p>
              
              <div className="space-y-6 text-gray-500 leading-relaxed">
                {(listaDesde === -1 ? item.content : item.content.slice(0, listaDesde)).map((p, i) => <p key={i}>{p}</p>)}
                {listaDesde !== -1 && (
                  <>
                    <h3 className="text-2xl font-bold text-brand-gray mt-12 mb-2">{item.content[listaDesde].replace(/:$/, '')}</h3>
                    <ul className="list-disc pl-5 space-y-2 text-brand-gray">
                      {item.content.slice(listaDesde + 1).map((p, i) => <li key={i}>{p}</li>)}
                    </ul>
                  </>
                )}
                {item.link && (
                  <Link to={item.link.path} className="inline-flex items-center gap-2 h-11 px-5 bg-black text-white text-sm font-bold hover:bg-brand-blue transition-colors">
                    {item.link.label} <ChevronRight className="w-4 h-4" />
                  </Link>
                )}
              </div>

              <div className="mt-16 p-8 bg-brand-light border border-brand-border">
                 <h4 className="font-bold text-sm mb-4">Más información</h4>
                 <p className="text-sm text-gray-500 mb-6">Si tienes dudas sobre esta noticia o quieres más detalles, no dudes en contactar al equipo de comunicaciones.</p>
                 <Link to="/contacto" className="wireframe-button-primary py-3 px-8 text-xs">Contactar con nosotros</Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-12">
            <div>
              <h4 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-8 pb-3 border-b border-brand-border">Otras noticias</h4>
              <div className="space-y-8">
                {otras.map((o) => (
                  <Link key={o.id} to={`/noticia/${o.id}`} className="group block">
                    <span className="text-xs font-bold text-brand-blue mb-2 block">{o.category}</span>
                    <h5 className="font-bold text-sm text-brand-gray group-hover:text-brand-blue transition-colors leading-tight mb-2">{o.title}</h5>
                    <span className="text-xs text-brand-muted">{fechaNoticia(o)}</span>
                  </Link>
                ))}
              </div>
            </div>

            <RelatedForYou pillar={PILLAR_DE_CATEGORIA[item.category] ?? 'investigacion'} />

            <div className="p-8 border border-brand-border flex flex-col items-center text-center">
              <Clock className="w-8 h-8 text-brand-yellow mb-4" />
              <h4 className="font-bold text-sm mb-2 uppercase tracking-widest">¿Quieres recibir estas noticias?</h4>
              <p className="text-xs text-gray-500 mb-6">Suscríbete a nuestro boletín mensual y no te pierdas ninguna novedad.</p>
              <button className="text-xs font-black uppercase tracking-widest text-brand-blue border-b border-brand-blue pb-1">Suscribirme ahora</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
