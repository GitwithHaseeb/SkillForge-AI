"use client";

import { GlowCard } from "@/components/animations/GlowCard";
import { motion } from "framer-motion";

interface StatsWidgetProps {
  totalXP: number;
  pathsCount: number;
  badges: string[];
}

export function StatsWidget({ totalXP, pathsCount, badges }: StatsWidgetProps) {
  const xpToNext = 500;
  const xpProgress = Math.min((totalXP % xpToNext) / xpToNext, 1) * 100;

  return (
    <GlowCard className="overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">Your Stats</h2>
          <motion.span
            className="text-2xl"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          >
            ⚡
          </motion.span>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Total XP</span>
            <motion.span
              key={totalXP}
              initial={{ scale: 1.3, color: "#22d3ee" }}
              animate={{ scale: 1, color: "#e2e8f0" }}
              className="font-bold text-white"
            >
              {totalXP}
            </motion.span>
          </div>
          <div className="relative h-4 overflow-hidden rounded-full bg-slate-700/80">
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-cyan-500 via-cyan-400 to-purple-500"
              initial={{ width: 0 }}
              animate={{ width: `${xpProgress}%` }}
              transition={{ type: "spring", stiffness: 80, damping: 15 }}
            />
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
          </div>
          <p className="text-xs text-slate-500">
            {xpToNext - (totalXP % xpToNext)} XP to next level
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="rounded-xl bg-slate-700/30 p-3 text-center"
          >
            <p className="text-2xl font-bold text-cyan-400">{pathsCount}</p>
            <p className="text-xs text-slate-500">Paths</p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="rounded-xl bg-slate-700/30 p-3 text-center"
          >
            <p className="text-2xl font-bold text-purple-400">{badges.length}</p>
            <p className="text-xs text-slate-500">Badges</p>
          </motion.div>
        </div>

        {badges.length > 0 && (
          <motion.div
            className="flex flex-wrap gap-2"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
            initial="hidden"
            animate="show"
          >
            {badges.map((badge) => (
              <motion.span
                key={badge}
                variants={{ hidden: { opacity: 0, scale: 0 }, show: { opacity: 1, scale: 1 } }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-2 py-1 text-xs text-amber-300"
              >
                🏅 {badge}
              </motion.span>
            ))}
          </motion.div>
        )}
      </motion.div>
    </GlowCard>
  );
}
