import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';

interface HeroProps {
  onExplore: () => void;
  onTryLook: () => void;
}

export function Hero({ onExplore, onTryLook }: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%']);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.62, 0.85]);

  return (
    <section id="home" ref={ref} className="relative flex min-h-[calc(100vh-122px)] items-center overflow-hidden bg-[#141414]">
      <motion.div className="absolute inset-0 scale-110" style={{ y: imageY }}>
        <img
          src="/images/hero-showroom.jpg"
          alt="Luxury Indian saree showroom with stacked silk shelves and women in exquisite sarees"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      <motion.div
        className="absolute inset-0"
        style={{ opacity: overlayOpacity, background: 'linear-gradient(100deg, rgba(20,5,9,0.94) 0%, rgba(74,8,18,0.72) 42%, rgba(20,20,20,0.22) 100%)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/80 via-transparent to-[#141414]/30" />

      {/* Fine gold inset frame */}
      <div className="pointer-events-none absolute inset-4 border border-[#D4AF37]/25 sm:inset-7" />
      <div className="pointer-events-none absolute left-6 top-6 hidden h-8 w-8 border-l border-t border-[#D4AF37]/70 sm:block" />
      <div className="pointer-events-none absolute bottom-6 right-6 hidden h-8 w-8 border-b border-r border-[#D4AF37]/70 sm:block" />

      <motion.div
        style={{ y: contentY }}
        className="relative z-10 mx-auto w-full max-w-[1600px] px-7 py-24 sm:px-12 lg:px-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="max-w-3xl"
        >
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-10 bg-[#D4AF37]" />
            <span className="eyebrow text-[#E8CF85]">Sachin · Surat · Gujarat</span>
            <Sparkles size={13} className="text-[#D4AF37]" />
          </div>

          <h1 className="font-serif-lux text-[2.85rem] leading-[1.02] font-medium text-[#FAF6F0] sm:text-6xl lg:text-[5.4rem]">
            An <em className="font-normal italic text-[#E8CF85]">heirloom</em> from the
            <br className="hidden sm:block" /> first fold.
          </h1>

          <div className="my-7 flex items-center gap-4">
            <span className="h-px w-16 bg-[#D4AF37]/80" />
            <span className="text-[#D4AF37]">✦</span>
          </div>

          <p className="font-serif-lux text-xl italic tracking-wide text-[#FAF6F0]/90 sm:text-2xl">
            Woven with precision, thread by thread.
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#FAF6F0]/65 sm:text-[15px]">
            Pure zari, bridal silks and festive drapes — crafted by a trusted fancy fabric manufacturer in the heart of Surat's textile heritage.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExplore}
              className="group inline-flex items-center gap-3 bg-[#D4AF37] px-7 py-4 text-[11px] font-bold tracking-[0.22em] text-[#141414] uppercase transition-all duration-300 hover:scale-105 hover:bg-[#FAF6F0]"
            >
              Explore the Collections
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <button
              type="button"
              onClick={onTryLook}
              className="inline-flex items-center gap-2 border border-[#E8CF85]/60 px-7 py-4 text-[11px] font-semibold tracking-[0.22em] text-[#FAF6F0] uppercase transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#D4AF37]/15"
            >
              Try the Look
            </button>
          </div>
        </motion.div>

        {/* Bottom editorial strip */}
        <div className="mt-16 flex flex-wrap items-end justify-between gap-6 border-t border-[#D4AF37]/25 pt-5 sm:mt-20">
          <div className="flex items-center gap-3 text-[#E8CF85]">
            <span className="font-condensed text-sm tracking-[0.22em] uppercase">Manufacturing Of Fancy Fabric</span>
          </div>
          <button
            type="button"
            onClick={onExplore}
            className="group flex items-center gap-2 text-[10px] font-semibold tracking-[0.28em] text-[#FAF6F0]/70 uppercase transition-colors hover:text-[#E8CF85]"
          >
            Scroll to discover
            <ArrowDown size={13} className="animate-bounce text-[#D4AF37]" />
          </button>
          <div className="hidden font-serif-lux text-sm italic text-[#FAF6F0]/60 sm:block">
            Quality · Trust · Together
          </div>
        </div>
      </motion.div>
    </section>
  );
}
