/* Enlaces oficiales de la Biblioteca (los mismos del sitio al aire, diciembre de 2026). */

const EDS = 'https://research.ebsco.com/c/umfcdn/results';
/** Carpeta de imágenes publicadas en el sitio al aire. */
export const MEDIOS = 'https://www.icesi.edu.co/biblioteca/wp-content/uploads';

export const FORMULARIO_SERVICIOS = 'https://www.icesi.edu.co/servicios-biblioteca/index.php';
export const FORMULARIO_SUGERENCIA =
  'https://forms.cloud.microsoft/pages/responsepage.aspx?id=KweU6T5S_kuG4kQsXhCyRNPobKN31zNNvNAMYuV_LB5UNExZV1I1N0lGOTU0OEJRRThZRlpJQk5SUC4u&route=shorturl';
export const RESOLUCION_MULTAS =
  'https://www.icesi.edu.co/wp-content/uploads/2025/10/Reso-1649-de-2025-valores-derechos-pecuniarios-2026.pdf';

export const REDES = {
  facebook: 'https://www.facebook.com/biblioicesi',
  instagram: 'https://www.instagram.com/biblioicesi/',
  youtube: 'https://www.youtube.com/channel/UCdrU3JE_YnRw1uBaZVMO4qA/',
};

export type FuenteBusqueda = 'todo' | 'coleccion' | 'repositorio' | 'datos' | 'revistas' | 'google';

/** Dirección de resultados de cada fuente. Es el mismo mapa del buscador del sitio al aire, más Google Académico. */
export function urlBusqueda(fuente: FuenteBusqueda, texto: string) {
  const q = encodeURIComponent(texto.trim());
  switch (fuente) {
    case 'coleccion':
      return `${EDS}?q=${q}&limiters=FC%3AY&autocorrect=y`;
    case 'repositorio':
      return `https://repository.icesi.edu.co/search?query=${q}`;
    case 'datos':
      return `https://opendata.icesi.edu.co/dataverse/root/?q=${q}`;
    case 'revistas':
      return `https://publications.ebsco.com/c/iqlcb2?search=${q}&highlightTag=mark`;
    case 'google':
      return `https://scholar.google.com/scholar?q=${q}`;
    default:
      return `${EDS}?q=${q}&autocorrect=y`;
  }
}

/** Abre los resultados en otra pestaña. Si no hay texto no hace nada y devuelve false. */
export function abrirBusqueda(fuente: FuenteBusqueda, texto: string) {
  if (!texto.trim()) return false;
  window.open(urlBusqueda(fuente, texto), '_blank', 'noopener,noreferrer');
  return true;
}
