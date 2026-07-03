"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  hoverEffect?: boolean;
}

export default function GlassCard({
  children,
  className = "",
  delay = 0,
  hoverEffect = true,
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={hoverEffect ? { y: -6, scale: 1.01, transition: { duration: 0.2 } } : undefined}
      className={`glass-panel rounded-2xl p-6 ${
        hoverEffect ? "glass-panel-hover" : ""
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}
