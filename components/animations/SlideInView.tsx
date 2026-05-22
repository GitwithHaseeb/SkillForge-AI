"use client";

import { motion, useInView } from "framer-motion";
import { type ReactNode, useRef } from "react";

interface SlideInViewProps {
  children: ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right";
  delay?: number;
}

const directionOffset = {
  up: { y: 40, x: 0 },
  down: { y: -40, x: 0 },
  left: { x: 40, y: 0 },
  right: { x: -40, y: 0 },
};

export function SlideInView({
  children,
  className,
  direction = "up",
  delay = 0,
}: SlideInViewProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const offset = directionOffset[direction];

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, ...offset }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, ...offset }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 24,
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}
