import { useId, useState } from 'react';

export type SeccionCondiciones = { titulo: string; grupos: { subtitulo?: string; puntos: string[] }[] };

/**
 * Acordeón "Condiciones de uso" del Figma "Bib UX 🐇 Página web" (componente 5215:114).
 * Cerrado: título gris al 60 % y flecha. Abierto: título azul, pestañas (activa en azul) y viñetas.
 */
export function CondicionesDeUso({ secciones }: { secciones: SeccionCondiciones[] }) {
  const [abierto, setAbierto] = useState(false);
  const [activa, setActiva] = useState(0);
  const id = useId();
  const seccion = secciones[activa];

  return (
    <div className="bg-white border-b-[0.5px] border-brand-muted">
      <button
        type="button"
        onClick={() => setAbierto((v) => !v)}
        aria-expanded={abierto}
        aria-controls={id}
        className="group w-full flex items-center gap-4 p-4 text-left cursor-pointer"
      >
        <span
          className={`flex-1 text-base font-bold leading-[1.3] transition-colors ${
            abierto ? 'text-brand-blue' : 'text-black opacity-60 group-hover:opacity-100'
          }`}
        >
          Condiciones de uso
        </span>
        <svg
          viewBox="0 0 20 20"
          aria-hidden="true"
          className={`size-4 shrink-0 transition-transform duration-200 ${abierto ? 'rotate-180 text-brand-blue' : 'text-black opacity-60'}`}
        >
          <path d="M10.0001 10.9766L14.1251 6.85156L15.3034 8.0299L10.0001 13.3332L4.69678 8.0299L5.87511 6.85156L10.0001 10.9766Z" fill="currentColor" />
        </svg>
      </button>

      {abierto && (
        <div id={id} className="px-4 pb-5 flex flex-col gap-4">
          {secciones.length > 1 && (
            <div role="tablist" aria-label="Condiciones de uso" className="flex flex-wrap gap-2">
              {secciones.map((s, i) => (
                <button
                  key={s.titulo}
                  type="button"
                  role="tab"
                  aria-selected={i === activa}
                  onClick={() => setActiva(i)}
                  className={`h-9 px-4 border text-sm font-bold leading-[1.3] transition-colors ${
                    i === activa
                      ? 'bg-brand-blue border-brand-blue text-white'
                      : 'bg-white border-brand-border text-brand-gray hover:border-brand-gray'
                  }`}
                >
                  {s.titulo}
                </button>
              ))}
            </div>
          )}
          <div
            role={secciones.length > 1 ? 'tabpanel' : undefined}
            aria-label={secciones.length > 1 ? seccion.titulo : undefined}
            className="flex flex-col gap-5 text-sm md:text-base leading-[1.3] text-brand-gray-400"
          >
            {seccion.grupos.map((g, i) => (
              <div key={g.subtitulo ?? i} className="flex flex-col gap-3">
                {g.subtitulo && <h3 className="font-bold text-brand-gray">{g.subtitulo}</h3>}
                <ul className="flex flex-col gap-3">
                  {g.puntos.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span aria-hidden="true">•</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
