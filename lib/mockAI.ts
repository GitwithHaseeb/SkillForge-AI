import type { GeneratedPath } from "@/types";

const PATH_TEMPLATES: Record<string, GeneratedPath> = {
  react: {
    title: "React Mastery",
    steps: [
      {
        title: "JSX & Components",
        description: "Learn JSX syntax, functional components, and props.",
        duration: "3 days",
        resources: ["React Docs", "freeCodeCamp React"],
      },
      {
        title: "State & Hooks",
        description: "Master useState, useEffect, and custom hooks.",
        duration: "4 days",
        resources: ["React Hooks Guide", "useHooks.dev"],
      },
      {
        title: "Routing & Navigation",
        description: "Implement client-side routing with React Router.",
        duration: "2 days",
        resources: ["React Router Docs"],
      },
      {
        title: "Context & Redux",
        description: "Manage global state with Context API and Redux Toolkit.",
        duration: "5 days",
        resources: ["Redux Toolkit", "React Context"],
      },
      {
        title: "Performance Optimization",
        description: "Use memo, useMemo, useCallback, and lazy loading.",
        duration: "3 days",
        resources: ["React Performance Docs"],
      },
      {
        title: "Advanced Patterns",
        description: "Compound components, render props, and HOCs.",
        duration: "4 days",
        resources: ["Patterns.dev", "Kent C. Dodds Blog"],
      },
    ],
  },
  python: {
    title: "ML Fundamentals",
    steps: [
      {
        title: "Python Basics",
        description: "Variables, loops, functions, and data structures.",
        duration: "4 days",
        resources: ["Python.org Tutorial", "Real Python"],
      },
      {
        title: "NumPy Essentials",
        description: "Arrays, broadcasting, and linear algebra operations.",
        duration: "3 days",
        resources: ["NumPy Docs", "DataCamp NumPy"],
      },
      {
        title: "Pandas for Data",
        description: "DataFrames, cleaning, and exploratory analysis.",
        duration: "4 days",
        resources: ["Pandas Docs", "Kaggle Learn"],
      },
      {
        title: "scikit-learn Intro",
        description: "Classification, regression, and model evaluation.",
        duration: "5 days",
        resources: ["scikit-learn Docs", "Hands-On ML Book"],
      },
      {
        title: "Model Deployment",
        description: "Save models, build APIs, and deploy locally.",
        duration: "3 days",
        resources: ["FastAPI Docs", "MLflow"],
      },
    ],
  },
  cloud: {
    title: "Cloud Computing",
    steps: [
      {
        title: "Cloud Fundamentals",
        description: "IaaS, PaaS, SaaS models and AWS core services.",
        duration: "3 days",
        resources: ["AWS Cloud Practitioner", "A Cloud Guru"],
      },
      {
        title: "EC2 & VPC",
        description: "Launch instances, security groups, and networking.",
        duration: "4 days",
        resources: ["AWS EC2 Docs"],
      },
      {
        title: "Docker Containers",
        description: "Build images, Docker Compose, and container basics.",
        duration: "4 days",
        resources: ["Docker Docs", "Play with Docker"],
      },
      {
        title: "Kubernetes Basics",
        description: "Pods, deployments, services, and kubectl.",
        duration: "5 days",
        resources: ["Kubernetes.io", "KillerCoda K8s"],
      },
      {
        title: "CI/CD Pipelines",
        description: "Automate builds and deployments with GitHub Actions.",
        duration: "3 days",
        resources: ["GitHub Actions Docs"],
      },
      {
        title: "Monitoring & Logs",
        description: "CloudWatch, Prometheus, and observability patterns.",
        duration: "3 days",
        resources: ["AWS CloudWatch", "Grafana Labs"],
      },
      {
        title: "Serverless Architecture",
        description: "Lambda functions, API Gateway, and event-driven design.",
        duration: "4 days",
        resources: ["AWS Lambda Docs"],
      },
    ],
  },
  ai: {
    title: "AI Engineering Path",
    steps: [
      {
        title: "AI Foundations",
        description: "History of AI, ML vs DL, and key terminology.",
        duration: "2 days",
        resources: ["Andrew Ng AI For Everyone"],
      },
      {
        title: "Neural Networks",
        description: "Perceptrons, backpropagation, and activation functions.",
        duration: "5 days",
        resources: ["3Blue1Brown Neural Nets", "Deep Learning Book Ch.1-3"],
      },
      {
        title: "Transformers & LLMs",
        description: "Attention mechanisms, GPT architecture, and fine-tuning.",
        duration: "6 days",
        resources: ["Hugging Face Course", "Illustrated Transformer"],
      },
      {
        title: "Prompt Engineering",
        description: "Chain-of-thought, few-shot, and system prompts.",
        duration: "3 days",
        resources: ["OpenAI Prompt Guide", "Learn Prompting"],
      },
      {
        title: "RAG Systems",
        description: "Embeddings, vector DBs, and retrieval-augmented generation.",
        duration: "4 days",
        resources: ["LangChain Docs", "Pinecone Learn"],
      },
      {
        title: "AI App Development",
        description: "Build chatbots and agents with local mock APIs.",
        duration: "5 days",
        resources: ["Vercel AI SDK", "SkillForge AI Docs"],
      },
    ],
  },
  blockchain: {
    title: "Blockchain Developer",
    steps: [
      {
        title: "Crypto Basics",
        description: "Hashing, public-key crypto, and distributed ledgers.",
        duration: "3 days",
        resources: ["Bitcoin Whitepaper", "Cryptozombies"],
      },
      {
        title: "Ethereum & Solidity",
        description: "Smart contracts, EVM, and Solidity syntax.",
        duration: "5 days",
        resources: ["Solidity Docs", "Ethereum.org"],
      },
      {
        title: "DeFi Concepts",
        description: "DEXs, liquidity pools, and yield farming basics.",
        duration: "4 days",
        resources: ["DeFi Llama", "Uniswap Docs"],
      },
      {
        title: "Web3 Integration",
        description: "Connect wallets, read contracts with ethers.js.",
        duration: "4 days",
        resources: ["ethers.js Docs", "wagmi"],
      },
      {
        title: "Security Auditing",
        description: "Common vulnerabilities and best practices.",
        duration: "3 days",
        resources: ["Consensys Best Practices", "Slither"],
      },
    ],
  },
};

const SKILL_KEY_MAP: Record<string, string> = {
  React: "react",
  Python: "python",
  AI: "ai",
  Cloud: "cloud",
  Blockchain: "blockchain",
};

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function customizeTitle(
  template: GeneratedPath,
  skills: string[],
  level: string,
  goal: string
): string {
  if (goal.trim().length > 10) {
    return goal.slice(0, 60) + (goal.length > 60 ? "…" : "");
  }
  const skillPart = skills.slice(0, 2).join(" + ");
  return `${skillPart || template.title} — ${level}`;
}

function mergeSteps(
  primary: GeneratedPath,
  skills: string[],
  level: string,
  goal: string
): GeneratedPath {
  const title = customizeTitle(primary, skills, level, goal);
  const levelMultiplier =
    level === "Advanced" ? 1.2 : level === "Beginner" ? 0.8 : 1;

  const steps = primary.steps.map((step, i) => ({
    ...step,
    description:
      i === 0 && goal.trim()
        ? `${step.description} Goal: ${goal.slice(0, 120)}`
        : step.description,
    duration:
      level === "Advanced"
        ? step.duration.replace(/(\d+)/, (_, n) =>
            String(Math.max(1, Math.round(Number(n) * levelMultiplier)))
          )
        : step.duration,
  }));

  return { title, steps };
}

export async function generateLearningPath(
  skills: string[],
  level: string,
  goal: string
): Promise<GeneratedPath> {
  await delay(800 + Math.random() * 700);

  const primaryKey =
    skills.map((s) => SKILL_KEY_MAP[s]).find(Boolean) ?? "react";
  const template = PATH_TEMPLATES[primaryKey] ?? PATH_TEMPLATES.react;

  if (skills.length > 1) {
    const secondaryKeys = skills
      .map((s) => SKILL_KEY_MAP[s])
      .filter((k) => k && k !== primaryKey)
      .slice(0, 1);

    if (secondaryKeys.length > 0) {
      const secondary = PATH_TEMPLATES[secondaryKeys[0]];
      const mergedSteps = [
        ...template.steps.slice(0, 4),
        ...secondary.steps.slice(0, 2),
      ].slice(0, 7);
      return mergeSteps(
        { title: template.title, steps: mergedSteps },
        skills,
        level,
        goal
      );
    }
  }

  return mergeSteps(template, skills, level, goal);
}
