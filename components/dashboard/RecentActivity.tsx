"use client";

import { GlowCard } from "@/components/animations/GlowCard";
import type { LearningPath } from "@/types";
import { motion } from "framer-motion";
import { formatDistanceToNow } from "@/lib/dateUtils";

interface RecentActivityProps {
  paths: LearningPath[];
}

export function RecentActivity({ paths }: RecentActivityProps) {
  const recent = [...paths]
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 5);

  return (
    <GlowCard>
      <h2 className="mb-4 text-lg font-bold text-white">Recent Activity</h2>
      {recent.length === 0 ? (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sm text-slate-500"
        >
          No activity yet. Create your first path!
        </motion.p>
      ) : (
        <motion.ul
          className="space-y-3"
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.08 } },
          }}
          initial="hidden"
          animate="show"
        >
          {recent.map((path) => (
            <motion.li
              key={path.id}
              variants={{
                hidden: { opacity: 0, x: -10 },
                show: { opacity: 1, x: 0 },
              }}
              whileHover={{ x: 4 }}
              className="flex items-center gap-3 rounded-lg border border-slate-700/50 bg-slate-800/30 px-3 py-2"
            >
              <motion.span
                className="h-2 w-2 rounded-full bg-cyan-400"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-white">{path.title}</p>
                <p className="text-xs text-slate-500">
                  {path.progress}% complete · {formatDistanceToNow(path.updatedAt)}
                </p>
              </div>
              <span className="text-xs font-bold text-purple-400">+{path.xp}</span>
            </motion.li>
          ))}
        </motion.ul>
      )}
    </GlowCard>
  );
}
