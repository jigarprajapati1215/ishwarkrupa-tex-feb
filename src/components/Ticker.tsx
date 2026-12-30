import { TICKER_ITEMS } from '../data/catalog';

export function Ticker() {
  const sequence = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="relative overflow-hidden border-b border-[#D4AF37]/35 bg-[#141414] py-3" aria-label="Brand specialties ticker">
      <div className="ticker-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
            {sequence.map((item, index) => (
              <div key={`${copy}-${index}`} className="flex items-center">
                <span className="whitespace-nowrap px-6 text-[10px] font-semibold tracking-[0.3em] text-[#E8CF85] uppercase sm:text-[11px]">
                  {item}
                </span>
                <span className="text-sm text-[#D4AF37]">•</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
