import { useParams, Link, Navigate } from "react-router-dom";
import { CheckCircle2, ArrowRight } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import ImagePlaceholder from "../components/ImagePlaceholder";
import CTABand from "../components/CTABand";
import { productCategories } from "../data/products";

export default function ProductDetail() {
  const { slug } = useParams();
  const category = productCategories.find((c) => c.slug === slug);

  if (!category) return <Navigate to="/products" replace />;

  const related = productCategories.filter((c) => c.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHero eyebrow="Product Line" title={category.name} crumb={category.name} />

      <section className="bg-paper py-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[1fr_1.1fr] gap-14">
          <Reveal direction="right">
            <div className="lg:sticky lg:top-28">
              <ImagePlaceholder label={category.name} className="rounded-lg" aspect="aspect-[4/3]" />
              <p className="mt-6 text-steel-dark leading-relaxed">{category.short}</p>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-2 bg-teal hover:bg-teal-light text-white font-display uppercase text-sm tracking-wide px-6 py-3.5 rounded-sm clip-corner transition-colors"
              >
                Request a Quote <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>

          <Reveal direction="left">
            {/* Specification table */}
            <div className="bg-white border border-teal-pale rounded-lg overflow-hidden">
              <div className="bg-deep px-6 py-4">
                <h2 className="font-display uppercase text-lg text-paper tracking-wide">
                  Specifications
                </h2>
              </div>
              <dl className="divide-y divide-teal-pale">
                <div className="grid grid-cols-3 px-6 py-4 gap-4">
                  <dt className="text-sm font-semibold text-deep">Grades</dt>
                  <dd className="col-span-2 text-sm text-steel-dark">{category.grades.join(", ")}</dd>
                </div>
                <div className="grid grid-cols-3 px-6 py-4 gap-4">
                  <dt className="text-sm font-semibold text-deep">Size Range</dt>
                  <dd className="col-span-2 text-sm text-steel-dark">{category.sizes}</dd>
                </div>
                <div className="grid grid-cols-3 px-6 py-4 gap-4">
                  <dt className="text-sm font-semibold text-deep">Standards</dt>
                  <dd className="col-span-2 text-sm text-steel-dark">{category.standards.join(", ")}</dd>
                </div>
              </dl>
            </div>

            {/* Items list */}
            <div className="mt-8">
              <h3 className="font-display uppercase text-lg text-deep mb-4">Available Types</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {category.items.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 bg-white border border-teal-pale rounded-md px-4 py-3"
                  >
                    <CheckCircle2 size={16} className="text-teal shrink-0" />
                    <span className="text-sm text-deep">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Related products */}
        <div className="max-w-7xl mx-auto px-6 mt-20">
          <Reveal>
            <h3 className="font-display uppercase text-2xl text-deep mb-6">Related Product Lines</h3>
          </Reveal>
          <div className="grid sm:grid-cols-3 gap-6">
            {related.map((cat, i) => (
              <Reveal key={cat.slug} delay={i * 0.08}>
                <Link
                  to={`/products/${cat.slug}`}
                  className="group block bg-white border border-teal-pale rounded-lg overflow-hidden hover:shadow-lg hover:shadow-teal/10 hover:-translate-y-1 transition-all duration-300"
                >
                  <ImagePlaceholder label={cat.name} />
                  <div className="p-5">
                    <h4 className="font-display uppercase text-base text-deep group-hover:text-teal transition-colors">
                      {cat.name}
                    </h4>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
