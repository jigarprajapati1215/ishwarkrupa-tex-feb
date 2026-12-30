import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BRAND } from '../data/catalog';

interface CurtainIntroProps {
  onComplete: () => void;
}

export function CurtainIntro({ onComplete }: CurtainIntroProps) {
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => setOpening(true), 2600);
    return () => {
      document.body.style.overflow = previous;
      window.clearTimeout(timer);
    };
  }, []);

  const curtainEase = [0.76, 0, 0.24, 1] as const;

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden bg-[#2A040A]" aria-label="Opening curtain">
      {/* Left embroidered silk half */}
      <motion.div
        className="curtain-panel curtain-left absolute inset-y-0 left-0 w-1/2 shadow-[18px_0_60px_rgba(0,0,0,0.65)]"
        initial={{ x: '0%' }}
        animate={{ x: opening ? '-102%' : '0%' }}
        transition={{ duration: 1.55, ease: curtainEase }}
        onAnimationComplete={() => {
          if (opening) onComplete();
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-black/45" />
        <div className="absolute inset-y-0 right-0 w-[3px] bg-gradient-to-b from-[#8A6420] via-[#F0D585] to-[#8A6420]" />
      </motion.div>

      {/* Right embroidered silk half */}
      <motion.div
        className="curtain-panel curtain-right absolute inset-y-0 right-0 w-1/2 shadow-[-18px_0_60px_rgba(0,0,0,0.65)]"
        initial={{ x: '0%' }}
        animate={{ x: opening ? '102%' : '0%' }}
        transition={{ duration: 1.55, ease: curtainEase }}
      >
        <div className="absolute inset-0 bg-gradient-to-l from-black/25 via-transparent to-black/45" />
        <div className="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-[#8A6420] via-[#F0D585] to-[#8A6420]" />
      </motion.div>

      {/* Golden brand medallion */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={opening ? { opacity: 0, scale: 1.08, transition: { duration: 0.55 } } : { opacity: 1, scale: 1, transition: { duration: 0.9, ease: 'easeOut' } }}
      >
        <div className="relative mb-7">
          <div className="absolute -inset-5 rounded-full border border-[#D4AF37]/40" />
          <div className="absolute -inset-9 rounded-full border border-[#D4AF37]/15" />
          <div className="absolute -inset-3 rounded-full bg-[#D4AF37]/20 blur-2xl" />
          <motion.img
            src={BRAND.badge}
            alt="Ishwarkrupa Tex Feb monogram"
            className="relative h-32 w-32 rounded-full shadow-[0_0_45px_rgba(212,175,55,0.35)] sm:h-40 sm:w-40"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        <p className="eyebrow mb-3 text-[#E8CF85]">SURAT · TEXTILE HERITAGE</p>
        <h1 className="font-serif-lux text-4xl font-semibold tracking-wide text-[#FAF6F0] sm:text-6xl">
          {BRAND.name}
        </h1>
        <div className="my-5 flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-[#D4AF37]/70" />
          <span className="text-[#D4AF37]">✦</span>
          <span className="h-px w-12 bg-[#D4AF37]/70" />
        </div>
        <p className="font-serif-lux text-lg tracking-[0.22em] text-[#E8CF85] sm:text-xl">
          {BRAND.tagline}
        </p>
        <p className="eyebrow mt-4 text-[#FAF6F0]/70">{BRAND.specialty}</p>

        <button
          type="button"
          onClick={() => setOpening(true)}
          className="group mt-10 inline-flex items-center gap-3 border border-[#D4AF37]/70 bg-[#6A0D1B]/70 px-7 py-3.5 text-xs font-semibold tracking-[0.28em] text-[#FAF6F0] uppercase backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-[#D4AF37] hover:text-[#141414]"
        >
          Enter the Atelier
          <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
        </button>
        <p className="mt-5 text-[10px] tracking-[0.3em] text-[#E8CF85]/60 uppercase">
          The curtains part automatically
        </p>
      </motion.div>
    </div>
  );
}
