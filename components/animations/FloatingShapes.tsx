"use client";

import { motion } from "framer-motion";

const shapes = [
  { size: 80, x: "10%", y: "20%", color: "rgba(34, 211, 238, 0.15)", delay: 0 },
  { size: 120, x: "80%", y: "15%", color: "rgba(168, 85, 247, 0.12)", delay: 0.5 },
  { size: 60, x: "70%", y: "60%", color: "rgba(34, 211, 238, 0.1)", delay: 1 },
  { size: 100, x: "20%", y: "70%", color: "rgba(168, 85, 247, 0.15)", delay: 1.5 },
  { size: 50, x: "50%", y: "40%", color: "rgba(244, 114, 182, 0.1)", delay: 2 },
  { size: 90, x: "90%", y: "80%", color: "rgba(34, 211, 238, 0.08)", delay: 0.8 },
];

export function FloatingShapes() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {shapes.map((shape, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-xl"
          style={{
            width: shape.size,
            height: shape.size,
            left: shape.x,
            top: shape.y,
            background: shape.color,
          }}
          animate={{
            y: [0, -30, 0, 20, 0],
            x: [0, 15, -10, 5, 0],
            scale: [1, 1.1, 0.95, 1.05, 1],
          }}
          transition={{
            duration: 8 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: shape.delay,
          }}
        />
      ))}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`ring-${i}`}
          className="absolute rounded-full border border-cyan-500/10"
          style={{
            width: 40 + i * 30,
            height: 40 + i * 30,
            left: `${15 + i * 12}%`,
            top: `${10 + (i % 3) * 25}%`,
          }}
          animate={{ rotate: 360, opacity: [0.1, 0.3, 0.1] }}
          transition={{
            rotate: { duration: 20 + i * 5, repeat: Infinity, ease: "linear" },
            opacity: { duration: 4, repeat: Infinity },
          }}
        />
      ))}
    </div>
  );
}
