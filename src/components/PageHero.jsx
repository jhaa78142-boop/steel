import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function PageHero({ eyebrow, title, crumb }) {
  return (
    <section className="relative bg-ink text-paper overflow-hidden py-20">
      <div className="absolute inset-0 grid-texture opacity-25" />
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-teal/20 blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-1.5 text-xs text-steel mb-4">
            <Link to="/" className="hover:text-teal-light transition-colors">Home</Link>
            <ChevronRight size={12} />
            <span className="text-teal-light">{crumb}</span>
          </div>
          {eyebrow && (
            <span className="text-xs uppercase tracking-[0.22em] text-teal-light font-semibold">
              {eyebrow}
            </span>
          )}
          <h1 className="font-display uppercase text-3xl sm:text-4xl md:text-5xl mt-3 leading-tight">
            {title}
          </h1>
        </motion.div>
      </div>
    </section>
  );
}
