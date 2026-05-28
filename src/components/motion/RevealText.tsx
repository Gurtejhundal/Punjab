"use client";

import { motion } from "motion/react";
import { ease } from "@/lib/motion";

export function RevealText({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: ease.out }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
