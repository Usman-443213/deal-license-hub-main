import { Car, Building2, DollarSign, Tag, Users, ArrowRight } from "lucide-react";

const benefits = [
  { icon: Car, title: "Dealer License Under Your Name", desc: "Corp or LLC registered to you — full ownership, full control." },
  { icon: Building2, title: "Dealer-Only Wholesale Auction Access", desc: "USA, Canada, Mexico, and European auction networks unlocked." },
  { icon: DollarSign, title: "Floorplan Financing Access", desc: "Fund your inventory without tying up personal capital." },
  { icon: Tag, title: "Instant Vehicle Tagging", desc: "Zero per-car fees, ever — tag inventory on the spot." },
  { icon: Users, title: "Customer Auto Loan Arrangements", desc: "Help buyers get financed and close more deals." },
];

export function Benefits() {
  return (
    <section className="py-24 px-6 lg:px-10" style={{ background: "var(--navy-deep)" }}>
      <div className="max-w-[1200px] mx-auto grid lg:grid-cols-2 gap-14 items-start">
        <div>
          <div className="label-eyebrow mb-4">What's Included</div>
          <h2
            className="font-display font-bold text-white"
            style={{ fontSize: "clamp(28px, 4vw, 48px)", lineHeight: 1.12 }}
          >
            Everything You Need. Nothing You Don't.
          </h2>
          <div className="h-[2px] w-11 bg-[var(--gold)] mt-5" />
          <p className="mt-5 text-[16px] leading-[1.78] font-light text-white/65 max-w-[460px]">
            A complete dealership package built for entrepreneurs ready to operate from day one.
            No hidden fees, no missing pieces.
          </p>
          <a href="#cta" className="btn-gold mt-8">
            Check Your Eligibility <ArrowRight size={18} />
          </a>
        </div>

        <div className="relative">
          {/* Floating badge */}
          <div
            className="absolute -top-6 -right-3 z-10 px-5 py-3 rounded-xl text-center animate-float gold-glow"
            style={{ background: "var(--gold)", color: "var(--navy-deep)" }}
          >
            <div className="font-display font-black text-[28px] leading-none">30</div>
            <div className="text-[10px] font-medium uppercase tracking-[0.12em] mt-1">Day Avg.</div>
          </div>

          <div
            className="rounded-3xl p-9 gold-border relative overflow-hidden"
            style={{ background: "var(--navy-light)" }}
          >
            {/* Shine */}
            <div
              className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] pointer-events-none"
              style={{
                background:
                  "linear-gradient(115deg, transparent 40%, rgba(201,168,76,0.06) 50%, transparent 60%)",
              }}
            />
            <div className="relative space-y-3">
              {benefits.map((b, i) => {
                const Icon = b.icon;
                return (
                  <div
                    key={i}
                    className="flex items-start gap-4 p-3 rounded-xl transition-colors hover:bg-[rgba(201,168,76,0.06)]"
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center"
                      style={{ background: "rgba(201,168,76,0.14)" }}
                    >
                      <Icon size={18} className="text-[var(--gold)]" />
                    </div>
                    <div>
                      <h4 className="font-sans font-semibold text-[15px] text-white">{b.title}</h4>
                      <p className="text-[13px] text-white/60 font-light leading-relaxed mt-0.5">
                        {b.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
