"use client";

import { AnimatedButton } from "@/components/animations/AnimatedButton";
import { ConfettiEffect } from "@/components/animations/ConfettiEffect";
import { FloatingShapes } from "@/components/animations/FloatingShapes";
import { GlowCard } from "@/components/animations/GlowCard";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { useUser } from "@/hooks/useUser";
import type { LearningPath, LearningStep } from "@/types";
import { motion } from "framer-motion";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

export default function PathDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const { userId, ensureUser, isHydrated } = useUser();
  const [path, setPath] = useState<LearningPath | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [xpPopup, setXpPopup] = useState(0);
  const [shakeProgress, setShakeProgress] = useState(false);

  const fetchPath = useCallback(async (uid: string) => {
    const res = await fetch(`/api/paths/${id}?userId=${uid}`);
    if (res.ok) setPath(await res.json());
    setLoading(false);
  }, [id]);

  useEffect(() => {
    if (!isHydrated || !userId) return;
    fetchPath(userId);
  }, [isHydrated, userId, fetchPath]);

  const toggleStep = async (stepId: string) => {
    if (!path || saving) return;
    const uid = userId || ensureUser();

    const newSteps: LearningStep[] = path.steps.map((s) =>
      s.id === stepId ? { ...s, completed: !s.completed } : s
    );

    setPath({ ...path, steps: newSteps });
    setSaving(true);
    setShakeProgress(true);
    setTimeout(() => setShakeProgress(false), 500);

    try {
      const res = await fetch("/api/progress", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pathId: id, userId: uid, steps: newSteps }),
      });

      if (res.ok) {
        const data = await res.json();
        setPath((prev) =>
          prev
            ? {
                ...prev,
                steps: data.path.steps,
                progress: data.path.progress,
                xp: data.path.xp,
              }
            : null
        );

        if (data.xpGain > 0) {
          setXpPopup(data.xpGain);
          setConfetti(true);
          setTimeout(() => setConfetti(false), 100);
        }

        if (data.completedAll) {
          setConfetti(true);
          setTimeout(() => setConfetti(false), 100);
        }
      }
    } finally {
      setSaving(false);
    }
  };

  if (!isHydrated || !userId || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoadingSpinner label="Loading path..." />
      </div>
    );
  }

  if (!path) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <p className="text-slate-400">Path not found.</p>
        <Link href="/dashboard">
          <AnimatedButton variant="secondary">Back to Dashboard</AnimatedButton>
        </Link>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden pb-16">
      <FloatingShapes />
      <ConfettiEffect trigger={confetti} xp={xpPopup} onComplete={() => setXpPopup(0)} />

      <div className="relative mx-auto max-w-3xl px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link href="/dashboard">
            <motion.span
              className="mb-4 inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300"
              whileHover={{ x: -4 }}
            >
              ← Back to Dashboard
            </motion.span>
          </Link>
          <h1 className="text-3xl font-black text-white">{path.title}</h1>
          <p className="mt-1 text-slate-500 capitalize">{path.level} · {path.skills.join(", ")}</p>
        </motion.div>

        <motion.div
          className="mb-10"
          animate={
            shakeProgress
              ? { x: [0, -4, 4, -4, 4, 0], boxShadow: "0 0 30px rgba(34, 211, 238, 0.3)" }
              : {}
          }
          transition={{ duration: 0.4 }}
        >
          <GlowCard>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-slate-400">Overall Progress</span>
              <motion.span
                key={path.progress}
                initial={{ scale: 1.3, color: "#22d3ee" }}
                animate={{ scale: 1, color: "#e2e8f0" }}
                className="font-bold"
              >
                {path.progress}%
              </motion.span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-slate-700">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-purple-500"
                animate={{ width: `${path.progress}%` }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
              />
            </div>
            <p className="mt-2 text-right text-xs text-purple-400">{path.xp} XP earned</p>
          </GlowCard>
        </motion.div>

        <motion.ol
          className="relative space-y-0"
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.12 } },
          }}
        >
          <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-gradient-to-b from-cyan-500/50 to-purple-500/30" />

          {path.steps.map((step, index) => (
            <motion.li
              key={step.id}
              variants={{
                hidden: { opacity: 0, x: -30 },
                show: { opacity: 1, x: 0 },
              }}
              className="relative pl-16 pb-8"
            >
              <motion.button
                type="button"
                onClick={() => toggleStep(step.id)}
                disabled={saving}
                className="absolute left-3 top-1 z-10 flex h-7 w-7 items-center justify-center rounded-full border-2 border-cyan-500/50 bg-slate-900"
                whileTap={{ scale: 0.85 }}
                animate={
                  step.completed
                    ? { scale: [1, 1.3, 1], backgroundColor: "#22d3ee" }
                    : { scale: 1 }
                }
                transition={{ type: "spring", stiffness: 500, damping: 15 }}
              >
                {step.completed && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-slate-900 text-sm font-bold"
                  >
                    ✓
                  </motion.span>
                )}
              </motion.button>

              <GlowCard
                className={step.completed ? "opacity-70 border-cyan-500/20" : ""}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-mono text-slate-500">
                      Step {index + 1}
                    </span>
                    <h3
                      className={`mt-1 font-bold ${
                        step.completed ? "text-slate-400 line-through" : "text-white"
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-400">{step.description}</p>
                    <motion.p
                      className="mt-2 text-xs text-cyan-400/80"
                      whileHover={{ scale: 1.02 }}
                    >
                      ⏱ {step.duration}
                    </motion.p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {step.resources.map((r) => (
                        <motion.span
                          key={r}
                          whileHover={{ scale: 1.05, y: -2 }}
                          className="rounded-md bg-slate-700/50 px-2 py-1 text-xs text-purple-300"
                        >
                          📚 {r}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </GlowCard>
            </motion.li>
          ))}
        </motion.ol>

        {path.progress === 100 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 text-center"
          >
            <GlowCard className="border-cyan-500/40">
              <motion.h2
                className="text-2xl font-bold gradient-text"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                🎉 Path Complete!
              </motion.h2>
              <p className="mt-2 text-slate-400">Amazing work — you&apos;ve mastered this path!</p>
            </GlowCard>
          </motion.div>
        )}
      </div>
    </div>
  );
}
