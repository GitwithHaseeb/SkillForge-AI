export type SkillLevel = "Beginner" | "Intermediate" | "Advanced";

export interface LearningStep {
  id: string;
  title: string;
  description: string;
  duration: string;
  resources: string[];
  completed: boolean;
}

export interface GeneratedPath {
  title: string;
  steps: Omit<LearningStep, "id" | "completed">[];
}

export interface LearningPath {
  id: string;
  userId: string;
  title: string;
  level: string;
  skills: string[];
  steps: LearningStep[];
  progress: number;
  xp: number;
  createdAt: string;
  updatedAt: string;
}

export interface UserProgress {
  userId: string;
  totalXP: number;
  pathsCount: number;
  badges: string[];
}

export interface GenerateRequest {
  skills: string[];
  level: string;
  goal: string;
}

export interface LocalUserState {
  userId: string;
  displayName: string;
}
