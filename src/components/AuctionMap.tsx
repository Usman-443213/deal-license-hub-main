import { SectionHeader } from "./SectionHeader";
import { Counter } from "./Counter";

const cities = [
  { name: "Los Angeles", x: 12, y: 60 },
  { name: "Phoenix", x: 22, y: 65 },
  { name: "Dallas", x: 42, y: 70 },
  { name: "Chicago", x: 55, y: 38 },
  { name: "Miami", x: 75, y: 82 },
  { name: "New York", x: 82, y: 35 },
  { name: "Seattle", x: 12, y: 18 },
  { name: "Denver", x: 32, y: 48 },
  { name: "Atlanta", x: 65, y: 65 },
  { name: "Houston", x: 47, y: 80 },
];

const markets = [
  { flag: "🇺🇸", country: "United States", desc: "The largest dealer-only auction network in the country.", tag: "Primary Market" },
  { flag: "🇨🇦", country: "Canada", desc: "Access Canadian wholesale auctions for additional inventory diversity.", tag: "North American Network" },
  { flag: "🇲🇽", country: "Mexico", desc: "Source quality inventory from one of the hemisphere's most active markets.", tag: "Cross-Border Access" },
  { flag: "🇪🇺", country: "Europe", desc: "Import premium and luxury vehicles from European wholesale auctions.", tag: "International Access" },
];

export function AuctionMap() {
  return (
    <section id="auctions" className="py-24 px-6 lg:px-10" style={{ background: "var(--navy-mid)" }}>
      <div className="max-w-[1200px] mx-auto">
        <SectionHeader
          eyebrow="Nationwide Access"
          title={<>Beyond Borders. Your License Works Everywhere.</>}
          description="Retail or wholesale to any buyer in the United States. Export globally. One license, four continents of opportunity."
        />

        {/* Map panel */}
        <div
          className="mt-14 rounded-3xl p-8 lg:p-14 gold-border relative overflow-hidden"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(201,168,76,0.08), transparent 70%), var(--navy-deep)",
          }}
        >
          <div className="relative aspect-[16/9] max-w-[820px] mx-auto">
            {/* Simplified USA SVG */}
            <svg viewBox="0 0 100 60" className="w-full h-full">
              <path
                d="M5,20 L10,12 L18,10 L25,8 L35,6 L45,5 L55,4 L65,5 L75,7 L85,10 L92,15 L95,22 L94,30 L92,38 L88,44 L82,49 L75,53 L68,55 L60,55 L52,54 L45,54 L38,55 L30,55 L22,53 L15,50 L9,45 L5,38 L4,30 L4,25 Z"
                fill="rgba(201,168,76,0.12)"
                stroke="rgba(201,168,76,0.55)"
                strokeWidth="0.4"
              />
              {/* Internal state lines */}
              <g stroke="rgba(201,168,76,0.25)" strokeWidth="0.2" fill="none">
                <line x1="25" y1="8" x2="22" y2="53" />
                <line x1="45" y1="5" x2="45" y2="54" />
                <line x1="65" y1="5" x2="68" y2="55" />
                <line x1="5" y1="30" x2="95" y2="30" />
              </g>
            </svg>

            {/* City pulses */}
            {cities.map((c, i) => (
              <div
                key={i}
                className="absolute"
                style={{ left: `${c.x}%`, top: `${c.y}%`, transform: "translate(-50%,-50%)" }}
              >
                <span className="absolute inset-0 rounded-full bg-[var(--gold)]/40 animate-ripple"
                  style={{ animationDelay: `${i * 0.2}s` }} />
                <span className="block w-2 h-2 rounded-full bg-[var(--gold)] relative" />
              </div>
            ))}

            {/* Center overlay text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <div className="font-display font-black text-[var(--gold)] text-2xl md:text-4xl tracking-wide drop-shadow-[0_0_20px_rgba(10,22,40,0.9)]">
                NATIONWIDE ACCESS
              </div>
              <div className="label-eyebrow mt-2 !text-white/70 drop-shadow-[0_0_10px_rgba(10,22,40,0.9)]">
                Retail · Wholesale · Export
              </div>
            </div>
          </div>

          {/* Counter */}
          <div className="text-center mt-10 pt-8 border-t border-white/5">
            <div className="font-display font-black text-[var(--gold)] text-[34px]">
              <Counter end={10000} />+
            </div>
            <div className="label-eyebrow mt-2 !text-white/55">Vehicles Available This Week</div>
          </div>
        </div>

        {/* Market cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {markets.map((m, i) => (
            <div key={i} className="glass-card p-7 flex flex-col">
              <div className="text-[42px] mb-3">{m.flag}</div>
              <h3 className="font-display font-bold text-[19px] text-white mb-2">{m.country}</h3>
              <p className="text-[13.5px] text-white/60 font-light leading-relaxed flex-1">{m.desc}</p>
              <div
                className="mt-5 inline-flex self-start px-3 py-1.5 rounded-full text-[10.5px] uppercase tracking-[0.14em] font-medium"
                style={{
                  background: "rgba(201,168,76,0.10)",
                  color: "var(--gold)",
                  border: "1px solid rgba(201,168,76,0.25)",
                }}
              >
                {m.tag}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
