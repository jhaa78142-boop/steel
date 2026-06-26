import { Fuel, Flame, Building2, Ship, Factory, FlaskConical } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import ImagePlaceholder from "../components/ImagePlaceholder";
import CTABand from "../components/CTABand";
import { industries } from "../data/products";

const icons = [Fuel, Flame, Building2, Ship, Factory, FlaskConical];

export default function Industries_() {
  return (
    <>
      <PageHero eyebrow="Sectors We Serve" title="Materials proven under real load" crumb="Industries" />

      <section className="bg-paper py-20">
        <div className="max-w-7xl mx-auto px-6 space-y-px bg-teal-pale rounded-lg overflow-hidden">
          {industries.map((ind, i) => {
            const Icon = icons[i % icons.length];
            const reverse = i % 2 === 1;
            return (
              <Reveal key={ind.name} direction="none">
                <div
                  className={`grid md:grid-cols-2 bg-white ${reverse ? "md:[&>*:first-child]:order-2" : ""}`}
                >
                  <ImagePlaceholder label={ind.name} aspect="aspect-[16/10] md:aspect-auto md:h-full" />
                  <div className="p-10 flex flex-col justify-center">
                    <Icon size={28} className="text-teal" strokeWidth={1.6} />
                    <h2 className="font-display uppercase text-2xl mt-5 text-deep">{ind.name}</h2>
                    <p className="mt-3 text-steel-dark leading-relaxed max-w-md">{ind.desc}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CTABand />
    </>
  );
}
