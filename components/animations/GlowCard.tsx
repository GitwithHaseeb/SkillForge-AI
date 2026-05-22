"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { type ReactNode } from "react";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function GlowCard({ children, className, onClick }: GlowCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(34, 211, 238, 0.15), 0 0 30px rgba(168, 85, 247, 0.1)" }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onClick={onClick}
      className={cn(
        "group relative rounded-2xl border border-slate-700/50 bg-slate-800/40 p-6 backdrop-blur-xl",
        "transition-shadow duration-300 hover:border-cyan-500/40",
        onClick && "cursor-pointer",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/0 via-transparent to-purple-500/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:from-cyan-500/5 group-hover:to-purple-500/10" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
