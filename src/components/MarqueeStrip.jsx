const badges = [
  "ISO 9001:2015",
  "ASTM International",
  "ANSI / ASME",
  "MSS-SP Standards",
  "DIN / BS Certified",
  "NACE MR 01-75",
  "API 6D",
  "Third-Party Inspected",
];

export default function MarqueeStrip() {
  const loop = [...badges, ...badges];
  return (
    <section className="bg-deep border-y border-teal/20 py-6 overflow-hidden">
      <div className="flex gap-0 w-max animate-marquee">
        {loop.map((b, i) => (
          <div key={i} className="flex items-center gap-3 px-8 shrink-0">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-light" />
            <span className="font-display uppercase text-sm tracking-[0.15em] text-paper/80 whitespace-nowrap">
              {b}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
