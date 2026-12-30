import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, MessageCircle, Sparkles } from 'lucide-react';
import { LOOKS, whatsappUrl, type Look } from '../data/catalog';

interface TryTheLookProps {
  activeLook: number;
  setActiveLook: (index: number) => void;
  detailMode: boolean;
  setDetailMode: (open: boolean) => void;
}

export function TryTheLook({ activeLook, setActiveLook, detailMode, setDetailMode }: TryTheLookProps) {
  const look = LOOKS[activeLook];

  const step = (delta: number) => {
    setActiveLook((activeLook + delta + LOOKS.length) % LOOKS.length);
  };

  useEffect(() => {
    if (!detailMode) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'Escape') setDetailMode(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const inquiryLink = whatsappUrl(
    `Namaste Ishwarkrupa Tex Feb, I would like to inquire about Look ${look.code} — ${look.name} (${look.fabric}). Please share wholesale details and availability.`
  );

  return (
    <section id="try-the-look" className="relative overflow-hidden bg-white py-20 sm:py-28">
      {/* Subtle studio architectural lines */}
      <div className="pointer-events-none absolute inset-0 opacity-40" style={{ backgroundImage: 'linear-gradient(to right, rgba(106,13,27,0.045) 1px, transparent 1px)', backgroundSize: '16.666% 100%' }} />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#141414]/10 pb-8 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-9 bg-[#D4AF37]" />
              <span className="eyebrow text-[#6A0D1B]">The Studio Fitting</span>
            </div>
            <h2 className="font-serif-lux text-4xl font-medium leading-tight text-[#141414] sm:text-5xl lg:text-6xl">
              Try the <em className="italic text-[#6A0D1B]">Look</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#141414]/60">
            Step into our white studio. Select a drape to examine its weave, border and pallu — then inquire directly with our atelier.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!detailMode ? (
            <motion.div
              key="gallery"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.4 }}
            >
              <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 lg:gap-8">
                {LOOKS.map((item, index) => (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveLook(index);
                      setDetailMode(true);
                    }}
                    whileHover={{ y: -8 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                    className="group relative flex flex-col items-center border border-[#141414]/8 bg-gradient-to-b from-[#FAF6F0] to-white px-3 pt-6 pb-5 text-center transition-shadow duration-300 hover:border-[#D4AF37]/60 hover:shadow-[0_20px_50px_rgba(106,13,27,0.1)]"
                  >
                    <span className="absolute left-4 top-4 font-serif-lux text-xs italic text-[#6A0D1B]/60">
                      {item.code}
                    </span>
                    <span className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF37]/50 text-[#6A0D1B] opacity-0 transition-all duration-300 group-hover:opacity-100">
                      <ArrowRight size={14} />
                    </span>
                    <div className="relative flex h-[300px] w-full items-end justify-center sm:h-[380px] lg:h-[430px]">
                      <div className="studio-shadow absolute bottom-4 h-6 w-3/5 rounded-full" />
                      <img
                        src={item.image}
                        alt={`${item.name} in ${item.fabric}`}
                        loading="lazy"
                        className="relative h-full w-auto object-contain object-bottom transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="mt-4 w-full border-t border-[#141414]/10 pt-4">
                      <h3 className="font-serif-lux text-xl font-semibold text-[#141414] sm:text-2xl">{item.name}</h3>
                      <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#6A0D1B]/70 uppercase">{item.fabric}</p>
                    </div>
                  </motion.button>
                ))}
              </div>
              <p className="mt-8 text-center text-[10px] font-semibold tracking-[0.28em] text-[#141414]/45 uppercase">
                Select a silhouette to view fabric details
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="detail"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45 }}
              className="grid items-stretch gap-8 lg:grid-cols-[88px_minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-10"
            >
              {/* Vertical thumbnails */}
              <div className="order-2 flex gap-3 overflow-x-auto pb-2 lg:order-1 lg:flex-col lg:overflow-visible lg:pb-0">
                {LOOKS.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveLook(index)}
                    aria-label={`View ${item.name}`}
                    className={`relative h-20 w-16 shrink-0 border bg-[#FAF6F0] p-1 transition-all duration-300 lg:h-[84px] lg:w-[68px] ${activeLook === index
                      ? 'border-[#6A0D1B] shadow-[0_6px_18px_rgba(106,13,27,0.18)]'
                      : 'border-[#141414]/10 opacity-60 hover:opacity-100 hover:border-[#D4AF37]'}`}
                  >
                    <img src={item.image} alt="" className="h-full w-full object-contain object-bottom" />
                    {activeLook === index && <span className="absolute inset-y-0 left-0 w-[3px] bg-[#D4AF37]" />}
                  </button>
                ))}
              </div>

              {/* Main model stage */}
              <div className="order-1 relative flex min-h-[480px] items-end justify-center overflow-hidden border border-[#141414]/10 bg-gradient-to-b from-[#FAF6F0] via-white to-[#F3ECE2] sm:min-h-[620px]">
                <div className="pointer-events-none absolute inset-4 border border-[#D4AF37]/30" />
                <div className="pointer-events-none absolute left-1/2 top-10 h-[72%] w-[78%] -translate-x-1/2 rounded-t-full border border-[#D4AF37]/20" />
                <div className="studio-shadow absolute bottom-10 h-9 w-2/3 rounded-full" />

                <AnimatePresence mode="wait">
                  <motion.img
                    key={look.id}
                    src={look.image}
                    alt={`${look.name} full-length look`}
                    initial={{ opacity: 0, x: 30, scale: 0.97 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -30, scale: 0.97 }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                    className="relative z-10 h-[92%] w-auto object-contain object-bottom drop-shadow-[0_18px_28px_rgba(20,20,20,0.12)]"
                  />
                </AnimatePresence>

                <div className="absolute bottom-5 left-5 z-20 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#6A0D1B]/30 bg-white/90 text-[#6A0D1B] transition-all hover:scale-105 hover:bg-[#6A0D1B] hover:text-white"
                    aria-label="Previous look"
                  >
                    <ChevronLeft size={17} />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#6A0D1B]/30 bg-white/90 text-[#6A0D1B] transition-all hover:scale-105 hover:bg-[#6A0D1B] hover:text-white"
                    aria-label="Next look"
                  >
                    <ChevronRight size={17} />
                  </button>
                </div>
                <span className="absolute bottom-7 right-6 z-20 font-serif-lux text-sm italic text-[#6A0D1B]/70">
                  {String(activeLook + 1).padStart(2, '0')} / {String(LOOKS.length).padStart(2, '0')}
                </span>
              </div>

              {/* Details panel */}
              <div className="order-3 flex flex-col justify-center py-2 lg:pl-4">
                <button
                  type="button"
                  onClick={() => setDetailMode(false)}
                  className="mb-7 inline-flex w-fit items-center gap-2 text-[10px] font-bold tracking-[0.24em] text-[#6A0D1B] uppercase transition-colors hover:text-[#D4AF37]"
                >
                  <ArrowLeft size={14} /> Back to Gallery
                </button>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={look.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="mb-3 flex items-center gap-2 text-[#6A0D1B]">
                      <Sparkles size={13} className="text-[#D4AF37]" />
                      <span className="eyebrow">{look.code}</span>
                    </div>
                    <h3 className="font-serif-lux text-4xl font-medium text-[#141414] sm:text-5xl">{look.name}</h3>
                    <p className="mt-2 font-condensed text-lg tracking-[0.1em] text-[#6A0D1B] uppercase">{look.fabric}</p>
                    <p className="mt-5 max-w-md font-serif-lux text-lg italic text-[#141414]/70">“{look.note}”</p>

                    <dl className="mt-7 divide-y divide-[#141414]/10 border-y border-[#141414]/10 text-sm">
                      {[
                        ['Colour', look.colour],
                        ['Weave', look.weave],
                        ['Border', look.border],
                        ['Pallu', look.pallu],
                        ['Drape', look.drape],
                      ].map(([label, value]) => (
                        <div key={label} className="grid grid-cols-[90px_1fr] gap-4 py-3">
                          <dt className="text-[10px] font-bold tracking-[0.2em] text-[#6A0D1B] uppercase">{label}</dt>
                          <dd className="text-[13px] leading-relaxed text-[#141414]/75">{value}</dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <a
                        href={inquiryLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2.5 bg-[#6A0D1B] px-6 py-4 text-[11px] font-bold tracking-[0.2em] text-[#FAF6F0] uppercase transition-all duration-300 hover:scale-105 hover:bg-[#4A0812]"
                      >
                        <MessageCircle size={15} /> Inquire on WhatsApp
                      </a>
                      <span className="text-[10px] font-semibold tracking-[0.18em] text-[#141414]/50 uppercase">{look.price}</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
