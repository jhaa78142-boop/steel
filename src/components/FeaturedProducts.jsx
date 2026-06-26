import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import ImagePlaceholder from "./ImagePlaceholder";
import TiltCard from "./TiltCard";
import { productCategories } from "../data/products";

const featured = productCategories.slice(0, 8);

export default function FeaturedProducts() {
  return (
    <section className="bg-paper py-24 border-t border-teal-pale">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <span className="text-xs uppercase tracking-[0.22em] text-teal font-semibold">Our Products</span>
            <h2 className="font-display uppercase text-3xl sm:text-4xl mt-3 text-deep leading-tight">
              Thirteen product lines.<br />Every grade stocked.
            </h2>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-teal font-display uppercase text-sm tracking-wide hover:text-teal-light transition-colors"
          >
            View Full Catalogue <ArrowUpRight size={16} />
          </Link>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map((cat, i) => (
            <Reveal key={cat.slug} delay={(i % 4) * 0.07}>
              <TiltCard>
                <Link
                  to={`/products/${cat.slug}`}
                  className="group block bg-white border border-teal-pale rounded-lg overflow-hidden hover:shadow-xl hover:shadow-teal/10 transition-all duration-300"
                >
                  <div className="overflow-hidden">
                    <div className="transition-transform duration-500 group-hover:scale-105">
                      <ImagePlaceholder label={cat.name} />
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display uppercase text-base text-deep group-hover:text-teal transition-colors">
                      {cat.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-steel-dark leading-relaxed line-clamp-2">{cat.short}</p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-teal opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                      View Details <ArrowUpRight size={13} />
                    </span>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
