"use client";

import { FloatingShapes } from "@/components/animations/FloatingShapes";
import { GlowCard } from "@/components/animations/GlowCard";
import { PulseRing } from "@/components/animations/PulseRing";
import { SlideInView } from "@/components/animations/SlideInView";
import { AnimatedButton } from "@/components/animations/AnimatedButton";
import { staggerContainer, staggerItem } from "@/hooks/useAnimation";
import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

const TYPEWRITER_PHRASES = ["Master AI", "Learn Faster", "Level Up"];

const features = [
  {
    icon: "🎯",
    title: "Personalized Paths",
    desc: "AI-generated roadmaps tailored to your skills, level, and goals.",
  },
  {
    icon: "⚡",
    title: "Gamified Progress",
    desc: "Earn XP, unlock badges, and celebrate every milestone.",
  },
  {
    icon: "🔒",
    title: "100% Local",
    desc: "SQLite database and mock AI — no API keys required.",
  },
  {
    icon: "✨",
    title: "Animated UX",
    desc: "Every interaction powered by Framer Motion.",
  },
];

function Typewriter() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const phrase = TYPEWRITER_PHRASES[phraseIndex];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          if (text.length < phrase.length) {
            setText(phrase.slice(0, text.length + 1));
          } else {
            setTimeout(() => setDeleting(true), 1500);
          }
        } else {
          if (text.length > 0) {
            setText(text.slice(0, -1));
          } else {
            setDeleting(false);
            setPhraseIndex((i) => (i + 1) % TYPEWRITER_PHRASES.length);
          }
        }
      },
      deleting ? 50 : 100
    );
    return () => clearTimeout(timeout);
  }, [text, deleting, phraseIndex]);

  return (
    <motion.span
      className="gradient-text inline-block min-w-[200px]"
      key={text}
      initial={{ opacity: 0.8 }}
      animate={{ opacity: 1 }}
    >
      {text}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.5, repeat: Infinity }}
        className="text-cyan-400"
      >
        |
      </motion.span>
    </motion.span>
  );
}

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      <FloatingShapes />

      <section className="relative mx-auto max-w-6xl px-4 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
        >
          <motion.p
            className="mb-4 text-sm font-semibold uppercase tracking-widest text-cyan-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Personalized Learning Paths
          </motion.p>
          <h1 className="mb-6 text-5xl font-black tracking-tight text-white sm:text-7xl">
            <Typewriter />
          </h1>
          <motion.p
            className="mx-auto mb-10 max-w-2xl text-lg text-slate-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            SkillForge AI builds custom learning journeys with gamification,
            progress tracking, and stunning animations — all running locally.
          </motion.p>

          <motion.div
            className="flex flex-col items-center justify-center gap-6 sm:flex-row"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Link href="/builder">
              <AnimatedButton pulse className="text-lg px-8 py-4">
                Start Building →
              </AnimatedButton>
            </Link>
            <Link href="/dashboard">
              <AnimatedButton variant="secondary" className="text-lg px-8 py-4">
                View Dashboard
              </AnimatedButton>
            </Link>
          </motion.div>

          <motion.div
            className="mt-16 flex justify-center"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, type: "spring" }}
          >
            <PulseRing size={100} />
          </motion.div>
        </motion.div>
      </section>

      <section className="relative mx-auto max-w-6xl px-4 py-20">
        <SlideInView>
          <h2 className="mb-12 text-center text-3xl font-bold text-white">
            Why <span className="gradient-text">SkillForge AI</span>?
          </h2>
        </SlideInView>

        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          {features.map((feature, i) => (
            <SlideInView key={feature.title} delay={i * 0.1}>
              <motion.div variants={staggerItem}>
                <GlowCard className="h-full text-center">
                  <motion.span
                    className="mb-4 block text-4xl"
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    {feature.icon}
                  </motion.span>
                  <h3 className="mb-2 font-bold text-white">{feature.title}</h3>
                  <p className="text-sm text-slate-400">{feature.desc}</p>
                </GlowCard>
              </motion.div>
            </SlideInView>
          ))}
        </motion.div>
      </section>

      <motion.section
        className="mx-auto max-w-4xl px-4 py-16 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <GlowCard>
          <motion.h3
            className="mb-4 text-2xl font-bold text-white"
            whileInView={{ scale: [0.95, 1] }}
          >
            Ready to level up?
          </motion.h3>
          <p className="mb-6 text-slate-400">
            Create your first learning path in under a minute.
          </p>
          <Link href="/builder">
            <AnimatedButton pulse>Generate My Path</AnimatedButton>
          </Link>
        </GlowCard>
      </motion.section>
    </div>
  );
}
