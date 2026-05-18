import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#advantage", label: "Our Advantage" },
    { href: "#process", label: "How It Works" },
    { href: "#auctions", label: "Auction Access" },
    { href: "#faq", label: "FAQ" },
  ];

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(10,22,40,0.97)" : "rgba(10,22,40,0.86)",
        backdropFilter: "blur(14px)",
        borderBottom: "1px solid rgba(201,168,76,0.18)",
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-4 flex items-center justify-between relative">
        <Link to="/" className="flex items-center gap-3 group">
          <div
            className="w-[42px] h-[42px] rounded-lg flex items-center justify-center font-display font-black text-white text-[15px] relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, #C9A84C 0%, #9A7A2E 100%)" }}
          >
            DLA
          </div>
          <div className="leading-tight">
            <div className="font-display font-bold text-white text-[17px]">Dealer Licensing Authority</div>
            <div className="label-eyebrow text-[9px] mt-0.5">Your License. Your Business.</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-9">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[14px] text-white/70 hover:text-[var(--gold)] transition-colors font-medium"
            >
              {l.label}
            </a>
          ))}
          <a href="#cta" className="btn-gold !py-2 !px-5 !text-[13px]">Get Started</a>
        </nav>

        <button
          className="lg:hidden text-[var(--gold)]"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>

        <div
          className="absolute top-full inset-x-0 lg:hidden overflow-hidden transition-all duration-300"
          style={{
            maxHeight: open ? "400px" : "0",
            background: "rgba(10,22,40,0.98)",
            borderBottom: open ? "1px solid rgba(201,168,76,0.18)" : "none",
          }}
        >
          <div className="px-6 py-6 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-white/80 text-[15px]"
              >
                {l.label}
              </a>
            ))}
            <a href="#cta" onClick={() => setOpen(false)} className="btn-gold mt-2 justify-center">Get Started</a>
          </div>
        </div>

        <div
          className="absolute bottom-0 left-0 h-px w-full origin-left animate-shimmer-line"
          style={{ background: "linear-gradient(90deg, transparent, #C9A84C, transparent)" }}
        />
      </div>
    </header>
  );
}
