import { ClipboardCheck, Microscope, FileCheck2, PackageCheck } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import CTABand from "../components/CTABand";

const steps = [
  {
    icon: Microscope,
    title: "Raw Material Testing",
    desc: "Every incoming batch is verified against chemical and mechanical composition standards before it enters our stock.",
  },
  {
    icon: ClipboardCheck,
    title: "In-Process Inspection",
    desc: "Dimensional and visual checks run continuously through fabrication, finishing and surface treatment.",
  },
  {
    icon: FileCheck2,
    title: "Third-Party Certification",
    desc: "Independent inspection agencies verify the consignment and issue test certificates that travel with the goods.",
  },
  {
    icon: PackageCheck,
    title: "Export-Grade Packing",
    desc: "Materials are packed to withstand long-haul sea and air freight without compromising finish or integrity.",
  },
];

export default function Quality() {
  return (
    <>
      <PageHero eyebrow="ISO 9001:2015 Certified" title="Quality isn't a department. It's the process." crumb="Quality" />

      <section className="bg-paper py-20">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="max-w-2xl mb-14">
            <h2 className="font-display uppercase text-3xl text-deep leading-tight">
              Four checkpoints, zero shortcuts.
            </h2>
            <p className="mt-4 text-steel-dark leading-relaxed">
              From the moment raw material arrives to the moment a container is sealed for export,
              every step is documented, inspected and signed off — so the test certificate in your
              hand always matches the metal in your hands.
            </p>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.1}>
                <div className="relative h-full bg-white border border-teal-pale rounded-lg p-7">
                  <span className="absolute top-6 right-6 font-display text-3xl text-teal-pale">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <step.icon size={26} className="text-teal" strokeWidth={1.6} />
                  <h3 className="font-display uppercase text-base mt-5 text-deep">{step.title}</h3>
                  <p className="mt-2.5 text-sm text-steel-dark leading-relaxed">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-deep text-paper py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <Reveal direction="right">
            <span className="text-xs uppercase tracking-[0.22em] text-teal-light font-semibold">
              Certification
            </span>
            <h2 className="font-display uppercase text-3xl mt-3 leading-tight">
              ISO 9001:2015 — backed by paperwork, not promises
            </h2>
            <p className="mt-4 text-steel leading-relaxed">
              Our quality management system is independently audited and certified to ISO 9001:2015,
              covering everything from supplier evaluation to final dispatch documentation.
            </p>
          </Reveal>
          <Reveal direction="left">
            <div className="grid grid-cols-2 gap-4">
              {["ASTM A234", "ASME B16.5", "MSS-SP-43", "NACE MR0175", "API 6D", "DIN 2576"].map((std) => (
                <div
                  key={std}
                  className="bg-ink/60 border border-teal/25 rounded-md px-4 py-4 text-center font-display uppercase text-sm tracking-wide text-teal-light"
                >
                  {std}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand />
    </>
  );
}
