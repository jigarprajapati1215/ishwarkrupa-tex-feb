import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';
import { whatsappUrl } from '../data/catalog';

export interface InquiryItem {
  title: string;
  subtitle: string;
  fabric: string;
  detail: string;
  price: string;
  image: string;
  bg: string;
  accent: string;
  ink: string;
  isCutout: boolean;
}

interface InquiryModalProps {
  item: InquiryItem | null;
  onClose: () => void;
}

export function InquiryModal({ item, onClose }: InquiryModalProps) {
  const [quantity, setQuantity] = useState('6 pcs');

  const message = item
    ? [
        'Namaste Ishwarkrupa Tex Feb,',
        `I would like to inquire about ${item.title} (${item.fabric}).`,
        `Interested quantity: ${quantity}.`,
        item.price ? `Indicative pricing: ${item.price}.` : '',
        'Please share samples, wholesale rates and availability.',
      ].filter(Boolean).join('\n')
    : '';

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#141414]/80 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${item.title} preview`}
        >
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[90vh] w-full max-w-4xl overflow-y-auto bg-[#FAF6F0] shadow-[0_30px_80px_rgba(0,0,0,0.5)] md:grid-cols-[0.85fr_1.15fr]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#141414]/70 text-[#FAF6F0] transition-all hover:scale-105 hover:bg-[#6A0D1B]"
            >
              <X size={17} />
            </button>

            {/* Visual */}
            <div className="poster-grain relative flex min-h-[300px] items-end justify-center overflow-hidden p-6 md:min-h-[520px]" style={{ background: item.bg }}>
              <div className="pointer-events-none absolute inset-3 border" style={{ borderColor: `${item.accent}55` }} />
              <div className="relative z-10 w-full">
                <span className="eyebrow" style={{ color: item.accent }}>The Silk Edit</span>
                <h3 className="font-condensed mt-2 text-4xl leading-[0.95] font-bold uppercase" style={{ color: item.ink }}>
                  {item.title}
                </h3>
              </div>
              <img
                src={item.image}
                alt={item.title}
                className={`pointer-events-none absolute bottom-0 right-0 z-0 ${item.isCutout ? 'h-[80%] w-[88%] object-contain object-bottom' : 'h-full w-full object-cover opacity-45'}`}
              />
            </div>

            {/* Details & inquiry */}
            <div className="flex flex-col justify-center p-6 sm:p-9">
              <p className="eyebrow text-[#6A0D1B]">{item.subtitle}</p>
              <h4 className="mt-2 font-serif-lux text-3xl font-medium text-[#141414] sm:text-4xl">{item.title}</h4>
              <p className="mt-2 font-condensed text-base tracking-[0.1em] text-[#6A0D1B] uppercase">{item.fabric}</p>
              <p className="mt-5 text-sm leading-relaxed text-[#141414]/70">{item.detail}</p>

              <div className="my-6 flex items-center justify-between border-y border-[#141414]/10 py-4">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.2em] text-[#141414]/45 uppercase">Indicative</p>
                  <p className="font-serif-lux text-xl font-semibold text-[#6A0D1B]">{item.price}</p>
                </div>
                <span className="border border-[#D4AF37]/70 px-3 py-1.5 text-[9px] font-bold tracking-[0.2em] text-[#6A0D1B] uppercase">
                  Wholesale & Samples
                </span>
              </div>

              <div>
                <p className="mb-2.5 text-[10px] font-bold tracking-[0.2em] text-[#6A0D1B] uppercase">Interested Quantity</p>
                <div className="flex flex-wrap gap-2">
                  {['Sample', '6 pcs', '12 pcs', '24+ pcs'].map((qty) => (
                    <button
                      key={qty}
                      type="button"
                      onClick={() => setQuantity(qty)}
                      className={`border px-4 py-2 text-[11px] font-semibold tracking-[0.12em] uppercase transition-all ${quantity === qty
                        ? 'border-[#6A0D1B] bg-[#6A0D1B] text-[#FAF6F0]'
                        : 'border-[#141414]/15 bg-white text-[#141414]/70 hover:border-[#D4AF37]'}`}
                    >
                      {qty}
                    </button>
                  ))}
                </div>
              </div>

              <a
                href={whatsappUrl(message)}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center justify-center gap-2.5 bg-[#6A0D1B] px-6 py-4 text-[11px] font-bold tracking-[0.2em] text-[#FAF6F0] uppercase transition-all duration-300 hover:scale-[1.02] hover:bg-[#4A0812]"
              >
                <MessageCircle size={16} /> Inquire on WhatsApp
              </a>
              <p className="mt-3 text-center text-[11px] text-[#141414]/45">Direct to our Sachin, Surat atelier</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
