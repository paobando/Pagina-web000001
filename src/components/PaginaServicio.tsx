import { useEffect, useId, type ReactNode } from 'react';
import { CondicionesDeUso, type SeccionCondiciones } from './CondicionesDeUso';

/*
 * Piezas comunes de las páginas de servicio del Figma "Bib UX 🐇 Página web"
 * (Préstamos, Tocadiscos, Compra de material, Cultura y creatividad).
 */

export const BREADCRUMB_SERVICIOS = { label: 'Servicios', path: '/servicios' };

export const BOTON_NEGRO =
  'inline-flex h-11 items-center justify-center gap-1 bg-black px-4 text-sm font-bold leading-[1.3] text-white transition-colors hover:bg-neutral-800';
export const BOTON_CONTORNO =
  'inline-flex h-11 items-center justify-center gap-1 border border-black bg-white px-4 text-sm font-bold leading-[1.3] text-black transition-colors hover:bg-brand-light';

/** Columna de contenido alineada con el encabezado (en el Figma de 1728 mide 1312 px). */
export function Columna({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 md:px-8 ${className}`}>{children}</div>;
}

/** Acordeón "Condiciones de uso" con el mismo margen que en Reserva de salas y Repositorios. */
export function Condiciones({ secciones }: { secciones: SeccionCondiciones[] }) {
  return (
    <section className="pb-16 md:pb-20">
      <div className="mx-auto max-w-[1488px] px-4 md:px-8 lg:px-[120px]">
        <div className="md:px-16">
          <CondicionesDeUso secciones={secciones} />
        </div>
      </div>
    </section>
  );
}

/** Tarjeta con sombra, ícono en cuadro gris y título subrayado (componente "card" del Figma). */
export function TarjetaServicio({
  icono,
  titulo,
  texto,
  linea,
  pie,
}: {
  icono: string;
  titulo: string;
  texto: string;
  /** Ancho del subrayado bajo el título. */
  linea: string;
  pie?: ReactNode;
}) {
  return (
    <div className="flex flex-1 flex-col items-start gap-4 bg-white px-6 py-6 md:px-8 drop-shadow-[0_2px_7.55px_rgba(0,0,0,0.12)]">
      <span className="flex items-center justify-center bg-brand-border/20 p-4">
        <img src={icono} alt="" width={20} height={20} className="size-5" />
      </span>
      <div className="flex w-full flex-col gap-4 opacity-60">
        <div className="flex flex-col gap-[11px]">
          <h3 className="text-lg font-bold leading-[1.3] text-black">{titulo}</h3>
          <span className={`block h-[1.5px] bg-black ${linea}`} aria-hidden="true" />
        </div>
        <p className="text-sm leading-[1.3] text-black">{texto}</p>
      </div>
      {pie}
    </div>
  );
}

/** Lista numerada con cuadros amarillos ("Item card" del Figma). */
export function Pasos({
  pasos,
  className = '',
  texto = 'text-base',
  tinta = 'text-white',
}: {
  pasos: ReactNode[];
  className?: string;
  texto?: string;
  /** Color del texto de cada paso: blanco sobre fondo oscuro, gris sobre fondo claro. */
  tinta?: string;
}) {
  return (
    <ol className={`flex flex-col gap-4 ${className}`}>
      {pasos.map((paso, i) => (
        <li key={i} className="flex items-stretch gap-4">
          <span className="flex min-h-[42px] w-[42px] shrink-0 items-center justify-center bg-brand-yellow text-lg font-bold text-black">
            {i + 1}
          </span>
          <span className={`self-center leading-[1.3] ${tinta} ${texto}`}>{paso}</span>
        </li>
      ))}
    </ol>
  );
}

export function Vinetas({ items, className = '' }: { items: ReactNode[]; className?: string }) {
  return (
    <ul className={`flex list-disc flex-col gap-3.5 pl-6 leading-[1.3] ${className}`}>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

/** Ventana modal sencilla: fondo oscuro, cierra con Escape, con la X o tocando fuera. */
export function Dialogo({
  abierto,
  onCerrar,
  titulo,
  etiqueta,
  children,
}: {
  abierto: boolean;
  onCerrar: () => void;
  titulo: string;
  /** Texto pequeño en azul sobre el título. */
  etiqueta?: string;
  children: ReactNode;
}) {
  const id = useId();

  useEffect(() => {
    if (!abierto) return;
    const alEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCerrar();
    };
    window.addEventListener('keydown', alEscape);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', alEscape);
      document.body.style.overflow = overflow;
    };
  }, [abierto, onCerrar]);

  if (!abierto) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-4">
      <div className="absolute inset-0 bg-black/60" onClick={onCerrar} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={id}
        className="relative z-10 max-h-[92vh] w-full max-w-lg overflow-y-auto bg-white p-6 shadow-2xl md:p-8"
      >
        <button
          type="button"
          onClick={onCerrar}
          aria-label="Cerrar"
          autoFocus
          className="absolute right-4 top-4 flex size-9 cursor-pointer items-center justify-center text-brand-gray hover:bg-brand-light"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">
            <path d="M12 10.586l4.95-4.95 1.414 1.414-4.95 4.95 4.95 4.95-1.414 1.414-4.95-4.95-4.95 4.95-1.414-1.414 4.95-4.95-4.95-4.95L7.05 5.636z" fill="currentColor" />
          </svg>
        </button>
        <div className="flex flex-col gap-1 pr-10">
          {etiqueta && <span className="text-xs font-bold uppercase tracking-[0.1em] text-brand-blue">{etiqueta}</span>}
          <h2 id={id} className="text-2xl font-bold leading-[1.3] text-black">
            {titulo}
          </h2>
        </div>
        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}

/** Campo de formulario con etiqueta encima (formularios simulados del prototipo). */
export function Campo({ etiqueta, children }: { etiqueta: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5 text-sm font-bold text-brand-gray">
      {etiqueta}
      {children}
    </label>
  );
}

export const ENTRADA =
  'w-full border border-brand-border bg-white px-3 py-2.5 text-sm font-normal text-black placeholder:text-brand-muted focus:border-black focus:outline-none';
