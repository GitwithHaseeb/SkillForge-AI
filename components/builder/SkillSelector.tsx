"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const SKILLS = ["React", "Python", "AI", "Cloud", "Blockchain"] as const;

interface SkillSelectorProps {
  selected: string[];
  onChange: (skills: string[]) => void;
}

export function SkillSelector({ selected, onChange }: SkillSelectorProps) {
  const toggle = (skill: string) => {
    if (selected.includes(skill)) {
      onChange(selected.filter((s) => s !== skill));
    } else {
      onChange([...selected, skill]);
    }
  };

  return (
    <div className="space-y-3">
      <motion.label
        className="block text-sm font-medium text-slate-300"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
      >
        Select skills
      </motion.label>
      <motion.div
        className="flex flex-wrap gap-3"
        variants={{
          hidden: { opacity: 0 },
          show: { opacity: 1, transition: { staggerChildren: 0.08 } },
        }}
        initial="hidden"
        animate="show"
      >
        {SKILLS.map((skill) => {
          const isSelected = selected.includes(skill);
          return (
            <motion.button
              key={skill}
              type="button"
              variants={{
                hidden: { opacity: 0, scale: 0.8 },
                show: { opacity: 1, scale: 1 },
              }}
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => toggle(skill)}
              className={cn(
                "rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200",
                "border backdrop-blur-sm",
                isSelected
                  ? "border-cyan-400 bg-cyan-500/20 text-cyan-300 shadow-lg shadow-cyan-500/20"
                  : "border-slate-600 bg-slate-800/60 text-slate-400 hover:border-purple-500/50 hover:text-white"
              )}
            >
              {isSelected && (
                <motion.span
                  layoutId={`skill-glow-${skill}`}
                  className="absolute inset-0 rounded-full"
                  style={{ display: "none" }}
                />
              )}
              {skill}
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
}
