/*
 * Trivia "¿Qué leo ahora?" de Cultura y creatividad.
 *
 * LISTA DE EJEMPLO: son libros reales, pero falta confirmar que estén en la colección de la biblioteca.
 * Para cambiar la lista basta con editar LIBROS: cada libro lleva sus etiquetas de ánimo, extensión,
 * formato y origen, y una frase corta que explica por qué se recomienda.
 * Si se agrega `portada` (URL de una imagen), se muestra la portada real en vez de la tipográfica.
 */

export type Animo = 'reir' | 'emocionarme' | 'inquietarme' | 'pensar' | 'escapar';
export type Extension = 'corto' | 'medio' | 'largo';
export type Formato = 'novela' | 'cuentos' | 'real' | 'distinto';
export type Origen = 'colombia' | 'latam' | 'mundo';
export type Lugar = 'mio' | 'hamaca' | 'biblioteca';

export interface Libro {
  titulo: string;
  autor: string;
  anio: number;
  /** Páginas aproximadas, para orientar. */
  paginas: number;
  animo: Animo[];
  extension: Extension;
  formato: Formato;
  origen: Origen;
  /** Por qué se recomienda, en una o dos frases. */
  porque: string;
  /** Color de la portada tipográfica (tokens del sitio). */
  color: string;
  portada?: string;
}

/* Colores de la portada tipográfica: tokens del Figma. */
const NARANJA = '#FF6735';
const VERDE = '#4CB979';
const AZUL = '#5454E9';
const AMARILLO = '#E4EB60';
const MORADO = '#865CF0';
const NEGRO = '#27272A';
const LADRILLO = '#B83A10';

export const LIBROS: Libro[] = [
  // Colombia
  { titulo: 'Cien años de soledad', autor: 'Gabriel García Márquez', anio: 1967, paginas: 470, animo: ['escapar', 'emocionarme'], extension: 'largo', formato: 'novela', origen: 'colombia', color: AMARILLO, porque: 'Siete generaciones de los Buendía en Macondo. Si nunca lo leíste, este es el momento; si ya lo hiciste, se lee distinto cada vez.' },
  { titulo: 'Crónica de una muerte anunciada', autor: 'Gabriel García Márquez', anio: 1981, paginas: 120, animo: ['inquietarme'], extension: 'corto', formato: 'novela', origen: 'colombia', color: LADRILLO, porque: 'Todo el pueblo sabe que van a matar a Santiago Nasar y nadie lo evita. Desde la primera línea sabes el final y aun así no puedes soltarlo.' },
  { titulo: '¡Que viva la música!', autor: 'Andrés Caicedo', anio: 1977, paginas: 200, animo: ['escapar', 'reir'], extension: 'corto', formato: 'novela', origen: 'colombia', color: NARANJA, porque: 'Cali, salsa y rumba hasta el amanecer, contada por una muchacha que lo deja todo por la música. La novela más caleña que existe.' },
  { titulo: 'Delirio', autor: 'Laura Restrepo', anio: 2004, paginas: 340, animo: ['inquietarme', 'pensar'], extension: 'medio', formato: 'novela', origen: 'colombia', color: MORADO, porque: 'Un hombre vuelve a casa y encuentra a su esposa perdida en la locura. Bogotá en los años del narcotráfico, contada a varias voces.' },
  { titulo: 'Los ejércitos', autor: 'Evelio Rosero', anio: 2007, paginas: 200, animo: ['inquietarme'], extension: 'corto', formato: 'novela', origen: 'colombia', color: NEGRO, porque: 'Un pueblo pequeño atrapado entre todos los grupos armados, visto por un viejo profesor. Corta, dura y necesaria.' },
  { titulo: 'El olvido que seremos', autor: 'Héctor Abad Faciolince', anio: 2006, paginas: 270, animo: ['emocionarme'], extension: 'medio', formato: 'real', origen: 'colombia', color: AZUL, porque: 'Un hijo escribe sobre su padre, un médico que defendía los derechos humanos en Medellín. Ten pañuelos cerca.' },
  { titulo: 'Memoria por correspondencia', autor: 'Emma Reyes', anio: 2012, paginas: 200, animo: ['emocionarme'], extension: 'corto', formato: 'real', origen: 'colombia', color: VERDE, porque: 'Cartas en las que la pintora cuenta su infancia de abandono en Bogotá, sin una gota de lástima. Imposible no quererla.' },
  { titulo: 'La vorágine', autor: 'José Eustasio Rivera', anio: 1924, paginas: 300, animo: ['escapar', 'inquietarme'], extension: 'medio', formato: 'novela', origen: 'colombia', color: VERDE, porque: 'Una huida que termina tragada por la selva y las caucherías. Aventura salvaje y denuncia, cien años después sigue viva.' },

  // Latinoamérica
  { titulo: 'Pedro Páramo', autor: 'Juan Rulfo', anio: 1955, paginas: 130, animo: ['inquietarme', 'pensar'], extension: 'corto', formato: 'novela', origen: 'latam', color: LADRILLO, porque: 'Juan Preciado llega a Comala a buscar a su padre y encuentra un pueblo lleno de murmullos. Breve y fantasmal.' },
  { titulo: 'Distancia de rescate', autor: 'Samanta Schweblin', anio: 2014, paginas: 120, animo: ['inquietarme'], extension: 'corto', formato: 'novela', origen: 'latam', color: NARANJA, porque: 'Una conversación al borde de la muerte en un pueblo del campo argentino. Suspenso puro que se lee de un tirón.' },
  { titulo: 'Las cosas que perdimos en el fuego', autor: 'Mariana Enriquez', anio: 2016, paginas: 200, animo: ['inquietarme'], extension: 'corto', formato: 'cuentos', origen: 'latam', color: NEGRO, porque: 'Cuentos de terror que pasan en barrios reales de Buenos Aires. Uno por noche, si te atreves.' },
  { titulo: 'Ficciones', autor: 'Jorge Luis Borges', anio: 1944, paginas: 200, animo: ['pensar'], extension: 'corto', formato: 'cuentos', origen: 'latam', color: AZUL, porque: 'Bibliotecas infinitas, laberintos y mundos inventados. Cuentos cortos que te dejan pensando días.' },
  { titulo: 'Rayuela', autor: 'Julio Cortázar', anio: 1963, paginas: 600, animo: ['pensar', 'escapar'], extension: 'largo', formato: 'novela', origen: 'latam', color: MORADO, porque: 'Una novela que se puede leer en el orden que quieras, entre París y Buenos Aires. Un juego para lectores curiosos.' },
  { titulo: 'La casa de los espíritus', autor: 'Isabel Allende', anio: 1982, paginas: 450, animo: ['emocionarme', 'escapar'], extension: 'largo', formato: 'novela', origen: 'latam', color: NARANJA, porque: 'Tres generaciones de mujeres de la familia Trueba, entre la magia y la historia de Chile. Para perderte varias semanas.' },
  { titulo: 'Como agua para chocolate', autor: 'Laura Esquivel', anio: 1989, paginas: 250, animo: ['emocionarme', 'reir'], extension: 'medio', formato: 'novela', origen: 'latam', color: LADRILLO, porque: 'Una historia de amor contada en recetas: cada capítulo empieza con un plato. Dulce, picante y con humor.' },
  { titulo: 'El túnel', autor: 'Ernesto Sabato', anio: 1948, paginas: 150, animo: ['inquietarme', 'pensar'], extension: 'corto', formato: 'novela', origen: 'latam', color: NEGRO, porque: 'Un pintor confiesa desde la primera página que mató a la única persona que lo entendía. Obsesión en estado puro.' },
  { titulo: 'Tres tristes tigres', autor: 'Guillermo Cabrera Infante', anio: 1967, paginas: 450, animo: ['reir', 'escapar'], extension: 'largo', formato: 'novela', origen: 'latam', color: AMARILLO, porque: 'La noche de La Habana en los años 50, llena de juegos de palabras. Para leer en voz alta y reírse.' },
  { titulo: 'El libro de los abrazos', autor: 'Eduardo Galeano', anio: 1989, paginas: 270, animo: ['emocionarme', 'pensar'], extension: 'medio', formato: 'cuentos', origen: 'latam', color: VERDE, porque: 'Textos de media página que se abren en cualquier parte. Ideal para leer de a poquito y compartir.' },
  { titulo: 'Veinte poemas de amor y una canción desesperada', autor: 'Pablo Neruda', anio: 1924, paginas: 100, animo: ['emocionarme'], extension: 'corto', formato: 'distinto', origen: 'latam', color: MORADO, porque: '"Puedo escribir los versos más tristes esta noche…" Poemas para leer despacio, o para mandarle uno a alguien.' },
  { titulo: 'Toda Mafalda', autor: 'Quino', anio: 1993, paginas: 650, animo: ['reir', 'pensar'], extension: 'medio', formato: 'distinto', origen: 'latam', color: AZUL, porque: 'Todas las tiras de la niña que odia la sopa y se preocupa por el mundo. Se lee a ratos y nunca pasa de moda.' },

  // El mundo
  { titulo: 'El principito', autor: 'Antoine de Saint-Exupéry', anio: 1943, paginas: 100, animo: ['emocionarme', 'pensar'], extension: 'corto', formato: 'novela', origen: 'mundo', color: AMARILLO, porque: 'Un aviador perdido en el desierto y un niño que viene de otro planeta. Se lee en una tarde y se recuerda toda la vida.' },
  { titulo: 'Persépolis', autor: 'Marjane Satrapi', anio: 2000, paginas: 350, animo: ['emocionarme', 'pensar'], extension: 'medio', formato: 'distinto', origen: 'mundo', color: NEGRO, porque: 'Novela gráfica sobre crecer en Irán durante la revolución. En blanco y negro, divertida y desgarradora a la vez.' },
  { titulo: '1984', autor: 'George Orwell', anio: 1949, paginas: 330, animo: ['inquietarme', 'pensar'], extension: 'medio', formato: 'novela', origen: 'mundo', color: LADRILLO, porque: 'El Gran Hermano te vigila. La distopía que inventó palabras que seguimos usando para hablar del presente.' },
  { titulo: 'Ensayo sobre la ceguera', autor: 'José Saramago', anio: 1995, paginas: 330, animo: ['inquietarme', 'pensar'], extension: 'medio', formato: 'novela', origen: 'mundo', color: MORADO, porque: 'Una epidemia de ceguera blanca deja a una ciudad entera sin ver. Qué queda de nosotros cuando todo se cae.' },
  { titulo: 'Sapiens: de animales a dioses', autor: 'Yuval Noah Harari', anio: 2011, paginas: 500, animo: ['pensar'], extension: 'largo', formato: 'real', origen: 'mundo', color: AZUL, porque: 'Cómo un simio sin importancia terminó dominando el planeta. Historia de la humanidad para conversar en cualquier mesa.' },
  { titulo: 'Guía del autoestopista galáctico', autor: 'Douglas Adams', anio: 1979, paginas: 200, animo: ['reir', 'escapar'], extension: 'corto', formato: 'novela', origen: 'mundo', color: VERDE, porque: 'Demuelen la Tierra para construir una autopista espacial y Arthur sale de viaje en bata. Absurda y muy divertida.' },
  { titulo: 'La conjura de los necios', autor: 'John Kennedy Toole', anio: 1980, paginas: 400, animo: ['reir'], extension: 'largo', formato: 'novela', origen: 'mundo', color: NARANJA, porque: 'Ignatius J. Reilly contra el mundo moderno en Nueva Orleans. Uno de los personajes más ridículos y queribles de la literatura.' },
  { titulo: 'Harry Potter y la piedra filosofal', autor: 'J. K. Rowling', anio: 1997, paginas: 260, animo: ['escapar'], extension: 'medio', formato: 'novela', origen: 'mundo', color: MORADO, porque: 'Una carta, un tren desde el andén 9 ¾ y un castillo lleno de magia. Para volver a tener once años.' },
  { titulo: 'Kafka en la orilla', autor: 'Haruki Murakami', anio: 2002, paginas: 600, animo: ['escapar', 'inquietarme'], extension: 'largo', formato: 'novela', origen: 'mundo', color: AZUL, porque: 'Un chico que huye de casa, un anciano que habla con gatos y una biblioteca en medio de todo. Raro y adictivo.' },
];

/* ---------------------------------------------------------------------------------------------- */
/* Preguntas                                                                                      */
/* ---------------------------------------------------------------------------------------------- */

export interface Opcion<T extends string> {
  id: T | 'igual';
  texto: string;
}

export interface Pregunta<T extends string = string> {
  id: 'animo' | 'extension' | 'formato' | 'origen' | 'lugar';
  titulo: string;
  opciones: Opcion<T>[];
}

export const PREGUNTAS: Pregunta[] = [
  {
    id: 'animo',
    titulo: '¿Cómo quieres sentirte?',
    opciones: [
      { id: 'reir', texto: 'Quiero reírme' },
      { id: 'emocionarme', texto: 'Quiero que me conmueva' },
      { id: 'inquietarme', texto: 'Quiero algo que me inquiete' },
      { id: 'pensar', texto: 'Quiero quedarme pensando' },
      { id: 'escapar', texto: 'Quiero irme a otro mundo' },
    ],
  },
  {
    id: 'extension',
    titulo: '¿Cuánto tiempo le vas a dedicar?',
    opciones: [
      { id: 'corto', texto: 'Una tarde o un fin de semana' },
      { id: 'medio', texto: 'Un par de semanas' },
      { id: 'largo', texto: 'Todas las vacaciones' },
    ],
  },
  {
    id: 'formato',
    titulo: '¿Qué te provoca leer?',
    opciones: [
      { id: 'novela', texto: 'Una buena novela' },
      { id: 'cuentos', texto: 'Cuentos o textos cortos' },
      { id: 'real', texto: 'Una historia real' },
      { id: 'distinto', texto: 'Algo distinto: poesía o cómic' },
      { id: 'igual', texto: 'Me da igual, sorpréndeme' },
    ],
  },
  {
    id: 'origen',
    titulo: '¿De dónde quieres que venga?',
    opciones: [
      { id: 'colombia', texto: 'De Colombia' },
      { id: 'latam', texto: 'De Latinoamérica' },
      { id: 'mundo', texto: 'De otra parte del mundo' },
      { id: 'igual', texto: 'De donde sea' },
    ],
  },
  {
    id: 'lugar',
    titulo: '¿Dónde lo vas a leer?',
    opciones: [
      { id: 'mio', texto: 'En el MIO o entre clases' },
      { id: 'hamaca', texto: 'En una hamaca, sin afán' },
      { id: 'biblioteca', texto: 'En un rincón de la biblioteca' },
    ],
  },
];

export type Respuestas = Partial<Record<Pregunta['id'], string>>;

/* ---------------------------------------------------------------------------------------------- */
/* Recomendación                                                                                  */
/* ---------------------------------------------------------------------------------------------- */

/** Puntaje de un libro según las respuestas. El ánimo pesa más; el lugar solo desempata. */
export function puntaje(libro: Libro, r: Respuestas): number {
  let p = 0;
  if (r.animo && libro.animo.includes(r.animo as Animo)) p += libro.animo[0] === r.animo ? 5 : 4;
  if (r.extension === libro.extension) p += 3;
  else if (r.extension === 'medio' || libro.extension === 'medio') p += 1; // vecinos
  if (r.formato && r.formato !== 'igual' && r.formato === libro.formato) p += 3;
  if (r.origen && r.origen !== 'igual' && r.origen === libro.origen) p += 2;
  if (r.lugar === 'mio' && (libro.extension === 'corto' || libro.formato === 'cuentos' || libro.formato === 'distinto')) p += 1;
  if (r.lugar === 'hamaca' && (libro.animo.includes('escapar') || libro.extension === 'largo')) p += 1;
  if (r.lugar === 'biblioteca' && libro.animo.includes('pensar')) p += 1;
  return p;
}

/** Libros ordenados del más al menos afín; los empates se barajan para que no salga siempre el mismo. */
export function recomendar(r: Respuestas, libros: Libro[] = LIBROS): Libro[] {
  return libros
    .map((libro) => ({ libro, p: puntaje(libro, r), azar: Math.random() }))
    .sort((a, b) => b.p - a.p || a.azar - b.azar)
    .map((x) => x.libro);
}

/** Frases cortas que explican por qué salió ese libro. */
export function motivos(libro: Libro, r: Respuestas): string[] {
  const m: string[] = [];
  const animo: Record<Animo, string> = {
    reir: 'Para reírte',
    emocionarme: 'Para conmoverte',
    inquietarme: 'Para inquietarte',
    pensar: 'Para pensar',
    escapar: 'Para irte a otro mundo',
  };
  if (r.animo && libro.animo.includes(r.animo as Animo)) m.push(animo[r.animo as Animo]);
  m.push(
    libro.extension === 'corto' ? `Corto · unas ${libro.paginas} páginas` : libro.extension === 'medio' ? `Mediano · unas ${libro.paginas} páginas` : `Largo · unas ${libro.paginas} páginas`,
  );
  m.push(libro.origen === 'colombia' ? 'De Colombia' : libro.origen === 'latam' ? 'De Latinoamérica' : 'Del mundo');
  return m;
}

/** Búsqueda del libro en el catálogo público (EDS), donde también se reserva. */
export const urlCatalogo = (libro: Libro) =>
  `https://research.ebsco.com/c/umfcdn/search/results?limiters=&q=${encodeURIComponent(`${libro.titulo} ${libro.autor}`)}&type=0`;
