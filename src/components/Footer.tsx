import { MessageCircle, Phone, MapPin } from 'lucide-react';
import { BRAND, whatsappUrl } from '../data/catalog';
import { NAV_ITEMS } from './Header';

interface FooterProps {
  onNavigate: (id: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#D4AF37]/35 bg-[#141414] text-[#FAF6F0]">
      <div className="mx-auto max-w-[1600px] px-5 py-14 sm:px-8 lg:px-14">
        <div className="grid gap-10 border-b border-[#D4AF37]/20 pb-12 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <img src={BRAND.badge} alt="Ishwarkrupa Tex Feb emblem" className="h-14 w-14 rounded-full ring-1 ring-[#D4AF37]/60" />
              <div>
                <h3 className="font-serif-lux text-2xl font-semibold text-[#FAF6F0]">{BRAND.name}</h3>
                <p className="text-[10px] font-semibold tracking-[0.24em] text-[#E8CF85] uppercase">{BRAND.tagline}</p>
              </div>
            </div>
            <p className="mt-5 max-w-xs text-xs leading-relaxed text-[#FAF6F0]/55">
              {BRAND.specialty}. Pure zari, bridal silks and festive drapes crafted with precision in Sachin, Surat.
            </p>
            <a
              href={whatsappUrl('Namaste Ishwarkrupa Tex Feb, I would like to inquire about your fancy fabric collection.')}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2.5 border border-[#D4AF37] bg-[#D4AF37] px-5 py-3 text-[10px] font-bold tracking-[0.2em] text-[#141414] uppercase transition-all duration-300 hover:scale-105 hover:bg-[#FAF6F0] hover:border-[#FAF6F0]"
            >
              <MessageCircle size={15} /> WhatsApp Business
            </a>
          </div>

          {/* Navigation */}
          <div>
            <p className="eyebrow mb-5 text-[#E8CF85]">Explore</p>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-sm text-[#FAF6F0]/65 transition-colors hover:text-[#E8CF85]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="eyebrow mb-5 text-[#E8CF85]">Atelier</p>
            <div className="flex gap-2.5 text-xs leading-relaxed text-[#FAF6F0]/65">
              <MapPin size={14} className="mt-0.5 shrink-0 text-[#D4AF37]" />
              <span>{BRAND.address}</span>
            </div>
            <div className="mt-5 space-y-2">
              {BRAND.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-2 text-sm text-[#FAF6F0]/85 transition-colors hover:text-[#E8CF85]"
                >
                  <Phone size={13} className="text-[#D4AF37]" />
                  {phone}
                </a>
              ))}
            </div>
          </div>

          {/* Legal / GST */}
          <div>
            <p className="eyebrow mb-5 text-[#E8CF85]">Business Details</p>
            <div className="inline-flex items-center gap-2 border border-[#D4AF37]/50 px-3 py-2 text-[10px] font-bold tracking-[0.2em] text-[#E8CF85] uppercase">
              GSTIN
            </div>
            <p className="mt-3 font-mono text-sm tracking-wider text-[#FAF6F0]/85">{BRAND.gst}</p>
            <div className="mt-6 gold-rule" />
            <p className="mt-4 font-serif-lux text-lg italic text-[#E8CF85]/85">
              Quality · Trust · Together
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-6 text-[10px] tracking-[0.2em] text-[#FAF6F0]/40 uppercase sm:flex-row">
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <p>Surat Textile Heritage · Manufacturing Of Fancy Fabric</p>
        </div>
      </div>
    </footer>
  );
}
