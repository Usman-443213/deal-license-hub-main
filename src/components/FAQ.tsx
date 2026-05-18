import { useState } from "react";
import { Plus } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const faqs = [
  {
    q: "In what states will my dealer license be valid?",
    a: "Access dealer-only auctions across USA, Canada, Mexico, and Europe. Retail or wholesale to anyone in the USA and export globally — your license unlocks a worldwide buyer network.",
  },
  {
    q: "How long does the entire business and license setup process take?",
    a: "Typically 30 days start to finish, sometimes as few as 21 days. Variables include the client completing the seminar and background check (we register you for both and coordinate timing).",
  },
  {
    q: "Will a criminal conviction prevent me from getting licensed?",
    a: "Not automatically. Most convictions older than 7 years — especially misdemeanors — won't result in denial. State agencies review each case individually based on the offense and time elapsed.",
  },
  {
    q: "Is it legal to use dealer plates for personal driving?",
    a: "Yes — owners, officers, and employees working 36+ hours per week may use dealer plates on business-owned vehicles, per Department of Revenue regulations.",
  },
  {
    q: "What are the next steps to get started?",
    a: "Simply reach out to us directly by phone. Our team connects you with a specialist who guides you from day one. We begin work on your license immediately after onboarding.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 px-6 lg:px-10" style={{ background: "var(--navy-deep)" }}>
      <div className="max-w-[860px] mx-auto">
        <SectionHeader
          eyebrow="Common Questions"
          title="We Love Questions. Here Are the Common Ones."
        />

        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className="rounded-2xl overflow-hidden transition-all duration-300"
                style={{
                  background: isOpen ? "rgba(201,168,76,0.04)" : "rgba(255,255,255,0.03)",
                  border: `1px solid ${isOpen ? "rgba(201,168,76,0.3)" : "rgba(255,255,255,0.07)"}`,
                  borderLeft: isOpen ? "3px solid var(--gold)" : undefined,
                }}
              >
                <button
                  className="w-full flex items-center justify-between px-7 py-6 text-left"
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className="font-medium text-[15px] text-white pr-4">{f.q}</span>
                  <span
                    className="flex-shrink-0 text-[var(--gold)] transition-transform duration-300"
                    style={{ transform: isOpen ? "rotate(45deg)" : "rotate(0)" }}
                  >
                    <Plus size={20} />
                  </span>
                </button>
                <div
                  className="overflow-hidden transition-all duration-300"
                  style={{ maxHeight: isOpen ? "300px" : "0" }}
                >
                  <p className="px-7 pb-6 text-[14px] leading-[1.82] font-light text-white/65">
                    {f.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
