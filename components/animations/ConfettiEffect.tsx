"use client";

import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface ConfettiEffectProps {
  trigger: boolean;
  xp?: number;
  onComplete?: () => void;
}

export function ConfettiEffect({ trigger, xp, onComplete }: ConfettiEffectProps) {
  const [showXp, setShowXp] = useState(false);

  useEffect(() => {
    if (!trigger) return;

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#22d3ee", "#a855f7", "#f472b6", "#34d399"],
    });

    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#22d3ee", "#a855f7"],
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#22d3ee", "#a855f7"],
      });
    }, 200);

    if (xp) setShowXp(true);
    const timer = setTimeout(() => {
      setShowXp(false);
      onComplete?.();
    }, 2500);

    return () => clearTimeout(timer);
  }, [trigger, xp, onComplete]);

  if (!showXp || !xp) return null;

  return (
    <motion.div
      className="pointer-events-none fixed left-1/2 top-1/3 z-[100] -translate-x-1/2 text-4xl font-black"
      initial={{ opacity: 0, y: 0, scale: 0.5 }}
      animate={{ opacity: [0, 1, 1, 0], y: -80, scale: [0.5, 1.2, 1, 0.8] }}
      transition={{ duration: 2, ease: "easeOut" }}
    >
      <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
        +{xp} XP
      </span>
    </motion.div>
  );
}

export function fireConfetti() {
  confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
}
