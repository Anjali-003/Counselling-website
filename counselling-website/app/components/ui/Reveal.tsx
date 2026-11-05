"use client";

import { motion } from "motion/react";

/** Quiet fade-up as content enters the viewport. Reduced motion is handled by MotionConfig in SiteChrome. */
export default function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section";
}) {
  const Comp = motion[as];

  return (
    <Comp
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, delay: delay / 1000, ease: [0.32, 0.72, 0, 1] }}
      className={className}
    >
      {children}
    </Comp>
  );
}
