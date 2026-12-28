import { useState, type ReactNode } from 'react';

/** Foto enlazada desde el sitio al aire. Si no carga, muestra `respaldo` en el mismo espacio. */
export default function FotoRemota({ src, alt, className = '', respaldo = null }: { src?: string; alt: string; className?: string; respaldo?: ReactNode }) {
  const [fallo, setFallo] = useState(false);
  if (!src || fallo) {
    return (
      <span role={alt ? 'img' : undefined} aria-label={alt || undefined} className={`flex items-center justify-center bg-brand-light ${className}`}>
        {respaldo}
      </span>
    );
  }
  return <img src={src} alt={alt} loading="lazy" onError={() => setFallo(true)} className={`object-cover ${className}`} />;
}
