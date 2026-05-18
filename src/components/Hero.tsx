import { ArrowRight, Play } from "lucide-react";
import { Counter } from "./Counter";

export function Hero() {
  // floating particles
  const particles = Array.from({ length: 18 });
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-24">
      {/* Layer 1: background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1800&q=80)`,
          backgroundAttachment: "fixed",
        }}
      />
      {/* Layer 2 */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(120deg, rgba(10,22,40,0.97) 0%, rgba(17,32,56,0.90) 55%, rgba(10,22,40,0.95) 100%)",
        }}
      />
      {/* Layer 3 */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 60% at 72% 50%, rgba(201,168,76,0.10), transparent 70%)",
        }}
      />
      {/* Layer 4: grid */}
      <div className="absolute inset-0 grid-pattern opacity-60" />

      {/* Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map((_, i) => (
          <span
            key={i}
            className="absolute w-1 h-1 rounded-full bg-[var(--gold)] animate-drift"
            style={{
              left: `${(i * 53) % 100}%`,
              bottom: `-10px`,
              animationDuration: `${12 + (i % 7) * 2}s`,
              animationDelay: `${(i % 6) * 1.5}s`,
              opacity: 0.5,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-10 w-full py-20">
        <div className="max-w-[720px]">
          {/* Pill */}
          <div
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-8 animate-fade-up"
            style={{
              background: "rgba(201,168,76,0.08)",
              border: "1px solid rgba(201,168,76,0.3)",
            }}
          >
            <span className="relative flex w-2 h-2">
              <span className="absolute inset-0 rounded-full bg-[var(--gold)] animate-ping opacity-75" />
              <span className="relative rounded-full w-2 h-2 bg-[var(--gold)]" />
            </span>
            <span className="label-eyebrow !text-[10.5px] !tracking-[0.16em]">
              10+ Years in the Auto Industry
            </span>
          </div>

          <h1
            className="font-display font-black leading-[1.05] text-white animate-fade-up"
            style={{ fontSize: "clamp(42px, 7vw, 82px)", animationDelay: "0.1s" }}
          >
            <span className="block">Your Turnkey</span>
            <span className="block italic" style={{ color: "var(--gold)" }}>Dealership</span>
            <span className="block">Starts Here.</span>
          </h1>

          <p
            className="mt-7 text-[17px] leading-[1.78] font-light text-white/70 max-w-[560px] animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            No matter where you are, we make it possible to launch a fully licensed, independent
            auto dealership under your own name — without the red tape, the guesswork, or the
            runaround. We handle everything.
          </p>

          <div
            className="mt-10 flex flex-wrap gap-4 animate-fade-up"
            style={{ animationDelay: "0.3s" }}
          >
            <a href="#cta" className="btn-gold">
              Inquire Now <ArrowRight size={18} />
            </a>
            <a href="#video" className="btn-ghost">
              <Play size={16} /> Watch Overview
            </a>
          </div>
        </div>

        {/* Stats */}
        <div
          className="mt-20 lg:absolute lg:bottom-14 lg:right-10 flex gap-8 lg:gap-10 items-center animate-fade-up"
          style={{ animationDelay: "0.4s" }}
        >
          {[
            { n: 30, label: "Days to License" },
            { n: 10, suffix: "+", label: "Years Experience" },
            { n: 4, label: "Markets Unlocked" },
          ].map((s, i) => (
            <div key={i} className="flex items-center gap-8">
              {i > 0 && <div className="w-px h-12 bg-white/10 hidden sm:block" />}
              <div>
                <div className="font-display font-black text-[44px] text-[var(--gold)] leading-none">
                  <Counter end={s.n} suffix={s.suffix || ""} />
                </div>
                <div className="label-eyebrow !text-white/50 !text-[10px] mt-2">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-6 lg:left-10 flex items-center gap-3 text-white/40 text-[11px] tracking-[0.18em] uppercase">
        <span>Scroll to explore</span>
        <div className="w-12 h-px bg-white/20 overflow-hidden relative">
          <span
            className="absolute inset-y-0 w-1/2 bg-[var(--gold)]"
            style={{ animation: "shimmer-line 1.6s ease-in-out infinite" }}
          />
        </div>
      </div>
    </section>
  );
}
