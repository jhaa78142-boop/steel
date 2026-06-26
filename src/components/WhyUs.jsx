import { ShieldCheck, Package, ClipboardCheck, Truck, Headphones, Boxes } from "lucide-react";
import Reveal from "./Reveal";
import { whyUs } from "../data/products";

const icons = [Boxes, ShieldCheck, Package, ClipboardCheck, Truck, Headphones];

export default function WhyUs() {
  return (
    <section className="bg-paper py-24">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="max-w-2xl mb-14">
          <span className="text-xs uppercase tracking-[0.22em] text-teal font-semibold">Why Choose Us</span>
          <h2 className="font-display uppercase text-3xl sm:text-4xl mt-3 text-deep leading-tight">
            Six reasons our clients<br />don't shop around twice.
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyUs.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={item.title} delay={i * 0.08}>
                <div className="group relative h-full bg-white border border-teal-pale rounded-lg p-7 hover:border-teal-light hover:shadow-xl hover:shadow-teal/10 hover:-translate-y-1.5 transition-all duration-300">
                  <div className="h-12 w-12 rounded-md bg-teal-pale flex items-center justify-center group-hover:bg-teal group-hover:scale-110 transition-all duration-300">
                    <Icon size={22} className="text-teal group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-display uppercase text-lg mt-5 text-deep tracking-wide">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-steel-dark leading-relaxed">{item.desc}</p>
                  <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-teal-light group-hover:w-full transition-all duration-500 rounded-full" />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
