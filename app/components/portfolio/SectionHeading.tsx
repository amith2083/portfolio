"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  label?: string;
}

const SectionHeading = ({ title, subtitle, label }: SectionHeadingProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="mb-16"
  >
    {label && (
      <span className="font-mono text-sm text-primary tracking-wider uppercase">
        {label}
      </span>
    )}
    <h2 className="text-4xl md:text-5xl font-bold mt-2 text-gradient-warm">{title}</h2>
    {subtitle && (
      <p className="text-muted-foreground mt-3 max-w-lg text-lg">{subtitle}</p>
    )}
  </motion.div>
);

export default SectionHeading;
