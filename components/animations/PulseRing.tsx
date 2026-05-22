"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface PulseRingProps {
  className?: string;
  size?: number;
}

export function PulseRing({ className, size = 120 }: PulseRingProps) {
  return (
    <div className={cn("relative inline-flex items-center justify-center", className)}>
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="absolute rounded-full border-2 border-cyan-400/40"
          style={{ width: size, height: size }}
          animate={{ scale: [1, 1.8], opacity: [0.6, 0] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.6,
            ease: "easeOut",
          }}
        />
      ))}
      <motion.span
        className="relative z-10 h-3 w-3 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/50"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
    </div>
  );
}
