import { motion } from "framer-motion";

/**
 * Wraps children in a scroll-triggered fade + rise animation.
 * `delay` staggers groups of elements; `direction` controls origin.
 */
export default function Reveal({ children, delay = 0, direction = "up", className = "", once = true, ...rest }) {
  const offsets = {
    up: { y: 28, x: 0 },
    down: { y: -28, x: 0 },
    left: { x: 28, y: 0 },
    right: { x: -28, y: 0 },
    none: { x: 0, y: 0 },
  };
  const { x, y } = offsets[direction] ?? offsets.up;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, margin: "-60px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
