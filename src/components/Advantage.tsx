import { Briefcase, ShieldCheck, Headphones } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const cards = [
  {
    icon: Briefcase,
    title: "Turnkey Business Formation",
    desc: "We form your Corp or LLC, secure your FEIN and state tax ID, and ensure every document meets licensing requirements.",
  },
  {
    icon: ShieldCheck,
    title: "Full Licensing Managed For You",
    desc: "Background check scheduling, pre-license seminar registration, surety bond, insurance — nothing slips through the cracks.",
  },
  {
    icon: Headphones,
    title: "Ongoing Expert Support",
    desc: "We provide continued guidance, compliance support, and referrals to industry specialists to help you operate and grow long-term.",
  },
];

export function Advantage() {
  return (
    <section id="advantage" className="py-24 px-6 lg:px-10" style={{ background: "var(--navy-mid)" }}>
      <div className="max-w-[1200px] mx-auto">
        <SectionHeader
          eyebrow="Why Choose Us"
          title={<>From Day One, We Handle Every Detail For You.</>}
          description="A decade of experience in dealer licensing, built to take the burden off you and put you in the driver's seat."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
          {cards.map((c, i) => {
            const Icon = c.icon;
            return (
              <div
                key={i}
                className="glass-card p-8 relative group overflow-hidden"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div
                  className="absolute top-0 left-0 h-[2px] w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                  style={{ background: "linear-gradient(90deg, transparent, var(--gold), transparent)" }}
                />
                <div
                  className="absolute -top-4 right-4 font-display font-black text-[7rem] leading-none pointer-events-none"
                  style={{ color: "rgba(201,168,76,0.06)" }}
                >
                  0{i + 1}
                </div>
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                  style={{ background: "rgba(201,168,76,0.12)" }}
                >
                  <Icon size={22} className="text-[var(--gold)]" />
                </div>
                <h3 className="font-display font-bold text-[22px] text-white mb-3">{c.title}</h3>
                <p className="text-[14.5px] leading-[1.7] text-white/60 font-light">{c.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
