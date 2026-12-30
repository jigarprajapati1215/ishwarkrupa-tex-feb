import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Plus } from 'lucide-react';
import { SILK_POSTERS, type SilkPoster } from '../data/catalog';

interface PickASilkProps {
  onPreview: (poster: SilkPoster) => void;
}

export function PickASilk({ onPreview }: PickASilkProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0 });

  const updateProgress = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  };

  const scrollByCard = (direction: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * Math.min(360, el.clientWidth * 0.85), behavior: 'smooth' });
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const el = trackRef.current;
    if (!el) return;
    dragState.current = { active: true, startX: e.clientX, scrollLeft: el.scrollLeft };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active || !trackRef.current) return;
    trackRef.current.scrollLeft = dragState.current.scrollLeft - (e.clientX - dragState.current.startX);
  };
  const onPointerUp = () => {
    dragState.current.active = false;
  };

  return (
    <section id="pick-a-silk" className="relative overflow-hidden bg-[#141414] py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(#D4AF37 0.7px, transparent 0.7px)', backgroundSize: '22px 22px' }} />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14">
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#D4AF37]/25 pb-8 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-9 bg-[#D4AF37]" />
              <span className="eyebrow text-[#E8CF85]">The Silk Posters</span>
            </div>
            <h2 className="font-serif-lux text-4xl font-medium leading-tight text-[#FAF6F0] sm:text-5xl lg:text-6xl">
              Pick a <em className="italic text-[#E8CF85]">Silk</em>
            </h2>
          </div>
          <div className="flex items-end gap-6">
            <p className="hidden max-w-xs text-sm leading-relaxed text-[#FAF6F0]/55 sm:block">
              Eight signature weaves, each with its own colour story. Swipe the rail and tap + for a closer look.
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/50 text-[#E8CF85] transition-all hover:scale-105 hover:bg-[#D4AF37] hover:text-[#141414]"
                aria-label="Scroll silks left"
              >
                <ArrowLeft size={17} />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/50 text-[#E8CF85] transition-all hover:scale-105 hover:bg-[#D4AF37] hover:text-[#141414]"
                aria-label="Scroll silks right"
              >
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={updateProgress}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
          className="no-scrollbar -mx-5 flex cursor-grab snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 active:cursor-grabbing sm:-mx-8 sm:gap-6 sm:px-8 lg:-mx-14 lg:gap-7 lg:px-14"
        >
          {SILK_POSTERS.map((poster, index) => (
            <motion.article
              key={poster.id}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              className="poster-grain relative flex h-[500px] w-[270px] shrink-0 snap-start flex-col justify-between overflow-hidden p-5 shadow-[0_18px_45px_rgba(0,0,0,0.4)] sm:h-[540px] sm:w-[320px] sm:p-6"
              style={{ background: poster.bg }}
            >
              {/* Decorative poster frame */}
              <div className="pointer-events-none absolute inset-3 border" style={{ borderColor: `${poster.accent}55` }} />
              <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full border" style={{ borderColor: `${poster.accent}30` }} />
              <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full border" style={{ borderColor: `${poster.accent}25` }} />

              {/* Top label */}
              <div className="relative z-10 flex items-start justify-between gap-2">
                <span
                  className="border px-2.5 py-1 text-[9px] font-bold tracking-[0.2em] uppercase"
                  style={{ borderColor: `${poster.accent}90`, color: poster.accent }}
                >
                  {poster.label}
                </span>
                <span className="font-serif-lux text-sm italic" style={{ color: poster.accent }}>
                  0{index + 1}
                </span>
              </div>

              {/* Bold condensed title */}
              <div className="relative z-20 mt-7">
                <h3
                  className="font-condensed text-[2.6rem] leading-[0.92] font-bold tracking-[0.02em] uppercase sm:text-[3.15rem]"
                  style={{ color: poster.ink, textShadow: '0 4px 20px rgba(0,0,0,0.25)' }}
                >
                  {poster.title.split(' ').map((word, i) => (
                    <span key={i} className="block">{word}</span>
                  ))}
                </h3>
                <p className="mt-2 text-[10px] font-semibold tracking-[0.22em] uppercase" style={{ color: poster.accent }}>
                  {poster.subtitle}
                </p>
              </div>

              {/* Model cutout */}
              <div className="pointer-events-none absolute bottom-0 right-[-10px] z-10 h-[62%] w-[78%]">
                <img
                  src={poster.cutout}
                  alt={`${poster.title} silk saree`}
                  loading="lazy"
                  draggable={false}
                  className="h-full w-full object-contain object-bottom drop-shadow-[0_14px_22px_rgba(0,0,0,0.35)]"
                />
              </div>

              {/* Bottom bar */}
              <div className="relative z-30 mt-auto flex items-end justify-between gap-2 pt-3">
                <div>
                  <p className="text-[9px] font-semibold tracking-[0.2em] uppercase" style={{ color: `${poster.ink}bb` }}>
                    {poster.price}
                  </p>
                  <p className="mt-0.5 font-serif-lux text-xs italic" style={{ color: poster.accent }}>
                    {poster.fabric}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onPreview(poster)}
                  aria-label={`Preview ${poster.title}`}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-all duration-300 hover:scale-110 hover:rotate-90"
                  style={{ borderColor: poster.accent, backgroundColor: `${poster.accent}22`, color: poster.accent }}
                >
                  <Plus size={20} />
                </button>
              </div>
            </motion.article>
          ))}
          <div className="w-2 shrink-0 sm:w-6" aria-hidden="true" />
        </div>

        {/* Progress rail */}
        <div className="mt-6 flex items-center gap-4">
          <span className="eyebrow text-[#E8CF85]/70">Drag to browse</span>
          <div className="relative h-px flex-1 bg-[#D4AF37]/25">
            <div
              className="absolute top-0 h-[2px] bg-[#D4AF37] transition-all duration-150"
              style={{ width: `${Math.max(12, (1 / SILK_POSTERS.length) * 100)}%`, left: `${progress * (100 - (1 / SILK_POSTERS.length) * 100)}%` }}
            />
          </div>
          <span className="font-condensed text-xs tracking-[0.2em] text-[#E8CF85]">08 SILKS</span>
        </div>
      </div>
    </section>
  );
}
