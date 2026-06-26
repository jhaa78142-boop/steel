import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import ImagePlaceholder from "../components/ImagePlaceholder";
import TiltCard from "../components/TiltCard";
import CTABand from "../components/CTABand";
import { productCategories } from "../data/products";

export default function Products() {
  return (
    <>
      <PageHero
        eyebrow="Full Catalogue"
        title="Thirteen product lines, one stockist"
        crumb="Products"
      />

      <section className="bg-paper py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {productCategories.map((cat, i) => (
              <Reveal key={cat.slug} delay={(i % 6) * 0.06}>
                <TiltCard>
                  <Link
                    to={`/products/${cat.slug}`}
                    className="group block h-full bg-white border border-teal-pale rounded-lg overflow-hidden hover:shadow-xl hover:shadow-teal/10 transition-all duration-300"
                  >
                    <div className="overflow-hidden">
                      <div className="transition-transform duration-500 group-hover:scale-105">
                        <ImagePlaceholder label={cat.name} />
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="font-display uppercase text-lg text-deep group-hover:text-teal transition-colors">
                        {cat.name}
                      </h3>
                      <p className="mt-2 text-sm text-steel-dark leading-relaxed">{cat.short}</p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {cat.grades.slice(0, 2).map((g) => (
                          <span
                            key={g}
                            className="text-[11px] uppercase tracking-wide bg-teal-pale text-teal px-2.5 py-1 rounded-full font-medium"
                          >
                            {g}
                          </span>
                        ))}
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-teal opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                        View Specifications <ArrowUpRight size={13} />
                      </span>
                    </div>
                  </Link>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
