import { motion } from "framer-motion";
import Reveal from "./Reveal";

const clients = [
  { name: "Global Engineering Co." },
  { name: "PetroChem Solutions" },
  { name: "Marine Industries Ltd" },
  { name: "Power Plant Services" },
  { name: "Oil & Gas Corp" },
  { name: "Heavy Equipment Mfg" },
];

export default function Clients() {
  return (
    <section className="bg-deep py-16">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-10">
            <span className="text-xs uppercase tracking-[0.22em] text-teal-light font-semibold">
              Trusted Globally
            </span>
            <h2 className="font-display uppercase text-2xl sm:text-3xl text-paper mt-3">
              Trusted by exporters in 40+ countries
            </h2>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {clients.map((client, i) => (
            <Reveal key={client.name} delay={i * 0.08}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="group flex items-center justify-center h-20 border border-teal/20 rounded-lg bg-ink/50"
              >
                <div className="text-steel/60 group-hover:text-teal-light transition-colors duration-300 font-display uppercase tracking-wide text-xs sm:text-sm">
                  {client.name}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
