"use client";

import { FloatingShapes } from "@/components/animations/FloatingShapes";
import { PathCard } from "@/components/dashboard/PathCard";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { StatsWidget } from "@/components/dashboard/StatsWidget";
import { AnimatedButton } from "@/components/animations/AnimatedButton";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { staggerContainer } from "@/hooks/useAnimation";
import { useUser } from "@/hooks/useUser";
import type { LearningPath, UserProgress } from "@/types";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

export default function DashboardPage() {
  const { userId, ensureUser, isHydrated } = useUser();
  const [paths, setPaths] = useState<LearningPath[]>([]);
  const [stats, setStats] = useState<UserProgress>({
    userId: "",
    totalXP: 0,
    pathsCount: 0,
    badges: [],
  });
  const [loading, setLoading] = useState(true);
  const [ready, setReady] = useState(false);

  const fetchData = useCallback(async (uid: string, showLoader = false) => {
    if (showLoader) setLoading(true);
    try {
      const [pathsRes, progressRes] = await Promise.all([
        fetch(`/api/paths?userId=${uid}`),
        fetch(`/api/progress?userId=${uid}`),
      ]);
      if (pathsRes.ok) setPaths(await pathsRes.json());
      if (progressRes.ok) setStats(await progressRes.json());
    } finally {
      setLoading(false);
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated || !userId) return;
    fetchData(userId, true);
  }, [isHydrated, userId, fetchData]);

  const handleDelete = async (id: string) => {
    const uid = userId || ensureUser();
    const res = await fetch(`/api/paths?id=${id}&userId=${uid}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setPaths((prev) => prev.filter((p) => p.id !== id));
      fetchData(uid, false);
    }
  };

  if (!isHydrated || !userId || (loading && !ready)) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoadingSpinner label="Loading dashboard..." />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden pb-24">
      <FloatingShapes />
      <div className="relative mx-auto max-w-6xl px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-4xl font-black text-white">
            Your <span className="gradient-text">Dashboard</span>
          </h1>
          <p className="mt-2 text-slate-400">Track progress, XP, and learning paths.</p>
        </motion.div>

        <div className="mb-10 grid gap-6 lg:grid-cols-3">
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <StatsWidget
              totalXP={stats.totalXP}
              pathsCount={stats.pathsCount || paths.length}
              badges={stats.badges}
            />
          </motion.div>
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <RecentActivity paths={paths} />
          </motion.div>
        </div>

        <motion.h2
          className="mb-6 text-xl font-bold text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Learning Paths
        </motion.h2>

        {paths.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-2xl border border-dashed border-slate-700 bg-slate-800/30 py-16 text-center"
          >
            <p className="mb-4 text-slate-400">No paths yet. Start your journey!</p>
            <Link href="/builder">
              <AnimatedButton>Create First Path</AnimatedButton>
            </Link>
          </motion.div>
        ) : (
          <motion.div
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            variants={staggerContainer}
            initial="hidden"
            animate="show"
          >
            <AnimatePresence mode="popLayout">
              {paths.map((path, i) => (
                <PathCard
                  key={path.id}
                  path={path}
                  index={i}
                  onDelete={handleDelete}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      <Link href="/builder">
        <motion.div
          className="fixed bottom-8 right-8 z-30"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", delay: 0.5 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <AnimatedButton
            pulse
            className="h-14 w-14 rounded-full p-0 shadow-2xl shadow-cyan-500/30 flex items-center justify-center text-2xl"
            aria-label="Create new path"
          >
            +
          </AnimatedButton>
        </motion.div>
      </Link>
    </div>
  );
}
