import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

export default function FadeIn({
  children,
  className = "",
  delay = 0,
  as = "div",
}) {
  const Component = motion[as] ?? motion.div;

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay: delay / 1000, ease }}
    >
      {children}
    </Component>
  );
}
