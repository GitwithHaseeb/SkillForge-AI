"use client";

import { motion } from "framer-motion";
import type { SkillLevel } from "@/types";
import { cn } from "@/lib/utils";

const LEVELS: SkillLevel[] = ["Beginner", "Intermediate", "Advanced"];

interface LevelSelectorProps {
  value: SkillLevel;
  onChange: (level: SkillLevel) => void;
}

export function LevelSelector({ value, onChange }: LevelSelectorProps) {
  const index = LEVELS.indexOf(value);

  return (
    <div className="space-y-3">
      <motion.label
        className="block text-sm font-medium text-slate-300"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
      >
        Experience level
      </motion.label>
      <div className="relative flex rounded-xl border border-slate-700 bg-slate-800/60 p-1 backdrop-blur-sm">
        <motion.div
          className="absolute top-1 bottom-1 rounded-lg bg-gradient-to-r from-cyan-500/30 to-purple-500/30 border border-cyan-500/40"
          layout
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          style={{
            width: `calc(${100 / LEVELS.length}% - 4px)`,
            left: `calc(${(index * 100) / LEVELS.length}% + 2px)`,
          }}
        />
        {LEVELS.map((level) => (
          <motion.button
            key={level}
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onChange(level)}
            className={cn(
              "relative z-10 flex-1 rounded-lg py-3 text-sm font-semibold transition-colors",
              value === level ? "text-white" : "text-slate-500 hover:text-slate-300"
            )}
          >
            {level}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
