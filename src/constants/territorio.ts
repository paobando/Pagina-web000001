/**
 * Identidad "Biblioteca · Territorio de saberes".
 * Cada sección del sitio hereda, de forma discreta, el elemento del piso con el que se relaciona:
 *   Aire (piso 3)   → Investigación
 *   Agua (piso 2)   → Creatividad
 *   Tierra (piso 1) → Cultura
 *   Fuego           → Transversal: lo que nos reúne (la biblioteca, su gente, sus encuentros)
 */
import simboloAire from '../assets/territorio/simbolo-aire.svg';
import simboloAgua from '../assets/territorio/simbolo-agua.svg';
import simboloTierra from '../assets/territorio/simbolo-tierra.svg';
import simboloFuego from '../assets/territorio/simbolo-fuego.svg';
import colibri from '../assets/territorio/colibri.svg';
import ballena from '../assets/territorio/ballena.svg';
import arbol from '../assets/territorio/arbol.svg';
import persona from '../assets/territorio/persona.svg';

export type Elemento = 'aire' | 'agua' | 'tierra' | 'fuego';

type InfoElemento = {
  label: string; pillar: string; symbol: string; animal: string; edge: string;
  /** Color de relleno y color de texto accesible sobre blanco (variables de src/index.css) */
  color: string; ink: string;
  /** Piso y sala (solo aire, agua y tierra; el fuego es transversal) */
  piso?: number; room?: string; verb: string; path: string;
};

export const ELEMENTOS: Record<Elemento, InfoElemento> = {
  aire: { label: 'Aire', pillar: 'Investigación', symbol: simboloAire, animal: colibri, edge: 'bg-aire', color: 'var(--color-aire)', ink: 'var(--color-aire-ink)', piso: 3, room: 'Sala Colibrí', verb: 'Explorar', path: '/catalogo-publico' },
  agua: { label: 'Agua', pillar: 'Creatividad', symbol: simboloAgua, animal: ballena, edge: 'bg-agua', color: 'var(--color-agua)', ink: 'var(--color-agua)', piso: 2, room: 'Sala ballena jorobada', verb: 'Fluir', path: '/reserva-de-salas' },
  tierra: { label: 'Tierra', pillar: 'Cultura', symbol: simboloTierra, animal: arbol, edge: 'bg-tierra', color: 'var(--color-tierra)', ink: 'var(--color-tierra-ink)', piso: 1, room: 'Raíces', verb: 'Cultivar', path: '/cultura-y-creatividad' },
  fuego: { label: 'Fuego', pillar: 'Encuentros', symbol: simboloFuego, animal: persona, edge: 'bg-fuego', color: 'var(--color-fuego)', ink: 'var(--color-fuego-ink)', verb: 'Encender', path: '/agenda' },
};

/**
 * Tabla única de pisos: pilar → elemento → piso. La usan Pisos (Inicio), la agenda, los hubs,
 * Quiénes somos y las etiquetas de cabecera. Si cambia un piso, se cambia aquí y en ningún otro lado.
 */
export type Pilar = 'investigacion' | 'creatividad' | 'cultura';
export const PILAR_A_ELEMENTO: Record<Pilar, Exclude<Elemento, 'fuego'>> = { investigacion: 'aire', creatividad: 'agua', cultura: 'tierra' };
export const pisoDePilar = (p: Pilar) => ELEMENTOS[PILAR_A_ELEMENTO[p]].piso as 1 | 2 | 3;
/** "Investigación · Piso 3" */
export const etiquetaDePilar = (p: Pilar) => `${ELEMENTOS[PILAR_A_ELEMENTO[p]].pillar} · Piso ${pisoDePilar(p)}`;

/** Variables CSS que heredan los componentes de una página interna (tarjetas, enlaces destacados). */
export function varsDeElemento(el: Elemento): Record<string, string> {
  return { '--el': ELEMENTOS[el].color, '--el-ink': ELEMENTOS[el].ink };
}

// Primer prefijo que coincida gana. Editable a mano.
const RUTAS: [string, Elemento][] = [
  // Creatividad · Agua: espacios y equipos para crear
  ['/reserva-de-salas', 'agua'],
  ['/prestamo-de-recursos-moviles', 'agua'],
  ['/servicios', 'agua'],
  // Cultura · Tierra (piso 1: circulación, hall, auditorio)
  ['/cultura-y-creatividad', 'tierra'],
  ['/extension-cultural', 'tierra'],
  ['/prestamo-de-material-impreso', 'tierra'],
  // Tocadiscos vive en el piso 3 (sala de vinilos), así que cae en Aire por defecto
  // Encuentros · Fuego (transversal)
  ['/agenda', 'fuego'],
  ['/la-biblioteca', 'fuego'],
  ['/sobre-la-biblioteca', 'fuego'],
  ['/quienes-somos', 'fuego'],
  ['/noticias-y-novedades', 'fuego'],
  ['/noticia', 'fuego'],
  ['/preguntas-frecuentes', 'fuego'],
  ['/contacto', 'fuego'],
  ['/yo-soy', 'fuego'],
  // Investigación · Aire: todo lo demás (recursos, formación, préstamo de libros, convenios)
];

export function elementoDeRuta(pathname: string): Elemento {
  const hit = RUTAS.find(([prefix]) => pathname === prefix || pathname.startsWith(prefix + '/') || pathname.startsWith(prefix + '-'));
  return hit ? hit[1] : 'aire';
}
