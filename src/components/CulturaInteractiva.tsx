import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Music,
  Film,
  BookOpen,
  Check,
  Vote,
  Heart,
  Plus,
  X,
  Feather,
  Newspaper,
} from 'lucide-react';

type ChallengeId = 'microcuento' | 'playlist' | 'hallazgo';

interface ChallengeEntry {
  id: string;
  challengeId: ChallengeId;
  text: string;
  author: string;
  baseLikes: number;
}

interface ChallengeConfig {
  id: ChallengeId;
  label: string;
  prompt: string;
  placeholder: string;
  place: string;
  barClass: string;
  chipClass: string;
  icon: React.ReactNode;
}

const CHALLENGES: ChallengeConfig[] = [
  {
    id: 'microcuento',
    label: 'Microcuento',
    prompt: 'En máximo 2 líneas: ¿qué historia esconde un libro subrayado del Piso 2?',
    placeholder: 'Ej. Abrí un manual de economía de 1998 y alguien había dejado un mapa dibujado a lápiz en la página 42…',
    place: 'Piso 2 · Colección de libros',
    barClass: 'bg-tierra',
    chipClass: 'bg-tierra/15 text-tierra-ink',
    icon: <Feather className="w-3.5 h-3.5" />,
  },
  {
    id: 'playlist',
    label: '3 canciones',
    prompt: 'Arma un trío de canciones para una tarde de vinilos o lectura sin afán.',
    placeholder: 'Ej. 1) Cali Pachanguero · 2) Yo vengo a ofrecer mi corazón · 3) So What (Miles Davis)',
    place: 'Piso 3 · Sala de música',
    barClass: 'bg-[#E4EB60]',
    chipClass: 'bg-[#E4EB60] text-aire-deep',
    icon: <Music className="w-3.5 h-3.5" />,
  },
  {
    id: 'hallazgo',
    label: 'Hallazgo en papel',
    prompt: 'Comparte una frase, dato o titular curioso que encontraste esta semana en la biblioteca.',
    placeholder: 'Ej. En Diarios de Occidente encontré una crónica de 1971 sobre los Juegos Panamericanos en Cali.',
    place: 'Piso 1 · Sala Patrimonial',
    barClass: 'bg-agua',
    chipClass: 'bg-agua/15 text-agua',
    icon: <Newspaper className="w-3.5 h-3.5" />,
  },
];

const INITIAL_ENTRIES: ChallengeEntry[] = [
  {
    id: 'mc-1',
    challengeId: 'microcuento',
    text: 'Al margen de una novela de Cortázar decía: "Si llegaste hasta aquí antes del parcial, respira hondo: todo va a salir bien".',
    author: 'Valentina · Diseño',
    baseLikes: 19,
  },
  {
    id: 'mc-2',
    challengeId: 'microcuento',
    text: 'Dos estudiantes discutían en voz baja sobre física cuántica en la Sala Oasis; terminaron intercambiando recomendaciones de poesía.',
    author: 'Santiago · Ing. de Sistemas',
    baseLikes: 14,
  },
  {
    id: 'pl-1',
    challengeId: 'playlist',
    text: '1) La Rebelión – Joe Arroyo · 2) Cantares – Joan Manuel Serrat · 3) Blue in Green – Miles Davis.',
    author: 'Laura · Música y Medios',
    baseLikes: 22,
  },
  {
    id: 'pl-2',
    challengeId: 'playlist',
    text: '1) La candela viva – Totó la Momposina · 2) Chan Chan – Buena Vista Social Club · 3) Nubes – Caifanes.',
    author: 'Andrés · Comunicación',
    baseLikes: 16,
  },
  {
    id: 'ha-1',
    challengeId: 'hallazgo',
    text: 'En un ejemplar de Diarios de Occidente en la Sala Patrimonial vi el anuncio original de la inauguración del campus en Pance.',
    author: 'Profe Camilo · Humanidades',
    baseLikes: 24,
  },
  {
    id: 'ha-2',
    challengeId: 'hallazgo',
    text: 'Descubrí que en el Piso 3 hay partituras impresas de bambucos y pasillos vallecaucanos listas para leer en mesa.',
    author: 'Mariana · Antropología',
    baseLikes: 13,
  },
];

type PollId = 'cine' | 'musica' | 'lectura';

interface PollOption {
  id: string;
  title: string;
  meta: string;
  note: string;
  baseVotes: number;
}

interface PollConfig {
  id: PollId;
  label: string;
  question: string;
  place: string;
  icon: React.ReactNode;
  barClass: string;
  options: PollOption[];
}

const POLLS: PollConfig[] = [
  {
    id: 'cine',
    label: 'Cineforo',
    question: '¿Qué proyección quieres ver el próximo viernes?',
    place: 'Piso 3 · Salas de video',
    icon: <Film className="w-4 h-4" />,
    barClass: 'bg-agua',
    options: [
      {
        id: 'abrazo',
        title: 'El abrazo de la serpiente',
        meta: 'Ciro Guerra · 2015 · 125 min',
        note: 'Viaje por la Amazonía colombiana nominado al Óscar.',
        baseVotes: 42,
      },
      {
        id: 'pajaros',
        title: 'Pájaros de verano',
        meta: 'Cristina Gallego y Ciro Guerra · 2018',
        note: 'Cinco capítulos sobre tradición, familia y transformación en La Guajira.',
        baseVotes: 35,
      },
      {
        id: 'reyes',
        title: 'Los reyes del mundo',
        meta: 'Laura Mora · 2022 · 103 min',
        note: 'Concha de Oro en San Sebastián sobre amistad y territorio.',
        baseVotes: 29,
      },
    ],
  },
  {
    id: 'musica',
    label: 'Sala de música',
    question: '¿Qué álbum ponemos en audición comentada?',
    place: 'Piso 3 · Sala de música',
    icon: <Music className="w-4 h-4" />,
    barClass: 'bg-[#E4EB60]',
    options: [
      {
        id: 'niche',
        title: 'Cielo de tambores',
        meta: 'Grupo Niche · 1990 · Salsa caleña',
        note: 'Clásico grabado en Cali con arreglos de vientos inolvidables.',
        baseVotes: 51,
      },
      {
        id: 'toto',
        title: 'La candela viva',
        meta: 'Totó la Momposina · 1993 · Folclor',
        note: 'Tambores, gaitas y cantos del Caribe colombiano en alta fidelidad.',
        baseVotes: 38,
      },
      {
        id: 'pink',
        title: 'The Dark Side of the Moon',
        meta: 'Pink Floyd · 1973 · Rock progresivo',
        note: 'Referente histórico de mezcla analógica para escuchar sin interrupciones.',
        baseVotes: 44,
      },
    ],
  },
  {
    id: 'lectura',
    label: 'Club de lectura',
    question: '¿Qué libro leemos en el próximo ciclo?',
    place: 'Piso 1 · Hall de biblioteca',
    icon: <BookOpen className="w-4 h-4" />,
    barClass: 'bg-tierra',
    options: [
      {
        id: 'cadaver',
        title: 'Cadáver exquisito',
        meta: 'Agustina Bazterrica · Novela corta',
        note: 'Distopía breve y provocadora que dispara debates intensos.',
        baseVotes: 31,
      },
      {
        id: 'delirio',
        title: 'Delirio',
        meta: 'Laura Restrepo · Narrativa colombiana',
        note: 'Cuatro voces para reconstruir un misterio en la Bogotá de los 80.',
        baseVotes: 46,
      },
      {
        id: 'junco',
        title: 'El infinito en un junco (capítulos)',
        meta: 'Irene Vallejo · Ensayo narrativo',
        note: 'Historia viva de los libros, las librerías y quienes leen.',
        baseVotes: 27,
      },
    ],
  },
];

const STORAGE_KEY = 'bib_icesi_cultura_votes_v1';
const WALL_ENTRIES_KEY = 'bib_icesi_cultura_wall_entries_v1';
const WALL_LIKES_KEY = 'bib_icesi_cultura_wall_likes_v1';

export default function CulturaInteractiva() {
  const [activeChallenge, setActiveChallenge] = useState<ChallengeId>('microcuento');
  // En móvil se ve un bloque a la vez (antes, los dos apilados sumaban ~1.700 px)
  const [vistaMovil, setVistaMovil] = useState<'reto' | 'votar'>('reto');
  const [customEntries, setCustomEntries] = useState<ChallengeEntry[]>(() => {
    try {
      const saved = localStorage.getItem(WALL_ENTRIES_KEY);
      return saved ? (JSON.parse(saved) as ChallengeEntry[]) : [];
    } catch {
      return [];
    }
  });
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(WALL_LIKES_KEY);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });
  const [isComposing, setIsComposing] = useState(false);
  const [draftText, setDraftText] = useState('');
  const [draftAuthor, setDraftAuthor] = useState('');

  const [activePoll, setActivePoll] = useState<PollId>('cine');
  const [votes, setVotes] = useState<Partial<Record<PollId, string>>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Partial<Record<PollId, string>>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(votes));
    } catch {
      // Ignore storage quota errors
    }
  }, [votes]);

  useEffect(() => {
    try {
      localStorage.setItem(WALL_ENTRIES_KEY, JSON.stringify(customEntries));
    } catch {
      // Ignore storage quota errors
    }
  }, [customEntries]);

  useEffect(() => {
    try {
      localStorage.setItem(WALL_LIKES_KEY, JSON.stringify(likedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [likedIds]);

  const challenge = CHALLENGES.find((c) => c.id === activeChallenge)!;
  const visibleEntries = [...customEntries, ...INITIAL_ENTRIES].filter(
    (entry) => entry.challengeId === activeChallenge
  );

  const toggleLike = (entryId: string) => {
    setLikedIds((prev) => ({
      ...prev,
      [entryId]: !prev[entryId],
    }));
  };

  const handlePublishEntry = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draftText.trim();
    if (!text) return;
    const newEntry: ChallengeEntry = {
      id: `user-${Date.now()}`,
      challengeId: activeChallenge,
      text,
      author: draftAuthor.trim() || 'Comunidad Icesi',
      baseLikes: 1,
    };
    setCustomEntries((prev) => [newEntry, ...prev]);
    setDraftText('');
    setDraftAuthor('');
    setIsComposing(false);
  };

  const poll = POLLS.find((p) => p.id === activePoll)!;
  const userChoice = votes[poll.id];
  const totalVotes = poll.options.reduce(
    (sum, opt) => sum + opt.baseVotes + (userChoice === opt.id ? 1 : 0),
    0
  );

  const castVote = (optionId: string) => {
    setVotes((prev) => ({
      ...prev,
      [poll.id]: prev[poll.id] === optionId ? undefined : optionId,
    }));
  };

  return (
    <div className="mb-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-tierra-ink mb-1">
            Participa ahora
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-brand-gray">
            Crea con la comunidad y decide la programación
          </h2>
        </div>
        <p className="text-sm text-gray-600 max-w-md">
          Súmate al reto creativo de la semana, apoya las ideas del campus y vota por la próxima sesión.
        </p>
      </div>

      <div className="lg:hidden grid grid-cols-2 border border-black mb-4" role="tablist" aria-label="Participa">
        {([['reto', 'Reto creativo'], ['votar', 'Tú decides']] as const).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={vistaMovil === id}
            onClick={() => setVistaMovil(id)}
            className={`h-11 text-sm font-bold transition-colors cursor-pointer ${vistaMovil === id ? 'bg-black text-white' : 'bg-white text-brand-gray'}`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Bloque 1: Reto creativo de la semana + Muro de aportes */}
        <div className={`${vistaMovil === 'reto' ? 'flex' : 'hidden'} lg:flex lg:col-span-7 bg-brand-light border border-brand-border p-6 md:p-8 flex-col justify-between`}>
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-gray">
                <Sparkles className="w-4 h-4 text-brand-blue" aria-hidden="true" />
                Reto creativo de la semana
              </span>
              <button
                type="button"
                onClick={() => setIsComposing((v) => !v)}
                className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 border transition-colors cursor-pointer ${
                  isComposing
                    ? 'bg-white text-brand-gray border-black'
                    : 'bg-black text-white border-black hover:bg-tierra-ink hover:border-tierra-ink'
                }`}
              >
                {isComposing ? (
                  <>
                    <X className="w-3.5 h-3.5" /> Cancelar
                  </>
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5" /> Participar
                  </>
                )}
              </button>
            </div>

            {/* Selector de reto */}
            <div className="flex gap-2 mb-5 flex-wrap sm:flex-nowrap" role="tablist" aria-label="Retos creativos">
              {CHALLENGES.map((c) => {
                const on = c.id === activeChallenge;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => {
                      setActiveChallenge(c.id);
                      setIsComposing(false);
                    }}
                    className={`flex-1 h-9 px-3 text-xs sm:text-sm font-bold border inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                      on
                        ? 'bg-black text-white border-black'
                        : 'bg-white text-brand-gray border-brand-border hover:border-black'
                    }`}
                  >
                    {c.icon}
                    <span>{c.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Consigna activa */}
            <div className="relative bg-white border border-brand-border p-5 mb-5">
              <span className={`absolute top-0 inset-x-0 h-1 ${challenge.barClass}`} aria-hidden="true" />
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className={`px-2 py-0.5 text-xs font-bold uppercase tracking-wider ${challenge.chipClass}`}>
                  {challenge.label}
                </span>
                <span className="text-xs text-brand-muted">{challenge.place}</span>
              </div>
              <p className="text-base md:text-lg font-bold text-brand-gray leading-snug">
                {challenge.prompt}
              </p>
            </div>

            {/* Formulario inline para dejar aporte */}
            <AnimatePresence initial={false}>
              {isComposing && (
                <motion.form
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  onSubmit={handlePublishEntry}
                  className="overflow-hidden mb-5"
                >
                  <div className="bg-white border border-black p-4 space-y-3">
                    <textarea
                      required
                      maxLength={200}
                      rows={2}
                      value={draftText}
                      onChange={(e) => setDraftText(e.target.value)}
                      placeholder={challenge.placeholder}
                      className="w-full text-sm p-2.5 border border-brand-border focus:border-black focus:outline-none resize-none"
                    />
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        maxLength={40}
                        value={draftAuthor}
                        onChange={(e) => setDraftAuthor(e.target.value)}
                        placeholder="Tu nombre o carrera (opcional)"
                        className="flex-1 text-xs p-2.5 border border-brand-border focus:border-black focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="h-9 px-5 bg-black text-white text-xs font-bold hover:bg-tierra-ink transition-colors cursor-pointer shrink-0"
                      >
                        Publicar en el muro
                      </button>
                    </div>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            {/* Aportes de la comunidad */}
            <div className="space-y-3">
              <AnimatePresence mode="popLayout" initial={false}>
                {visibleEntries.slice(0, 3).map((entry) => {
                  const liked = Boolean(likedIds[entry.id]);
                  const count = entry.baseLikes + (liked ? 1 : 0);
                  return (
                    <motion.article
                      key={entry.id}
                      layout
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="bg-white border border-brand-border p-4 flex items-start justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <p className="text-sm text-brand-gray leading-relaxed">
                          “{entry.text}”
                        </p>
                        <p className="text-xs font-bold text-brand-muted mt-1.5">
                          — {entry.author}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleLike(entry.id)}
                        aria-pressed={liked}
                        aria-label={`Me gusta (${count})`}
                        className={`shrink-0 h-8 px-2.5 border inline-flex items-center gap-1.5 text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                          liked
                            ? 'bg-black text-white border-black'
                            : 'bg-brand-light text-brand-gray border-brand-border hover:border-black'
                        }`}
                      >
                        <Heart className={`w-3.5 h-3.5 ${liked ? 'fill-current' : ''}`} />
                        {count}
                      </button>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>

          <p className="mt-5 pt-4 border-t border-brand-border text-xs text-brand-muted leading-relaxed">
            Los aportes más votados se exhiben cada viernes en el tablero del Hall del Piso 1.
          </p>
        </div>

        {/* Bloque 2: Votación abierta de la semana */}
        <div className={`${vistaMovil === 'votar' ? 'flex' : 'hidden'} lg:flex lg:col-span-5 bg-white border border-brand-border p-6 md:p-8 flex-col justify-between`}>
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-gray">
                <Vote className="w-4 h-4 text-tierra-ink" aria-hidden="true" />
                Tú decides la próxima sesión
              </span>
              <span className="font-mono text-xs text-brand-muted tabular-nums">
                {totalVotes} votos
              </span>
            </div>

            {/* Pestañas de votación */}
            <div className="flex flex-wrap gap-1.5 mb-5" role="tablist" aria-label="Categorías de votación">
              {POLLS.map((p) => {
                const on = p.id === activePoll;
                return (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setActivePoll(p.id)}
                    className={`flex-auto min-w-0 h-9 px-2.5 text-xs font-bold border inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                      on
                        ? 'bg-black text-white border-black'
                        : 'bg-brand-light text-brand-gray border-brand-border hover:border-black'
                    }`}
                  >
                    {p.icon}
                    <span className="truncate">{p.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mb-4">
              <h3 className="text-lg font-bold text-brand-gray leading-snug">
                {poll.question}
              </h3>
              <p className="text-xs text-brand-muted mt-1">{poll.place}</p>
            </div>

            {/* Opciones votables */}
            <div className="space-y-3">
              {poll.options.map((opt) => {
                const isSelected = userChoice === opt.id;
                const count = opt.baseVotes + (isSelected ? 1 : 0);
                const pct = Math.round((count / totalVotes) * 100);

                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => castVote(opt.id)}
                    aria-pressed={isSelected}
                    className={`w-full text-left border p-3.5 transition-colors cursor-pointer relative overflow-hidden ${
                      isSelected
                        ? 'border-black bg-brand-light/70'
                        : 'border-brand-border bg-white hover:border-black'
                    }`}
                  >
                    <div className="relative z-10 flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-brand-gray leading-snug">
                            {opt.title}
                          </span>
                          {isSelected && (
                            <span className="inline-flex items-center gap-1 bg-black text-white px-1.5 py-0.5 text-xs font-bold uppercase tracking-wider shrink-0">
                              <Check className="w-3 h-3" /> Tu voto
                            </span>
                          )}
                        </div>
                        <span className="block text-xs text-brand-muted mt-0.5">{opt.meta}</span>
                        <span className="block text-xs text-gray-600 mt-1 leading-relaxed">{opt.note}</span>
                      </div>
                      <span className="font-mono text-sm font-bold text-brand-gray tabular-nums shrink-0">
                        {pct}%
                      </span>
                    </div>

                    <div className="mt-2.5 h-1.5 bg-brand-light border border-brand-border/50 overflow-hidden">
                      <motion.div
                        className={`h-full ${poll.barClass}`}
                        initial={false}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mt-5 pt-4 border-t border-brand-border text-xs text-brand-muted leading-relaxed">
            {userChoice
              ? 'Tu voto quedó guardado. Publicamos la programación ganadora cada lunes en el Hall del Piso 1 y en la Agenda.'
              : 'Haz clic en tu opción favorita para votar al instante. Puedes cambiar tu elección en cualquier momento.'}
          </p>
        </div>
      </div>
    </div>
  );
}
