import { Target, Eye, Award } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import ImagePlaceholder from "../components/ImagePlaceholder";
import CTABand from "../components/CTABand";
import StatsBand from "../components/StatsBand";
import ProcessTimeline from "../components/ProcessTimeline";

export default function About() {
  return (
    <>
      <PageHero eyebrow="Who We Are" title="A name built on alloys & accountability" crumb="About" />

      <section className="bg-paper py-24">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
          <Reveal direction="right">
            <ImagePlaceholder label="Company Facility" className="rounded-lg" aspect="aspect-[5/4]" />
          </Reveal>
          <Reveal direction="left">
            <span className="text-xs uppercase tracking-[0.22em] text-teal font-semibold">Our Story</span>
            <h2 className="font-display uppercase text-3xl sm:text-4xl mt-3 text-deep leading-tight">
              An export house carved out of relentless effort.
            </h2>
            <p className="mt-5 text-steel-dark leading-relaxed">
              Siyak Steel International has carved an unparalleled position in the industry by making
              relentless efforts to cater to clients with premium-quality pipes, tubes and fitting
              components. As a leading exporter and stockist, we hold extensive inventory of ferrous
              and non-ferrous metal products — pipes, tubes, flanges, buttwelded fittings, forged
              fittings, sheets, plates, coils, bars and fasteners.
            </p>
            <p className="mt-4 text-steel-dark leading-relaxed">
              Operating out of Mumbai, India, our ISO 9001:2015 certified processes mean every
              consignment — whether it travels across the city or across the world — is held to the
              same uncompromising standard.
            </p>
          </Reveal>
        </div>
      </section>

      <StatsBand />

      <section className="bg-paper py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-6">
          {[
            {
              icon: Target,
              title: "Our Mission",
              desc: "Help customers develop their resources by bringing world-class material capability and delivering it locally — fast, certified, and exactly to spec.",
            },
            {
              icon: Eye,
              title: "Our Vision",
              desc: "To be the most trusted name in ferrous and non-ferrous metal exports — known equally for inventory depth and for keeping our word on delivery dates.",
            },
            {
              icon: Award,
              title: "Our Quality",
              desc: "Quality is non-negotiable. Committed personnel and sound infrastructure ensure that only the finest material reaches our clients, every single time.",
            },
          ].map((card, i) => (
            <Reveal key={card.title} delay={i * 0.1}>
              <div className="h-full bg-white border border-teal-pale rounded-lg p-8 hover:border-teal-light hover:shadow-lg hover:shadow-teal/10 transition-all duration-300">
                <card.icon size={28} className="text-teal" strokeWidth={1.6} />
                <h3 className="font-display uppercase text-xl mt-5 text-deep">{card.title}</h3>
                <p className="mt-3 text-sm text-steel-dark leading-relaxed">{card.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <ProcessTimeline />

      <CTABand />
    </>
  );
}
