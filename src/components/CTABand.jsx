import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

export default function CTABand() {
  return (
    <section className="relative bg-teal py-20 overflow-hidden">
      <div className="absolute inset-0 plate-texture opacity-20" />
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <Reveal>
          <h2 className="font-display uppercase text-3xl sm:text-4xl text-ink leading-tight">
            Got a spec sheet?<br />Let's get you a quote.
          </h2>
          <p className="mt-4 text-ink/80 max-w-xl mx-auto">
            Send us your requirement and our technical team will respond with pricing,
            availability and lead time — usually within one business day.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 bg-ink hover:bg-deep text-paper font-display uppercase text-sm tracking-wide px-7 py-3.5 rounded-sm transition-colors"
            >
              Request a Quote
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
