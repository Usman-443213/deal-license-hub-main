export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  highlight,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "center" | "left";
  highlight?: string;
}) {
  return (
    <div className={`max-w-[760px] ${align === "center" ? "mx-auto text-center" : ""}`}>
      <div className="label-eyebrow mb-4">{eyebrow}</div>
      <h2
        className="font-display font-bold text-white"
        style={{ fontSize: "clamp(30px, 4.4vw, 50px)", lineHeight: 1.12 }}
      >
        {title}
      </h2>
      {highlight && (
        <div
          className={`h-[2px] w-11 bg-[var(--gold)] mt-5 ${align === "center" ? "mx-auto" : ""}`}
        />
      )}
      {description && (
        <p className="mt-5 text-[16px] leading-[1.78] font-light text-white/65">{description}</p>
      )}
    </div>
  );
}
