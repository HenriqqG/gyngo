import { motion } from "framer-motion";
import { useA11y } from "@/components/a11y/AccessibilityProvider";

export default function Reveal({ children, delay = 0, className = "" }) {
  const a11y = useA11y();
  const semMovimento = a11y?.reduceMotion;

  if (semMovimento) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}