import { SectionHeader } from "./SectionHeader";
import { Star } from "lucide-react";

const items = [
  {
    quote: "I had no idea how complicated getting a dealer license could be — until they made it simple. Everything was handled for me. Licensed and buying from auction within the month.",
    name: "J. Williams",
    business: "Williams Auto Group, LLC",
  },
  {
    quote: "From our first call to holding my dealer plates, I never felt lost. They walked me through every step and I didn't have to chase down a single document on my own.",
    name: "M. Carter",
    business: "Carter Motor Sales, Corp",
  },
  {
    quote: "Getting licensed opened up auction access I didn't know existed. The ROI paid for itself on the very first vehicle I purchased.",
    name: "R. Thompson",
    business: "Thompson Premier Autos, LLC",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 px-6 lg:px-10" style={{ background: "var(--navy-mid)" }}>
      <div className="max-w-[1200px] mx-auto">
        <SectionHeader eyebrow="Client Stories" title="Real People. Real Dealerships." />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
          {items.map((t, i) => (
            <div key={i} className="glass-card p-8 relative overflow-hidden">
              <div
                className="absolute -top-6 -left-2 font-display font-black text-[8rem] leading-none pointer-events-none"
                style={{ color: "rgba(201,168,76,0.07)" }}
              >
                "
              </div>
              <div className="flex gap-1 mb-5 relative">
                {[0, 1, 2, 3, 4].map((s) => (
                  <Star key={s} size={14} className="text-[var(--gold)]" fill="currentColor" />
                ))}
              </div>
              <p className="text-[14px] leading-[1.78] italic font-light text-white/70 relative">
                {t.quote}
              </p>
              <div className="mt-6 pt-5 border-t border-white/5 flex items-center gap-3 relative">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-[13px]"
                  style={{ background: "rgba(201,168,76,0.14)", color: "var(--gold)" }}
                >
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <div className="text-[13px] font-semibold text-white">{t.name}</div>
                  <div className="text-[11.5px] text-white/55">{t.business}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
