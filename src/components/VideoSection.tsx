import { useState } from "react";
import { Play, ArrowRight } from "lucide-react";

export function VideoSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section id="video" className="py-24 px-6 lg:px-10" style={{ background: "var(--navy-deep)" }}>
      <div className="max-w-[1200px] mx-auto grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <div className="label-eyebrow mb-4">See It In Action</div>
          <h2
            className="font-display font-bold text-white"
            style={{ fontSize: "clamp(28px, 4vw, 46px)", lineHeight: 1.15 }}
          >
            Everything You Need to Know — In Under 3 Minutes
          </h2>
          <div className="h-[2px] w-11 bg-[var(--gold)] mt-5" />
          <p className="mt-5 text-[16px] leading-[1.78] font-light text-white/65 max-w-[480px]">
            Watch how we take clients from first inquiry to fully licensed dealership — handling
            every step so you don't have to.
          </p>
          <a href="#cta" className="btn-gold mt-8">
            Start Your Inquiry <ArrowRight size={18} />
          </a>
        </div>

        <div
          className="relative aspect-video rounded-2xl overflow-hidden gold-border"
          style={{ boxShadow: "0 30px 80px -20px rgba(201,168,76,0.18)" }}
        >
          {playing ? (
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
              title="Dealer Licensing Overview"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          ) : (
            <button
              onClick={() => setPlaying(true)}
              className="absolute inset-0 w-full h-full group cursor-pointer"
              style={{
                background:
                  "linear-gradient(135deg, rgba(28,50,96,0.6), rgba(10,22,40,0.85)), url(https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1400&q=80) center/cover",
              }}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="relative">
                  <span className="absolute inset-0 rounded-full bg-[var(--gold)]/40 animate-ripple" />
                  <span
                    className="absolute inset-0 rounded-full bg-[var(--gold)]/40 animate-ripple"
                    style={{ animationDelay: "0.8s" }}
                  />
                  <div
                    className="relative w-[78px] h-[78px] rounded-full flex items-center justify-center transition-transform group-hover:scale-110"
                    style={{ background: "var(--gold)" }}
                  >
                    <Play size={28} className="text-[var(--navy-deep)] ml-1" fill="currentColor" />
                  </div>
                </div>
                <span className="mt-6 text-white/70 text-[13px] tracking-[0.15em] uppercase">
                  Click to Play — Dealer Licensing Overview
                </span>
              </div>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
