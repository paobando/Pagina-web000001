import { useEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bus,
  CalendarDays,
  Coffee,
  Dices,
  Earth,
  ExternalLink,
  Footprints,
  Ghost,
  Heart,
  Laugh,
  Layers,
  Library,
  Lightbulb,
  MapPin,
  Palette,
  Plane,
  Rocket,
  RotateCcw,
  Shuffle,
  Sun,
  TreePalm,
} from 'lucide-react';
import { BOTON_CONTORNO, BOTON_NEGRO } from './PaginaServicio';
import { LIBROS, PREGUNTAS, motivos, recomendar, urlCatalogo, type Libro, type Respuestas } from '../constants/triviaLibros';

/*
 * "¿Qué leo ahora?": cinco preguntas rápidas y una recomendación de la colección,
 * inspirada en la trivia de libreriaposdata.com. Los libros y las preguntas viven en constants/triviaLibros.ts.
 */

const ICONOS: Record<string, ComponentType<{ className?: string; strokeWidth?: number }>> = {
  reir: Laugh,
  emocionarme: Heart,
  inquietarme: Ghost,
  pensar: Lightbulb,
  escapar: Rocket,
  corto: Coffee,
  medio: CalendarDays,
  largo: Sun,
  novela: BookOpen,
  cuentos: Layers,
  real: Footprints,
  distinto: Palette,
  colombia: MapPin,
  latam: Earth,
  mundo: Plane,
  mio: Bus,
  hamaca: TreePalm,
  biblioteca: Library,
};
const iconoDe = (preguntaId: string, opcionId: string) => (opcionId === 'igual' ? (preguntaId === 'formato' ? Dices : Shuffle) : ICONOS[opcionId]);

/** Texto oscuro sobre las portadas claras (amarillo). */
const esClaro = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255) > 170;
};

/** Portada tipográfica con los colores del sitio, o la real si el libro trae `portada`. */
function Portada({ libro, tamano = 'grande' }: { libro: Libro; tamano?: 'grande' | 'mini' }) {
  const grande = tamano === 'grande';
  if (libro.portada) {
    return <img src={libro.portada} alt={`Portada de ${libro.titulo}`} className="aspect-[2/3] w-full object-cover shadow-[6px_6px_0_#000]" />;
  }
  const claro = esClaro(libro.color);
  return (
    <div
      role="img"
      aria-label={`Portada de ${libro.titulo}, de ${libro.autor}`}
      className={`relative flex aspect-[2/3] w-full flex-col justify-between overflow-hidden ${grande ? 'p-5 shadow-[8px_8px_0_#000] md:p-6' : 'p-2 shadow-[3px_3px_0_#000]'} ${claro ? 'text-brand-gray' : 'text-white'}`}
      style={{ background: libro.color }}
    >
      {/* Lomo */}
      <span className={`absolute inset-y-0 left-0 ${grande ? 'w-3' : 'w-1'} ${claro ? 'bg-black/10' : 'bg-black/20'}`} aria-hidden="true" />
      <span className={`font-bold leading-[1.1] ${grande ? 'hyphens-auto break-words text-xl md:text-[28px]' : 'line-clamp-4 text-[11px]'}`} aria-hidden="true">
        {libro.titulo}
      </span>
      <span className="flex flex-col gap-2" aria-hidden="true">
        <span className={`h-px ${grande ? 'w-10' : 'w-4'} ${claro ? 'bg-brand-gray' : 'bg-white'}`} />
        <span className={grande ? 'text-sm leading-[1.3]' : 'line-clamp-2 text-[9px] leading-[1.2]'}>{libro.autor}</span>
      </span>
    </div>
  );
}

/** Tres portadas en abanico para la pantalla de inicio. */
function Abanico() {
  const muestra = [LIBROS[2], LIBROS[20], LIBROS[9]];
  return (
    <div className="relative h-[200px] w-[250px] shrink-0 md:h-[240px] md:w-[300px]" aria-hidden="true">
      {muestra.map((l, i) => (
        <motion.div
          key={l.titulo}
          className="absolute top-4 w-[110px] md:w-[130px]"
          style={{ left: `${i * 28}%`, zIndex: i === 1 ? 2 : 1 }}
          initial={{ rotate: 0, y: 10, opacity: 0 }}
          animate={{ rotate: (i - 1) * 9, y: i === 1 ? -8 : 6, opacity: 1 }}
          transition={{ delay: 0.1 * i, type: 'spring', stiffness: 160, damping: 18 }}
        >
          <Portada libro={l} tamano="mini" />
        </motion.div>
      ))}
    </div>
  );
}

type Paso = 'inicio' | number | 'resultado';

export default function TriviaLibros() {
  const [paso, setPaso] = useState<Paso>('inicio');
  const [respuestas, setRespuestas] = useState<Respuestas>({});
  const [ranking, setRanking] = useState<Libro[]>([]);
  const [indice, setIndice] = useState(0);
  const tituloRef = useRef<HTMLHeadingElement>(null);
  const primerRender = useRef(true);

  /* Al cambiar de paso, el foco va al título nuevo (lectores de pantalla y teclado). */
  useEffect(() => {
    if (primerRender.current) {
      primerRender.current = false;
      return;
    }
    tituloRef.current?.focus({ preventScroll: true });
  }, [paso, indice]);

  const responder = (preguntaId: string, opcionId: string) => {
    const nuevas = { ...respuestas, [preguntaId]: opcionId };
    setRespuestas(nuevas);
    const n = paso as number;
    if (n < PREGUNTAS.length - 1) {
      setPaso(n + 1);
    } else {
      setRanking(recomendar(nuevas));
      setIndice(0);
      setPaso('resultado');
    }
  };

  const reiniciar = () => {
    setRespuestas({});
    setIndice(0);
    setPaso(0);
  };

  const libro = ranking[indice];
  /* Otras tres del ranking, sin repetir la actual. */
  const tambien = useMemo(() => ranking.filter((l) => l !== libro).slice(0, 3), [ranking, libro]);

  const transicion = { initial: { opacity: 0, x: 24 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -24 }, transition: { duration: 0.25 } };

  return (
    <section id="que-leo" lang="es" className="scroll-mt-24 bg-brand-yellow py-12 md:py-20" aria-labelledby="trivia-titulo">
      <div className="mx-auto flex w-full max-w-[1488px] flex-col gap-8 px-4 md:px-8 lg:flex-row lg:gap-16 lg:px-[120px]">
        {/* Columna fija: nombre de la trivia y avance */}
        <div className="flex flex-col gap-4 lg:w-[34%] lg:shrink-0">
          <span className="self-start bg-black px-2 py-1 text-xs font-bold leading-[1.3] tracking-[0.1em] text-brand-yellow">TRIVIA</span>
          <h2 id="trivia-titulo" className="text-[32px] font-bold leading-[1.1] text-black md:text-[52px]">
            ¿Qué leo ahora?
          </h2>
          <p className="text-lg font-extralight leading-[1.3] text-black md:text-2xl">
            Responde cinco preguntas y te decimos qué libro de la colección llevarte a casa.
          </p>
          {typeof paso === 'number' && (
            <div className="mt-2 flex flex-col gap-2" aria-hidden="true">
              <div className="flex gap-1.5">
                {PREGUNTAS.map((p, i) => (
                  <span key={p.id} className={`h-2 flex-1 transition-colors ${i <= paso ? 'bg-black' : 'bg-black/15'}`} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Tarjeta de juego */}
        <div className="min-w-0 flex-1 border-2 border-black bg-white p-5 shadow-[8px_8px_0_#000] md:p-10">
          <AnimatePresence mode="wait" initial={false}>
            {paso === 'inicio' && (
              <motion.div key="inicio" {...transicion} className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
                <Abanico />
                <div className="flex flex-col items-center gap-4 md:items-start">
                  <h3 ref={tituloRef} tabIndex={-1} className="text-2xl font-bold leading-[1.3] text-black outline-none md:text-[32px]">
                    Tu próximo libro está a cinco clics
                  </h3>
                  <p className="text-base leading-[1.3] text-brand-gray-400">
                    Dinos cómo te quieres sentir, cuánto tiempo tienes y qué te provoca. Al final lo buscas en el catálogo y lo reservas.
                  </p>
                  <button type="button" onClick={() => setPaso(0)} className={`${BOTON_NEGRO} cursor-pointer text-base`}>
                    Empezar la trivia
                    <ArrowRight className="size-5" />
                  </button>
                </div>
              </motion.div>
            )}

            {typeof paso === 'number' && (
              <motion.fieldset key={`p${paso}`} {...transicion} className="flex flex-col gap-6">
                <legend className="sr-only">
                  Pregunta {paso + 1} de {PREGUNTAS.length}: {PREGUNTAS[paso].titulo}
                </legend>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm font-bold leading-[1.3] text-brand-muted">
                    Pregunta {paso + 1} de {PREGUNTAS.length}
                  </span>
                  {paso > 0 && (
                    <button
                      type="button"
                      onClick={() => setPaso(paso - 1)}
                      className="flex cursor-pointer items-center gap-1 text-sm font-bold text-brand-blue hover:underline"
                    >
                      <ArrowLeft className="size-4" />
                      Anterior
                    </button>
                  )}
                </div>
                <h3 ref={tituloRef} tabIndex={-1} className="text-2xl font-bold leading-[1.2] text-black outline-none md:text-[40px]">
                  {PREGUNTAS[paso].titulo}
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {PREGUNTAS[paso].opciones.map((o) => {
                    const Icono = iconoDe(PREGUNTAS[paso].id, o.id);
                    const elegida = respuestas[PREGUNTAS[paso].id] === o.id;
                    return (
                      <button
                        key={o.id}
                        type="button"
                        aria-pressed={elegida}
                        onClick={() => responder(PREGUNTAS[paso].id, o.id)}
                        className={`group flex min-h-[64px] cursor-pointer items-center gap-4 border-2 border-black px-4 py-3 text-left text-base font-bold leading-[1.3] transition-all hover:-translate-y-0.5 hover:bg-black hover:text-white hover:shadow-[4px_4px_0_#E4EB60] md:text-lg ${
                          elegida ? 'bg-black text-white' : 'bg-white text-black'
                        }`}
                      >
                        <span
                          className={`flex size-10 shrink-0 items-center justify-center transition-colors group-hover:bg-brand-yellow group-hover:text-black ${
                            elegida ? 'bg-brand-yellow text-black' : 'bg-brand-light'
                          }`}
                        >
                          <Icono className="size-5" strokeWidth={1.75} />
                        </span>
                        {o.texto}
                      </button>
                    );
                  })}
                </div>
              </motion.fieldset>
            )}

            {paso === 'resultado' && libro && (
              <motion.div key={`r${indice}`} {...transicion} className="flex flex-col gap-8">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start md:gap-10">
                  <motion.div
                    className="w-[140px] shrink-0 self-center sm:w-[200px] sm:self-start md:w-[220px]"
                    initial={{ rotate: -6, scale: 0.9 }}
                    animate={{ rotate: -2, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 14 }}
                  >
                    <Portada libro={libro} />
                  </motion.div>
                  <div className="flex min-w-0 flex-col gap-4">
                    <span className="text-sm font-bold leading-[1.3] text-brand-muted">{indice === 0 ? 'Tu próxima lectura es…' : 'Otra opción para ti'}</span>
                    <div className="flex flex-col gap-1">
                      <h3 ref={tituloRef} tabIndex={-1} className="text-[28px] font-bold leading-[1.15] text-black outline-none md:text-[40px]">
                        {libro.titulo}
                      </h3>
                      <p className="text-base leading-[1.3] text-brand-gray-400 md:text-lg">
                        {libro.autor} · {libro.anio}
                      </p>
                    </div>
                    <ul className="flex flex-wrap gap-2" aria-label="Por qué te lo recomendamos">
                      {motivos(libro, respuestas).map((m) => (
                        <li key={m} className="bg-brand-yellow/60 px-2 py-1 text-xs font-bold leading-[1.3] text-black">
                          {m}
                        </li>
                      ))}
                    </ul>
                    <p className="text-base leading-[1.4] text-brand-gray">{libro.porque}</p>
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a href={urlCatalogo(libro)} target="_blank" rel="noreferrer" className={`${BOTON_NEGRO} text-base`}>
                        Buscar y reservar en el catálogo
                        <ExternalLink className="size-4" />
                        <span className="sr-only">(se abre en una pestaña nueva)</span>
                      </a>
                      {indice < ranking.length - 1 && (
                        <button type="button" onClick={() => setIndice(indice + 1)} className={`${BOTON_CONTORNO} cursor-pointer text-base`}>
                          <Shuffle className="size-4" />
                          Otra recomendación
                        </button>
                      )}
                    </div>
                    <button type="button" onClick={reiniciar} className="flex cursor-pointer items-center gap-1 self-start text-sm font-bold text-brand-blue hover:underline">
                      <RotateCcw className="size-4" />
                      Volver a empezar
                    </button>
                  </div>
                </div>

                {tambien.length > 0 && (
                  <div className="flex flex-col gap-3 border-t border-brand-border pt-6">
                    <span className="text-sm font-bold leading-[1.3] text-black">También te pueden gustar</span>
                    <ul className="grid grid-cols-3 gap-4 sm:max-w-[420px]">
                      {tambien.map((l) => (
                        <li key={l.titulo}>
                          <button
                            type="button"
                            onClick={() => setIndice(ranking.indexOf(l))}
                            className="group flex w-full cursor-pointer flex-col gap-2 text-left"
                            aria-label={`Ver ${l.titulo}, de ${l.autor}`}
                          >
                            <span className="block transition-transform group-hover:-translate-y-1">
                              <Portada libro={l} tamano="mini" />
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
