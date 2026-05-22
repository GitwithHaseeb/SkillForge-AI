import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateUserId(): string {
  return `user_${Math.random().toString(36).slice(2, 11)}`;
}

export function parseJson<T>(value: string, fallback: T): T {
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

export function calculateProgress(steps: { completed: boolean }[]): number {
  if (steps.length === 0) return 0;
  const completed = steps.filter((s) => s.completed).length;
  return Math.round((completed / steps.length) * 100);
}

export function xpForStep(level: string): number {
  const base = { Beginner: 10, Intermediate: 20, Advanced: 30 };
  return base[level as keyof typeof base] ?? 15;
}
