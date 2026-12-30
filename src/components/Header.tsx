import { useState } from 'react';
import { Menu, X, MessageCircle, Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BRAND, whatsappUrl } from '../data/catalog';

export const NAV_ITEMS = [
  { label: 'Home', id: 'home' },
  { label: 'Try the Look', id: 'try-the-look' },
  { label: 'Pick a Silk', id: 'pick-a-silk' },
  { label: 'The Rack', id: 'the-rack' },
  { label: 'Our Story', id: 'our-story' },
  { label: 'Contact', id: 'contact' },
];

interface HeaderProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (id: string) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#D4AF37]/35 bg-[#6A0D1B]/97 shadow-[0_8px_30px_rgba(20,20,20,0.18)] backdrop-blur-md">
      <div className="mx-auto flex h-[74px] max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        {/* Brand identity */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="group flex shrink-0 items-center gap-3 text-left"
          aria-label="Ishwarkrupa Tex Feb — Home"
        >
          <img
            src={BRAND.badge}
            alt="Ishwarkrupa Tex Feb logo"
            className="h-11 w-11 rounded-full ring-1 ring-[#D4AF37]/70 transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12"
          />
          <div className="leading-tight">
            <div className="font-serif-lux text-lg font-semibold tracking-wide text-[#FAF6F0] sm:text-xl">
              {BRAND.name}
            </div>
            <div className="text-[9px] font-medium tracking-[0.26em] text-[#E8CF85] uppercase">
              Quality · Trust · Together
            </div>
          </div>
        </button>

        {/* Pill navigation */}
        <nav className="hidden items-center rounded-full border border-[#D4AF37]/30 bg-[#4A0812]/60 p-1 xl:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`rounded-full px-4 py-2 text-[11px] font-semibold tracking-[0.13em] uppercase transition-all duration-300 ${active
                  ? 'bg-[#FAF6F0] text-[#6A0D1B] shadow-[0_2px_12px_rgba(0,0,0,0.2)]'
                  : 'text-[#FAF6F0]/85 hover:bg-[#D4AF37]/20 hover:text-[#E8CF85]'}`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2.5">
          <a
            href={whatsappUrl('Namaste Ishwarkrupa Tex Feb, I would like to inquire about your silk saree collection.')}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full border border-[#D4AF37] bg-[#D4AF37] px-4 py-2.5 text-[11px] font-bold tracking-[0.16em] text-[#141414] uppercase transition-all duration-300 hover:scale-105 hover:bg-[#FAF6F0] hover:border-[#FAF6F0] sm:inline-flex"
          >
            <MessageCircle size={14} />
            WhatsApp
          </a>
          <a
            href={`tel:${BRAND.phones[0].replace(/\s/g, '')}`}
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/45 text-[#E8CF85] transition-colors hover:bg-[#D4AF37]/20 lg:inline-flex"
            aria-label="Call Ishwarkrupa Tex Feb"
          >
            <Phone size={15} />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/45 text-[#FAF6F0] transition-colors hover:bg-[#D4AF37]/20 xl:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile / tablet drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-[#D4AF37]/30 bg-[#4A0812] xl:hidden"
          >
            <nav className="mx-auto flex max-w-[1600px] flex-col gap-1 px-5 py-4" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex items-center justify-between rounded-lg px-4 py-3 text-left text-xs font-semibold tracking-[0.2em] uppercase transition-colors ${activeSection === item.id
                    ? 'bg-[#D4AF37]/20 text-[#E8CF85]'
                    : 'text-[#FAF6F0]/85 hover:bg-white/5'}`}
                >
                  {item.label}
                  <span className="text-[#D4AF37]/60">✦</span>
                </button>
              ))}
              <a
                href={whatsappUrl('Namaste Ishwarkrupa Tex Feb, I would like to inquire about your silk saree collection.')}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-5 py-3 text-xs font-bold tracking-[0.18em] text-[#141414] uppercase"
              >
                <MessageCircle size={15} /> WhatsApp Business
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
