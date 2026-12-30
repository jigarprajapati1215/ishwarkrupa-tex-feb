import { motion } from 'framer-motion';
import { BRAND } from '../data/catalog';

const PILLARS = [
  {
    word: 'Quality',
    text: 'Every metre is checked for weave integrity, zari lustre and colourfastness before it leaves our unit.',
  },
  {
    word: 'Trust',
    text: 'Transparent sampling, honest pricing and consistent delivery for boutiques and bridal houses.',
  },
  {
    word: 'Together',
    text: 'Long-standing partnerships with weavers, retailers and families who return generation after generation.',
  },
];

export function OurStory() {
  return (
    <section id="our-story" className="relative bg-[#FAF6F0] py-20 sm:py-28">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Visual composition */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="relative z-10 overflow-hidden border border-[#D4AF37]/40 shadow-[0_24px_60px_rgba(20,20,20,0.14)]"
            >
              <img
                src="/images/story-loom.jpg"
                alt="Artisan weaving gold zari into maroon silk on a traditional handloom"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative z-20 -mt-14 ml-auto w-[58%] border-4 border-[#FAF6F0] shadow-[0_18px_45px_rgba(20,20,20,0.16)] sm:-mt-20"
            >
              <img
                src="/images/story-fabric.jpg"
                alt="Stacks of vibrant Indian silk saree fabric with zari borders"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </motion.div>
            <div className="pointer-events-none absolute -left-4 top-8 hidden h-48 w-48 border border-[#D4AF37]/45 sm:block" />
          </div>

          {/* Narrative */}
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-9 bg-[#D4AF37]" />
              <span className="eyebrow text-[#6A0D1B]">Our Heritage · Sachin, Surat</span>
            </div>
            <h2 className="font-serif-lux text-4xl font-medium leading-[1.08] text-[#141414] sm:text-5xl lg:text-6xl">
              From Surat, with devotion to <em className="italic text-[#6A0D1B]">every thread.</em>
            </h2>
            <p className="mt-6 text-[15px] leading-relaxed text-[#141414]/70">
              <strong className="font-semibold text-[#6A0D1B]">{BRAND.name}</strong> is a trusted manufacturer of fancy fabric in Sachin, Surat — the textile capital of India. From pure zari and bridal silks to festive drapes and contemporary fancy fabrics, we create textiles that carry the warmth of tradition and the assurance of modern craftsmanship.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#141414]/70">
              Our work begins with carefully chosen yarn and ends only after each fold, border and pallu passes the eye of our seasoned team. Retailers, boutiques and bridal ateliers across India rely on us for consistent quality and an unwavering word.
            </p>

            <div className="my-8 gold-rule" />

            <div className="grid gap-6 sm:grid-cols-3">
              {PILLARS.map((pillar) => (
                <div key={pillar.word}>
                  <h3 className="font-serif-lux text-2xl font-semibold text-[#6A0D1B]">{pillar.word}</h3>
                  <div className="my-2 h-px w-8 bg-[#D4AF37]" />
                  <p className="text-xs leading-relaxed text-[#141414]/60">{pillar.text}</p>
                </div>
              ))}
            </div>

            {/* Authentic brand identity card from the user's reference */}
            <div className="mt-10 flex flex-col items-start gap-5 border border-[#D4AF37]/45 bg-white p-4 shadow-[0_10px_30px_rgba(106,13,27,0.07)] sm:flex-row sm:items-center">
              <img
                src={BRAND.card}
                alt="Ishwarkrupa Tex Feb official brand card with logo, address and GST"
                loading="lazy"
                className="w-full border border-[#141414]/10 sm:w-[240px]"
              />
              <div>
                <p className="eyebrow text-[#6A0D1B]">The House Mark</p>
                <p className="mt-2 font-serif-lux text-xl italic text-[#141414]">
                  “{BRAND.tagline}”
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#141414]/60">
                  {BRAND.specialty} — made in Sachin, Surat, and shared with the world.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
