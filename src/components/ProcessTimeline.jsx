import { motion, useScroll, useInView } from "framer-motion";
import { useRef } from "react";
import Reveal from "./Reveal";
import { MessageSquare, FileText, Factory, ShieldCheck, Truck } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    title: "Enquiry",
    desc: "Share your requirements — specifications, quantity and delivery timeline.",
  },
  {
    icon: FileText,
    title: "Quote",
    desc: "We'll send a detailed quote with availability, pricing and lead time.",
  },
  {
    icon: Factory,
    title: "Production / Sourcing",
    desc: "We source from approved mills or schedule production as needed.",
  },
  {
    icon: ShieldCheck,
    title: "Inspection",
    desc: "Full quality checks, third-party verification and certification.",
  },
  {
    icon: Truck,
    title: "Dispatch",
    desc: "Export packing, documentation and timely dispatch to your port.",
  },
];

export default function ProcessTimeline() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  return (
    <section className="bg-ink py-24">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.22em] text-teal-light font-semibold">
            Our Process
          </span>
          <h2 className="font-display uppercase text-3xl sm:text-4xl mt-3 text-paper">
            How we get from enquiry to delivery
          </h2>
        </Reveal>

        <div ref={containerRef} className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-teal/20 -translate-x-1/2 hidden md:block" />
          <motion.div
            className="absolute left-1/2 top-0 w-0.5 bg-teal-light -translate-x-1/2 hidden md:block"
            initial={{ height: 0 }}
            animate={{ height: isInView ? "100%" : 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />

          <div className="space-y-12 md:space-y-0">
            {steps.map((step, i) => (
              <div
                key={step.title}
                className={`relative flex flex-col md:flex-row items-center gap-8 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Dot */}
                <div className="relative z-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: isInView ? 1 : 0 }}
                    transition={{ duration: 0.5, delay: i * 0.2 }}
                    className="h-10 w-10 rounded-full bg-deep border-2 border-teal-light flex items-center justify-center"
                  >
                    <step.icon size={18} className="text-teal-light" />
                  </motion.div>
                </div>

                {/* Content */}
                <div className={`w-full md:w-1/2 ${i % 2 === 0 ? "md:text-right md:pr-12" : "md:text-left md:pl-12"}`}>
                  <Reveal delay={i * 0.15}>
                    <div className="bg-deep/60 border border-teal/25 rounded-lg p-6">
                      <h3 className="font-display uppercase text-lg text-teal-light">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-steel leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </Reveal>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
