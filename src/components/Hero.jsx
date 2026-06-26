import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck } from "lucide-react";
import MagneticButton from "./MagneticButton";

const slides = [
  {
    eyebrow: "ISO 9001:2015 Certified",
    title: "Forged for the\nworld's hardest\nworking sites.",
    desc: "Pipes, flanges, fittings & fasteners stocked in depth and shipped to over 40 countries.",
  },
  {
    eyebrow: "13 Product Lines, One Source",
    title: "Every grade.\nEvery spec.\nOne stockist.",
    desc: "From duplex flanges to electropolished tubing — engineered inventory, ready to move.",
  },
  {
    eyebrow: "Export House Since Day One",
    title: "Built on alloys.\nProven on\ndeadlines.",
    desc: "Third-party inspected, fully certified, and packed to survive the long haul.",
  },
];

export default function Hero() {
  const [active, setActive] = useState(0);
  const [activeStat, setActiveStat] = useState(0);
  const { scrollY } = useScroll();
  const gridY = useTransform(scrollY, [0, 500], [0, 60]);

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const s = setInterval(() => setActiveStat((s) => (s + 1) % 4), 2000);
    return () => clearInterval(s);
  }, []);

  const stats = [
    ["25+", "Years Trading"],
    ["40+", "Countries Served"],
    ["13", "Product Lines"],
    ["100%", "Certified Stock"],
  ];

  return (
    <section className="relative bg-ink text-paper overflow-hidden min-h-[88vh] flex items-center">
      <motion.div 
        className="absolute inset-0 grid-texture opacity-60" 
        style={{ y: gridY }} 
      />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-teal-light/70 to-transparent animate-scan" />
      </div>
      <div className="absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-teal/20 blur-3xl" />
      <div className="absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-teal-light/10 blur-3xl" />

      <svg
        className="absolute right-0 bottom-0 w-[60%] h-[70%] opacity-25"
        viewBox="0 0 600 400"
        fill="none"
        preserveAspectRatio="xMaxYMax meet"
      >
        <motion.path
          d="M0,360 C150,360 280,320 600,40"
          stroke="#14b8ad"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.4, ease: "easeOut", delay: 0.3 }}
        />
      </svg>

      <div className="relative max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-[1.3fr_1fr] gap-12 items-center py-20">
        <div>
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="inline-flex items-center gap-2 bg-teal/15 border border-teal/30 rounded-full px-4 py-1.5 mb-7">
                <ShieldCheck size={14} className="text-teal-light" />
                <span className="text-xs uppercase tracking-[0.2em] text-teal-light font-medium">
                  {slides[active].eyebrow}
                </span>
              </div>

              <h1 className="font-display uppercase leading-[1.03] text-4xl sm:text-5xl md:text-6xl whitespace-pre-line tracking-tight">
                {slides[active].title}
              </h1>

              <p className="mt-6 text-steel max-w-md text-base sm:text-lg leading-relaxed">
                {slides[active].desc}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <Link
                to="/products"
                className="group inline-flex items-center gap-2 bg-teal hover:bg-teal-light text-ink font-display uppercase text-sm tracking-wide px-6 py-3.5 rounded-sm clip-corner transition-colors"
              >
                Explore Products
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </MagneticButton>
            <MagneticButton>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 border border-steel/40 hover:border-teal-light hover:text-teal-light text-paper/90 font-display uppercase text-sm tracking-wide px-6 py-3.5 rounded-sm transition-colors"
              >
                Request a Quote
              </Link>
            </MagneticButton>
          </div>

          <div className="mt-12 flex items-center gap-3">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                aria-label={`Show slide ${i + 1}`}
                className="group py-2"
              >
                <span
                  className={`block h-[3px] rounded-full transition-all duration-300 ${
                    i === active ? "w-10 bg-teal-light" : "w-5 bg-steel/40 group-hover:bg-steel/70"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden lg:block relative"
        >
          <div className="relative border border-teal/25 bg-deep/60 rounded-lg p-8 plate-texture backdrop-blur-sm">
            <div className="grid grid-cols-2 gap-6">
              {stats.map(([num, label], i) => (
                <div 
                  key={label} 
                  className={`border-l-2 pl-4 relative overflow-hidden transition-all duration-500 ${
                    i === activeStat ? "border-teal-light" : "border-teal-light/50"
                  }`}
                >
                  {i === activeStat && (
                    <motion.div 
                      className="absolute inset-0 bg-teal-light/10 blur-xl rounded-lg"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0.3, 0.6, 0.3] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                  <div className={`relative font-display text-3xl transition-colors ${
                    i === activeStat ? "text-teal-light" : "text-teal-light/90"
                  }`}>
                    {num}
                  </div>
                  <div className="text-xs uppercase tracking-wide text-steel mt-1">{label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute -bottom-6 -right-6 h-24 w-24 border-2 border-teal-light/30 rounded-full animate-float-y" />
        </motion.div>
      </div>
    </section>
  );
}
