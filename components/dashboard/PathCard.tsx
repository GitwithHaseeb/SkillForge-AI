"use client";

import { useState } from "react";
import { GlowCard } from "@/components/animations/GlowCard";
import { AnimatedButton } from "@/components/animations/AnimatedButton";
import type { LearningPath } from "@/types";
import { motion } from "framer-motion";
import Link from "next/link";

interface PathCardProps {
  path: LearningPath;
  onDelete: (id: string) => void;
  index: number;
}

export function PathCard({ path, onDelete, index }: PathCardProps) {
  const [deleting, setDeleting] = useState(false);

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 },
      }}
      layout
      exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
    >
      <GlowCard className="h-full">
        <Link href={`/path/${path.id}`}>
          <motion.div whileHover={{ scale: 1.01 }} className="space-y-4">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-lg font-bold text-white line-clamp-2">{path.title}</h3>
              <motion.span
                className="shrink-0 rounded-full bg-purple-500/20 px-2.5 py-1 text-xs font-bold text-purple-300 border border-purple-500/30"
                whileHover={{ scale: 1.1 }}
              >
                {path.xp} XP
              </motion.span>
            </div>
            <p className="text-xs text-slate-500 capitalize">{path.level}</p>
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Progress</span>
                <span>{path.progress}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-700">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-purple-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${path.progress}%` }}
                  transition={{ type: "spring", stiffness: 100, damping: 20, delay: index * 0.05 }}
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-1">
              {path.skills.slice(0, 3).map((skill) => (
                <span
                  key={skill}
                  className="rounded-md bg-slate-700/50 px-2 py-0.5 text-xs text-cyan-400/80"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </Link>
        <motion.div
          className="mt-4 pt-4 border-t border-slate-700/50"
          whileHover={{ scale: 1.02 }}
        >
          <AnimatedButton
            variant="danger"
            className="w-full py-2 text-sm"
            onClick={(e) => {
              e.preventDefault();
              setDeleting(true);
              setTimeout(() => onDelete(path.id), 400);
            }}
          >
            <motion.span
              animate={deleting ? { rotate: [0, -15, 15, 0], scale: [1, 0.8, 0] } : {}}
              className="flex items-center justify-center gap-2"
            >
              🗑️ {deleting ? "Removing..." : "Delete"}
            </motion.span>
          </AnimatedButton>
        </motion.div>
      </GlowCard>
    </motion.div>
  );
}
