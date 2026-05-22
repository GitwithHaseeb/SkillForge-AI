"use client";

import { AnimatedButton } from "@/components/animations/AnimatedButton";
import { FloatingShapes } from "@/components/animations/FloatingShapes";
import { GlowCard } from "@/components/animations/GlowCard";
import { GoalInput } from "@/components/builder/GoalInput";
import { LevelSelector } from "@/components/builder/LevelSelector";
import { SkillSelector } from "@/components/builder/SkillSelector";
import { GearLoader } from "@/components/shared/LoadingSpinner";
import { staggerContainer, staggerItem } from "@/hooks/useAnimation";
import { useUser } from "@/hooks/useUser";
import type { LearningStep, SkillLevel } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const formSchema = z.object({
  skills: z.array(z.string()).min(1, "Select at least one skill"),
  level: z.enum(["Beginner", "Intermediate", "Advanced"]),
  goal: z.string().min(10, "Goal must be at least 10 characters"),
});

type FormData = z.infer<typeof formSchema>;

export default function BuilderPage() {
  const router = useRouter();
  const { ensureUser, isHydrated, userId } = useUser();
  const [skills, setSkills] = useState<string[]>([]);
  const [level, setLevel] = useState<SkillLevel>("Beginner");
  const [goal, setGoal] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    setValue,
    formState: { errors },
    trigger,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { skills: [], level: "Beginner", goal: "" },
  });

  const handleGenerate = async () => {
    setValue("skills", skills);
    setValue("level", level);
    setValue("goal", goal);
    const valid = await trigger();
    if (!valid) {
      setError(
        errors.skills?.message ||
          errors.goal?.message ||
          "Please fill in all fields"
      );
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const genRes = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ skills, level, goal }),
      });

      if (!genRes.ok) throw new Error("Generation failed");
      const generated = await genRes.json();

      const userId = ensureUser();
      const steps: LearningStep[] = generated.steps.map(
        (
          step: {
            title: string;
            description: string;
            duration: string;
            resources: string[];
          },
          i: number
        ) => ({
          id: `step_${i}_${Date.now()}`,
          ...step,
          completed: false,
        })
      );

      const saveRes = await fetch("/api/paths", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          title: generated.title,
          level,
          skills,
          steps,
        }),
      });

      if (!saveRes.ok) throw new Error("Save failed");
      const saved = await saveRes.json();
      router.push(`/path/${saved.id}`);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!isHydrated || !userId) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <GearLoader />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <FloatingShapes />
      <div className="relative mx-auto max-w-2xl px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 text-center"
        >
          <h1 className="text-4xl font-black text-white">
            Path <span className="gradient-text">Builder</span>
          </h1>
          <p className="mt-2 text-slate-400">
            Select skills, set your level, and let AI craft your journey.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="space-y-8"
        >
          <motion.div variants={staggerItem}>
            <GlowCard>
              <SkillSelector
                selected={skills}
                onChange={(s) => {
                  setSkills(s);
                  setValue("skills", s);
                }}
              />
            </GlowCard>
          </motion.div>

          <motion.div variants={staggerItem}>
            <GlowCard>
              <LevelSelector
                value={level}
                onChange={(l) => {
                  setLevel(l);
                  setValue("level", l);
                }}
              />
            </GlowCard>
          </motion.div>

          <motion.div variants={staggerItem}>
            <GlowCard>
              <GoalInput
                value={goal}
                onChange={(g) => {
                  setGoal(g);
                  setValue("goal", g);
                }}
                error={errors.goal?.message || (error && !loading ? error : undefined)}
              />
            </GlowCard>
          </motion.div>

          <motion.div variants={staggerItem} className="flex justify-center pt-4">
            {loading ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <GearLoader />
              </motion.div>
            ) : (
              <AnimatedButton
                pulse
                onClick={handleGenerate}
                className="w-full max-w-sm text-lg py-4"
                disabled={loading}
              >
                ✨ Generate Learning Path
              </AnimatedButton>
            )}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
