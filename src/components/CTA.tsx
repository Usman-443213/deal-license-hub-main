import { Check, Phone } from "lucide-react";

const checklist = [
  "Background check at an approved GAPS site — we register and coordinate everything",
  "Board of Used Car Dealers license application — fully prepared and submitted",
  "Department of Revenue dealer plates application — handled on your behalf",
  "Wholesale auction access across the USA, Mexico, Canada & Europe",
  "Optional ongoing administrative services to keep your dealership fully compliant",
];

export function CTA() {
  return (
    <section id="cta" className="py-24 px-6 lg:px-10" style={{ background: "var(--navy-mid)" }}>
      <div className="max-w-[1200px] mx-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-12">
        <div>
          <div className="label-eyebrow mb-4">Get Started</div>
          <h2
            className="font-display font-bold text-white"
            style={{ fontSize: "clamp(28px, 4vw, 48px)", lineHeight: 1.12 }}
          >
            Are You Ready to Own Your Dealership?
          </h2>
          <div className="h-[2px] w-11 bg-[var(--gold)] mt-5" />
          <p className="mt-5 text-[16px] leading-[1.78] font-light text-white/65 max-w-[560px]">
            With over 10 years in the auto industry, we've helped clients across the country
            establish fully licensed dealerships. Here's everything included when you work with us:
          </p>

          <div className="mt-8 space-y-3">
            {checklist.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-5 rounded-xl transition-all"
                style={{
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.28)")}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)")}
              >
                <div
                  className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5"
                  style={{ background: "rgba(201,168,76,0.15)" }}
                >
                  <Check size={14} className="text-[var(--gold)]" strokeWidth={3} />
                </div>
                <p className="text-[14px] leading-[1.65] text-white/72 font-light">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:sticky lg:top-28 self-start">
          <div
            className="rounded-3xl p-9 lg:p-11 gold-border relative"
            style={{ background: "linear-gradient(160deg, var(--navy-light), var(--navy-mid))" }}
          >
            <h3
              className="font-display font-bold text-white"
              style={{ fontSize: "clamp(26px, 3vw, 34px)", lineHeight: 1.15 }}
            >
              Let's Get You Licensed.
            </h3>
            <p className="mt-4 text-[14.5px] leading-[1.7] font-light text-white/65">
              Speak directly with our team. No automated lines, no waiting — a specialist will map
              your path on the very first call.
            </p>

            <a
              href="tel:0000000000"
              className="mt-7 flex items-center gap-4 p-5 rounded-xl transition-all group"
              style={{
                background: "rgba(201,168,76,0.08)",
                border: "1px solid rgba(201,168,76,0.25)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(201,168,76,0.14)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(201,168,76,0.08)")}
            >
              <div className="relative">
                <span className="absolute inset-0 rounded-full bg-[var(--gold)]/30 animate-ripple" />
                <div
                  className="relative w-11 h-11 rounded-full flex items-center justify-center"
                  style={{ background: "var(--gold)" }}
                >
                  <Phone size={18} className="text-[var(--navy-deep)]" />
                </div>
              </div>
              <div>
                <div className="label-eyebrow !text-[10px]">Call Us Directly</div>
                <div className="font-display font-bold text-white text-[22px] mt-1">
                  (000) 000-0000
                </div>
              </div>
            </a>

            <a href="#faq" className="btn-ghost mt-4 w-full justify-center">
              Read Our FAQs First
            </a>

            <div className="mt-6 flex items-center justify-center gap-2 flex-wrap">
              {["Secure", "No Obligation", "Licensed Process"].map((b) => (
                <span
                  key={b}
                  className="text-[10.5px] uppercase tracking-[0.13em] text-white/45 px-2.5 py-1 rounded-full"
                  style={{ border: "1px solid rgba(255,255,255,0.08)" }}
                >
                  {b}
                </span>
              ))}
            </div>

            <p className="mt-5 text-center text-[11.5px] text-white/40">
              No obligations. Free consultation. 30 days avg.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
