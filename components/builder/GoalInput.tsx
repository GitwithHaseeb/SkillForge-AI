"use client";

import { motion } from "framer-motion";

const MAX_GOAL = 200;

interface GoalInputProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export function GoalInput({ value, onChange, error }: GoalInputProps) {
  const count = value.length;
  const nearLimit = count > MAX_GOAL * 0.85;

  return (
    <div className="space-y-3">
      <motion.label
        htmlFor="goal"
        className="block text-sm font-medium text-slate-300"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
      >
        Your learning goal
      </motion.label>
      <motion.div className="relative" animate={error ? { x: [0, -8, 8, -8, 8, 0] } : {}} transition={{ duration: 0.4 }}>
        <textarea
          id="goal"
          value={value}
          onChange={(e) => onChange(e.target.value.slice(0, MAX_GOAL))}
          placeholder="e.g. Build a full-stack app with React and deploy to AWS..."
          rows={4}
          className="w-full resize-none rounded-xl border border-slate-700 bg-slate-800/60 px-4 py-3 text-white placeholder-slate-500 backdrop-blur-sm transition-colors focus:border-cyan-500/50 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:scale-[1.01]"
        />
        <motion.span
          className={`absolute bottom-3 right-3 text-xs font-mono ${
            nearLimit ? "text-amber-400" : "text-slate-500"
          }`}
          animate={nearLimit ? { scale: [1, 1.1, 1] } : {}}
          transition={{ repeat: nearLimit ? Infinity : 0, duration: 1 }}
        >
          {count}/{MAX_GOAL}
        </motion.span>
      </motion.div>
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm text-red-400"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}
