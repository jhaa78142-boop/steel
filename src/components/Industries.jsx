import { Factory, Fuel, Building2, Ship, Flame, FlaskConical } from "lucide-react";
import Reveal from "./Reveal";
import { industries } from "../data/products";

const icons = [Fuel, Flame, Building2, Ship, Factory, FlaskConical];

export default function Industries() {
  return (
    <section className="bg-ink text-paper py-24 relative overflow-hidden">
      <div className="absolute inset-0 grid-texture opacity-20" />
      <div className="relative max-w-7xl mx-auto px-6">
        <Reveal className="max-w-2xl mb-14">
          <span className="text-xs uppercase tracking-[0.22em] text-teal-light font-semibold">
            Industries We Serve
          </span>
          <h2 className="font-display uppercase text-3xl sm:text-4xl mt-3 leading-tight">
            Where our materials<br />actually get put to work.
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 rounded-lg overflow-hidden">
          {industries.map((ind, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={ind.name} delay={i * 0.06} direction="none">
                <div className="group bg-ink hover:bg-deep p-8 h-full transition-colors duration-300">
                  <Icon size={26} className="text-teal-light" strokeWidth={1.6} />
                  <h3 className="font-display uppercase text-xl mt-5 tracking-wide">{ind.name}</h3>
                  <p className="mt-2.5 text-sm text-steel leading-relaxed">{ind.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
