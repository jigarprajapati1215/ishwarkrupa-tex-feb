import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, MessageCircle, Quote } from 'lucide-react';
import { RACK_SAREES, whatsappUrl, type RackSaree } from '../data/catalog';

interface SilkRackProps {
  onInquire: (saree: RackSaree) => void;
}

export function SilkRack({ onInquire }: SilkRackProps) {
  const [active, setActive] = useState(0);
  const [spacing, setSpacing] = useState(215);
  const [itemWidth, setItemWidth] = useState(235);
  const touchStart = useRef<number | null>(null);
  const hoverTimer = useRef<number | null>(null);

  const clearHoverTimer = () => {
    if (hoverTimer.current !== null) {
      window.clearTimeout(hoverTimer.current);
      hoverTimer.current = null;
    }
  };

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w < 640) {
        setSpacing(132);
        setItemWidth(150);
      } else if (w < 1024) {
        setSpacing(175);
        setItemWidth(195);
      } else {
        setSpacing(225);
        setItemWidth(245);
      }
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const step = (delta: number) => {
    clearHoverTimer();
    setActive((prev) => (prev + delta + RACK_SAREES.length) % RACK_SAREES.length);
  };
  const current = RACK_SAREES[active];

  const inquiryLink = whatsappUrl(
    `Namaste Ishwarkrupa Tex Feb, I would like a quote for ${current.name} (${current.fabric}). Please share wholesale pricing and availability.`
  );

  return (
    <section id="the-rack" className="relative overflow-hidden bg-[#FAF6F0] py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-white/70 to-transparent" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14">
        <div className="mb-6 flex flex-col justify-between gap-6 border-b border-[#6A0D1B]/15 pb-8 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-9 bg-[#D4AF37]" />
              <span className="eyebrow text-[#6A0D1B]">The Atelier Rail</span>
            </div>
            <h2 className="font-serif-lux text-4xl font-medium leading-tight text-[#141414] sm:text-5xl lg:text-6xl">
              Every silk, <em className="italic text-[#6A0D1B]">on the rail.</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#141414]/60">
            Hover, tap or use the arrows to bring a drape into focus. The rest of the rail softly falls away.
          </p>
        </div>

        {/* Rack stage */}
        <div
          className="relative h-[430px] select-none overflow-hidden sm:h-[520px] lg:h-[570px]"
          onTouchStart={(e) => { touchStart.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touchStart.current === null) return;
            const delta = e.changedTouches[0].clientX - touchStart.current;
            if (Math.abs(delta) > 45) step(delta < 0 ? 1 : -1);
            touchStart.current = null;
          }}
        >
          {/* Wooden rail & brass brackets */}
          <div className="absolute inset-x-0 top-9 z-0 flex items-center">
            <div className="h-3 w-full bg-gradient-to-b from-[#5A3A24] via-[#3B2416] to-[#24140C] shadow-[0_8px_18px_rgba(20,20,20,0.25)]" />
          </div>
          <div className="absolute left-2 top-6 z-0 h-10 w-3 rounded-sm bg-gradient-to-r from-[#A8833B] via-[#E6C87A] to-[#8A6420] sm:left-8" />
          <div className="absolute right-2 top-6 z-0 h-10 w-3 rounded-sm bg-gradient-to-r from-[#A8833B] via-[#E6C87A] to-[#8A6420] sm:right-8" />
          <div className="pointer-events-none absolute inset-x-0 top-12 h-24 bg-gradient-to-b from-[#141414]/[0.04] to-transparent" />

          {/* Hanging sarees positioned around the active centre */}
          {RACK_SAREES.map((saree, index) => {
            let offset = index - active;
            if (offset > RACK_SAREES.length / 2) offset -= RACK_SAREES.length;
            if (offset < -RACK_SAREES.length / 2) offset += RACK_SAREES.length;
            const distance = Math.abs(offset);
            const visible = distance <= 3;
            const isActive = offset === 0;

            return (
              <motion.button
                key={saree.id}
                type="button"
                onClick={() => {
                  clearHoverTimer();
                  setActive(index);
                }}
                onMouseEnter={() => {
                  clearHoverTimer();
                  hoverTimer.current = window.setTimeout(() => setActive(index), 180);
                }}
                onMouseLeave={clearHoverTimer}
                aria-label={`Focus ${saree.name}`}
                className="absolute left-1/2 top-12 origin-top cursor-pointer"
                style={{ zIndex: 20 - distance }}
                animate={{
                  x: `calc(-50% + ${offset * spacing}px)`,
                  scale: isActive ? 1.04 : distance === 1 ? 0.86 : 0.74,
                  opacity: visible ? (isActive ? 1 : distance === 1 ? 0.72 : 0.38) : 0,
                  filter: isActive ? 'blur(0px)' : distance === 1 ? 'blur(2.5px)' : 'blur(5px)',
                }}
                transition={{ type: 'spring', stiffness: 210, damping: 26 }}
              >
                <div style={{ width: itemWidth }} className="relative">
                  {/* Tiny brass hook over the rail */}
                  <div className="absolute -top-5 left-1/2 h-5 w-4 -translate-x-1/2 rounded-t-full border-2 border-[#B8913A] border-b-0" />
                  <img
                    src={saree.image}
                    alt={`${saree.name} hanging on the rack`}
                    loading="lazy"
                    draggable={false}
                    style={{
                      maskImage: 'radial-gradient(ellipse 66% 82% at 50% 46%, #000 62%, transparent 100%)',
                      WebkitMaskImage: 'radial-gradient(ellipse 66% 82% at 50% 46%, #000 62%, transparent 100%)',
                    }}
                    className="h-[330px] w-full object-contain object-top drop-shadow-[0_14px_18px_rgba(20,20,20,0.16)] sm:h-[420px] lg:h-[465px]"
                  />
                </div>
              </motion.button>
            );
          })}

          {/* Arrows */}
          <button
            type="button"
            onClick={() => step(-1)}
            className="absolute bottom-6 left-0 z-30 flex h-12 w-12 items-center justify-center rounded-full border border-[#6A0D1B]/30 bg-[#FAF6F0]/90 text-[#6A0D1B] shadow-md transition-all hover:scale-105 hover:bg-[#6A0D1B] hover:text-[#FAF6F0] sm:left-4"
            aria-label="Previous saree on rack"
          >
            <ArrowLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            className="absolute bottom-6 right-0 z-30 flex h-12 w-12 items-center justify-center rounded-full border border-[#6A0D1B]/30 bg-[#FAF6F0]/90 text-[#6A0D1B] shadow-md transition-all hover:scale-105 hover:bg-[#6A0D1B] hover:text-[#FAF6F0] sm:right-4"
            aria-label="Next saree on rack"
          >
            <ArrowRight size={18} />
          </button>
        </div>

        {/* Focused saree details */}
        <div className="mt-4 flex flex-col items-center border-t border-[#6A0D1B]/15 pt-8 text-center">
          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-8 bg-[#D4AF37]" />
            <span className="eyebrow text-[#6A0D1B]">{current.fabric}</span>
            <span className="h-px w-8 bg-[#D4AF37]" />
          </div>
          <h3 className="font-serif-lux text-3xl font-medium text-[#141414] sm:text-5xl">{current.name}</h3>
          <p className="mt-2 max-w-md font-serif-lux text-base italic text-[#141414]/65">{current.note}</p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onInquire(current)}
              className="inline-flex items-center gap-2.5 bg-[#6A0D1B] px-7 py-4 text-[11px] font-bold tracking-[0.2em] text-[#FAF6F0] uppercase transition-all duration-300 hover:scale-105 hover:bg-[#4A0812]"
            >
              <Quote size={14} className="text-[#E8CF85]" /> Get a Quote
            </button>
            <a
              href={inquiryLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 border border-[#6A0D1B] px-7 py-4 text-[11px] font-bold tracking-[0.2em] text-[#6A0D1B] uppercase transition-all duration-300 hover:scale-105 hover:bg-[#6A0D1B] hover:text-[#FAF6F0]"
            >
              <MessageCircle size={15} /> WhatsApp
            </a>
          </div>

          <div className="mt-7 flex items-center gap-2">
            {RACK_SAREES.map((saree, index) => (
              <button
                key={saree.id}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`View ${saree.name}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${active === index ? 'w-8 bg-[#6A0D1B]' : 'w-2 bg-[#6A0D1B]/25 hover:bg-[#D4AF37]'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
