import { SectionHeader } from "./SectionHeader";

const partners = [
  { name: "Manheim", desc: "North America's largest wholesale auto auction network" },
  { name: "ADESA Auctions", desc: "Nationwide dealer auctions, physical & digital" },
  { name: "Copart", desc: "Online salvage & clean title vehicle auctions" },
  { name: "AutoCheck / Experian", desc: "Vehicle history reports for smart buying" },
  { name: "Westlake Financial", desc: "Dealer financing and customer loan programs" },
  { name: "Automotive Finance Corp", desc: "Floorplan financing for your inventory" },
  { name: "SBA Resources", desc: "Small business tools for dealer entrepreneurs" },
  { name: "Shiply Transport", desc: "Nationwide vehicle shipping for dealers" },
];

export function Partners() {
  return (
    <section className="py-24 px-6 lg:px-10" style={{ background: "var(--navy-deep)" }}>
      <div className="max-w-[1200px] mx-auto">
        <SectionHeader
          eyebrow="Industry Resources"
          title="Trusted Partners & Tools for Your Dealership"
          description="As a licensed dealer, you gain access to leading industry platforms that power inventory, financing, and operations."
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-14">
          {partners.map((p, i) => (
            <div
              key={i}
              className="p-6 rounded-xl transition-all duration-300 cursor-default"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)";
                e.currentTarget.style.background = "rgba(201,168,76,0.04)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                e.currentTarget.style.background = "rgba(255,255,255,0.02)";
              }}
            >
              <div className="font-display font-bold text-white text-[16px] mb-2">{p.name}</div>
              <p className="text-[12.5px] text-white/55 font-light leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
