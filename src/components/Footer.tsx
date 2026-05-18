import { Phone, Facebook, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer
      className="px-6 lg:px-10 pt-20 pb-8 relative"
      style={{
        background: "#060E1C",
        borderTop: "1px solid rgba(201,168,76,0.14)",
      }}
    >
      <div
        className="absolute top-0 inset-x-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.4), transparent)" }}
      />

      <div className="max-w-[1200px] mx-auto">
        <div className="grid lg:grid-cols-[2fr_1fr_1fr] gap-10 lg:gap-16">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-[42px] h-[42px] rounded-lg flex items-center justify-center font-display font-black text-white text-[15px]"
                style={{ background: "linear-gradient(135deg, #C9A84C 0%, #9A7A2E 100%)" }}
              >
                DLA
              </div>
              <div>
                <div className="font-display font-bold text-white text-[17px]">
                  Dealer Licensing Authority
                </div>
                <div className="label-eyebrow !text-[9px] mt-0.5">Your License. Your Business.</div>
              </div>
            </div>
            <p className="text-[13px] text-white/55 font-light leading-[1.75] max-w-[380px]">
              A decade of expertise in turnkey dealer licensing and business setup. We handle every
              step so you can focus on building the dealership of your own.
            </p>
            <div className="flex gap-3 mt-6">
              {[Facebook, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all"
                  style={{ border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.5)" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "var(--gold)";
                    e.currentTarget.style.color = "var(--navy-deep)";
                    e.currentTarget.style.borderColor = "var(--gold)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = "rgba(255,255,255,0.5)";
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                  }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="label-eyebrow mb-5">Services</div>
            <ul className="space-y-3 text-[14px] text-white/55 font-light">
              {[
                "Dealer License Setup",
                "Auction Access",
                "Floorplan Financing",
                "Vehicle Tagging",
                "Auto Loan Arrangements",
              ].map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-white transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="label-eyebrow mb-5">Contact</div>
            <ul className="space-y-3 text-[14px] text-white/55 font-light">
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-[var(--gold)]" />
                <a href="tel:0000000000" className="hover:text-white transition-colors">
                  (000) 000-0000
                </a>
              </li>
              <li><a href="#cta" className="hover:text-white transition-colors">Inquire Now</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Frequently Asked Questions</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between gap-3 text-[12px] text-white/40">
          <div>
            © 2025 <span className="text-[var(--gold)] font-medium">Dealer Licensing Authority</span>. All rights reserved.
          </div>
          <div>USA · Canada · Mexico · Europe</div>
        </div>
      </div>
    </footer>
  );
}
