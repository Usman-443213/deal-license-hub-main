import { Phone, Briefcase, ShieldCheck, FileText, CheckCircle2, TrendingUp } from "lucide-react";

const steps = [
  { icon: Phone, title: "Reach Out to Us", desc: "Contact us directly — we map out your path to licensure based on your state and goals." },
  { icon: Briefcase, title: "We Set Up Your Business", desc: "Corp or LLC formation, FEIN, state tax IDs — all handled and filed for you." },
  { icon: ShieldCheck, title: "We Handle All Requirements", desc: "Background check, pre-license seminar, surety bond, insurance — every box checked." },
  { icon: FileText, title: "License Application Filed", desc: "We prepare and submit your complete dealer license application on your behalf." },
  { icon: CheckCircle2, title: "Your License Is Approved", desc: "License active and dealer plates in hand in 21–30 days on average." },
  { icon: TrendingUp, title: "Access Auctions & Start Selling", desc: "Tap dealer-only auctions across USA, Canada, Mexico, and Europe." },
];

export function Process() {
  return (
    <section id="process" className="py-24 px-6 lg:px-10" style={{ background: "var(--navy-mid)" }}>
      <div className="max-w-[1200px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 mb-14 items-end">
          <div>
            <div className="label-eyebrow mb-4">The Process</div>
            <h2
              className="font-display font-bold text-white"
              style={{ fontSize: "clamp(28px, 4vw, 48px)", lineHeight: 1.12 }}
            >
              Simple Steps. We Do the Heavy Lifting.
            </h2>
          </div>
          <p className="text-[16px] leading-[1.78] font-light text-white/65">
            Our six-step process is designed to remove friction at every stage. You stay informed,
            we do the work — and your dealership is open for business sooner than you'd expect.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((s, i) => {
            const Icon = s.icon;
            const num = String(i + 1).padStart(2, "0");
            return (
              <div key={i} className="glass-card p-8 relative overflow-hidden group">
                <div
                  className="absolute top-0 left-0 h-[2px] w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                  style={{ background: "linear-gradient(90deg, transparent, var(--gold), transparent)" }}
                />
                <div
                  className="absolute top-4 right-5 font-display font-black text-[3.4rem] leading-none pointer-events-none transition-opacity"
                  style={{ color: "rgba(201,168,76,0.10)" }}
                >
                  {num}
                </div>
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: "rgba(201,168,76,0.12)" }}
                >
                  <Icon size={20} className="text-[var(--gold)]" />
                </div>
                <h3 className="font-display font-bold text-[20px] text-white mb-3">{s.title}</h3>
                <p className="text-[14px] leading-[1.7] text-white/60 font-light">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
