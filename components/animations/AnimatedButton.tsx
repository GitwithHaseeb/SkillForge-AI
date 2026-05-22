"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface AnimatedButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "danger" | "ghost";
  pulse?: boolean;
}

export function AnimatedButton({
  children,
  className,
  variant = "primary",
  pulse = false,
  onClick,
  type = "button",
  disabled,
  ...props
}: AnimatedButtonProps) {
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);

  const variants = {
    primary:
      "bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-lg shadow-cyan-500/25",
    secondary:
      "bg-slate-800/80 border border-cyan-500/30 text-cyan-300 hover:border-purple-500/50",
    danger: "bg-red-600/80 text-white border border-red-500/50",
    ghost: "bg-transparent text-cyan-400 hover:bg-slate-800/50",
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setRipples((prev) => [...prev, { x, y, id }]);
    setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 600);
    onClick?.(e);
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      type={type}
      disabled={disabled}
      onClick={handleClick}
      className={cn(
        "relative overflow-hidden rounded-xl px-6 py-3 font-semibold transition-colors",
        variants[variant],
        pulse && "animate-pulse-glow",
        className
      )}
      {...props}
    >
      {ripples.map((ripple) => (
        <motion.span
          key={ripple.id}
          className="pointer-events-none absolute rounded-full bg-white/30"
          style={{ left: ripple.x, top: ripple.y }}
          initial={{ width: 0, height: 0, x: 0, y: 0, opacity: 0.6 }}
          animate={{ width: 200, height: 200, x: -100, y: -100, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      ))}
      <motion.span
        className="relative z-10 flex items-center justify-center gap-2"
        layout
      >
        {children}
      </motion.span>
    </motion.button>
  );
}
