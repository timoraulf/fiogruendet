"use client";
import { motion } from "motion/react";

export default function Auf({ children, delay = 0, className, as = "div" }: { children: React.ReactNode; delay?: number; className?: string; as?: "div" | "section" }) {
  const C = as === "section" ? motion.section : motion.div;
  return (
    <C className={className} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }}
      transition={{ type: "spring", stiffness: 120, damping: 18, delay }}>
      {children}
    </C>
  );
}
