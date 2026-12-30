import { useState, type FormEvent } from 'react';
import { MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { BRAND, SILK_POSTERS, whatsappUrl } from '../data/catalog';

interface ContactProps {
  onNavigate: (id: string) => void;
}

export function Contact({ onNavigate }: ContactProps) {
  const [name, setName] = useState('');
  const [interest, setInterest] = useState(SILK_POSTERS[0].title);
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = [
      'Namaste Ishwarkrupa Tex Feb,',
      `My name is ${name.trim() || 'a valued customer'}.`,
      `I am interested in: ${interest}.`,
      message.trim() ? `Message: ${message.trim()}` : 'Please share wholesale pricing, samples and availability.',
    ].join('\n');
    window.open(whatsappUrl(text), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-[#6A0D1B] py-20 text-[#FAF6F0] sm:py-28">
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]" style={{ backgroundImage: 'radial-gradient(#E8CF85 0.8px, transparent 0.8px)', backgroundSize: '26px 26px' }} />
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-[#D4AF37]/20" />
      <div className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full border border-[#D4AF37]/15" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14">
        <div className="mb-12 border-b border-[#D4AF37]/30 pb-8">
          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-9 bg-[#D4AF37]" />
            <span className="eyebrow text-[#E8CF85]">Begin a Conversation</span>
          </div>
          <h2 className="font-serif-lux text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl">
            Let us weave something <em className="italic text-[#E8CF85]">together.</em>
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Direct contact details */}
          <div>
            <p className="max-w-md text-sm leading-relaxed text-[#FAF6F0]/75">
              Whether you are sourcing bridal silks for a boutique or selecting a single heirloom drape, our atelier in Sachin is ready to assist with samples, custom weaves and wholesale inquiries.
            </p>

            <div className="mt-9 space-y-6">
              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/50 text-[#E8CF85]">
                  <MapPin size={17} />
                </span>
                <div>
                  <p className="eyebrow text-[#E8CF85]">Visit the Atelier</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#FAF6F0]/85">{BRAND.address}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/50 text-[#E8CF85]">
                  <Phone size={17} />
                </span>
                <div>
                  <p className="eyebrow text-[#E8CF85]">Call / WhatsApp</p>
                  <div className="mt-1.5 flex flex-col gap-1">
                    {BRAND.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/\s/g, '')}`}
                        className="w-fit font-serif-lux text-xl tracking-wide text-[#FAF6F0] transition-colors hover:text-[#E8CF85]"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/50 text-[#E8CF85]">
                  <MessageCircle size={17} />
                </span>
                <div>
                  <p className="eyebrow text-[#E8CF85]">WhatsApp Business</p>
                  <a
                    href={whatsappUrl('Namaste Ishwarkrupa Tex Feb, I would like to inquire about your fancy fabric and silk saree collection.')}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1.5 inline-flex items-center gap-2 border-b border-[#D4AF37]/60 pb-0.5 text-sm font-semibold text-[#FAF6F0] transition-colors hover:text-[#E8CF85]"
                  >
                    Send a direct inquiry <Send size={13} />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-9 inline-flex items-center gap-3 border border-[#D4AF37]/50 bg-[#4A0812]/60 px-4 py-2.5">
              <span className="text-[10px] font-bold tracking-[0.22em] text-[#E8CF85] uppercase">GST</span>
              <span className="h-4 w-px bg-[#D4AF37]/40" />
              <span className="font-mono text-sm tracking-wider text-[#FAF6F0]">{BRAND.gst}</span>
            </div>
          </div>

          {/* WhatsApp inquiry composer */}
          <form
            onSubmit={handleSubmit}
            className="border border-[#D4AF37]/35 bg-[#FAF6F0] p-6 text-[#141414] shadow-[0_20px_50px_rgba(0,0,0,0.2)] sm:p-9"
          >
            <div className="mb-6 flex items-center justify-between border-b border-[#141414]/10 pb-4">
              <div>
                <p className="eyebrow text-[#6A0D1B]">Quick Inquiry</p>
                <h3 className="mt-1 font-serif-lux text-2xl font-medium">Compose a WhatsApp note</h3>
              </div>
              <img src={BRAND.badge} alt="" className="h-11 w-11 rounded-full" />
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-[10px] font-bold tracking-[0.2em] text-[#6A0D1B] uppercase">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name or boutique"
                  className="w-full border border-[#141414]/15 bg-white px-4 py-3 text-sm text-[#141414] placeholder:text-[#141414]/35 focus:border-[#6A0D1B]"
                />
              </div>
              <div>
                <label htmlFor="contact-interest" className="mb-1.5 block text-[10px] font-bold tracking-[0.2em] text-[#6A0D1B] uppercase">
                  Fabric of Interest
                </label>
                <select
                  id="contact-interest"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="w-full border border-[#141414]/15 bg-white px-4 py-3 text-sm text-[#141414] focus:border-[#6A0D1B]"
                >
                  {SILK_POSTERS.map((poster) => (
                    <option key={poster.id} value={poster.title}>{poster.title}</option>
                  ))}
                  <option value="Custom / Bulk Fancy Fabric">Custom / Bulk Fancy Fabric</option>
                </select>
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-[10px] font-bold tracking-[0.2em] text-[#6A0D1B] uppercase">
                  Your Message
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share quantity, sample request or delivery city..."
                  className="w-full resize-none border border-[#141414]/15 bg-white px-4 py-3 text-sm text-[#141414] placeholder:text-[#141414]/35 focus:border-[#6A0D1B]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2.5 bg-[#6A0D1B] px-6 py-4 text-[11px] font-bold tracking-[0.22em] text-[#FAF6F0] uppercase transition-all duration-300 hover:scale-[1.02] hover:bg-[#4A0812]"
            >
              <MessageCircle size={16} /> Open in WhatsApp
            </button>
            <p className="mt-3 text-center text-[11px] text-[#141414]/50">
              Opens WhatsApp with your message ready to send · No account needed on this site
            </p>
          </form>
        </div>

        <div className="mt-14 flex justify-center">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="eyebrow text-[#E8CF85]/80 transition-colors hover:text-[#FAF6F0]"
          >
            ↑ Return to the beginning
          </button>
        </div>
      </div>
    </section>
  );
}
