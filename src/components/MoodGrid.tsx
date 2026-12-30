import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { MOODS } from '../data/catalog';

interface MoodGridProps {
  onSelectMood: (lookIndex: number) => void;
}

export function MoodGrid({ onSelectMood }: MoodGridProps) {
  return (
    <section id="moods" className="relative bg-[#FAF6F0] py-20 sm:py-28">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#6A0D1B]/15 pb-8 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-9 bg-[#D4AF37]" />
              <span className="eyebrow text-[#6A0D1B]">The Editorial Edit</span>
            </div>
            <h2 className="font-serif-lux text-4xl font-medium leading-tight text-[#141414] sm:text-5xl lg:text-6xl">
              Six Moods. <em className="italic text-[#6A0D1B]">Timeless</em> Drapes.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#141414]/60">
            From temple rituals to candlelit receptions — six expressions of silk, each woven to hold a moment.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-7">
          {MOODS.map((mood, index) => (
            <motion.button
              key={mood.id}
              type="button"
              onClick={() => onSelectMood(mood.lookIndex)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: index * 0.06 }}
              className="group relative aspect-[3/4] overflow-hidden bg-[#141414] text-left shadow-[0_12px_40px_rgba(20,20,20,0.08)]"
            >
              <img
                src={mood.image}
                alt={`${mood.title} — ${mood.subtitle}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/90 via-[#141414]/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
              <div className="pointer-events-none absolute inset-3 border border-[#FAF6F0]/20 transition-colors duration-500 group-hover:border-[#D4AF37]/70" />

              <div className="absolute left-5 top-5 font-serif-lux text-sm italic text-[#E8CF85]/90">
                0{index + 1}
              </div>
              <div className="absolute right-5 top-5 flex h-9 w-9 translate-y-1 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#6A0D1B]/60 text-[#E8CF85] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <ArrowUpRight size={15} />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                <p className="mb-1 text-[9px] font-semibold tracking-[0.26em] text-[#E8CF85] uppercase sm:text-[10px]">
                  {mood.subtitle}
                </p>
                <h3 className="font-condensed text-2xl font-semibold tracking-[0.04em] text-[#FAF6F0] uppercase sm:text-3xl lg:text-[2rem]">
                  {mood.title}
                </h3>
                <p className="mt-1 hidden font-serif-lux text-sm italic text-[#FAF6F0]/70 transition-opacity duration-300 group-hover:opacity-100 sm:block">
                  {mood.note}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
