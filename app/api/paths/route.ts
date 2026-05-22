import { prisma } from "@/lib/prisma";
import { parseJson, calculateProgress } from "@/lib/utils";
import type { LearningStep } from "@/types";
import { NextResponse } from "next/server";
import { z } from "zod";

function serializePath(path: {
  id: string;
  userId: string;
  title: string;
  level: string;
  skills: string;
  steps: string;
  progress: number;
  xp: number;
  createdAt: Date;
  updatedAt: Date;
}) {
  return {
    id: path.id,
    userId: path.userId,
    title: path.title,
    level: path.level,
    skills: parseJson<string[]>(path.skills, []),
    steps: parseJson<LearningStep[]>(path.steps, []),
    progress: path.progress,
    xp: path.xp,
    createdAt: path.createdAt.toISOString(),
    updatedAt: path.updatedAt.toISOString(),
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId");

  if (!userId) {
    return NextResponse.json({ error: "userId required" }, { status: 400 });
  }

  const paths = await prisma.learningPath.findMany({
    where: { userId },
    orderBy: { updatedAt: "desc" },
  });

  return NextResponse.json(paths.map(serializePath));
}

const createSchema = z.object({
  userId: z.string(),
  title: z.string(),
  level: z.string(),
  skills: z.array(z.string()),
  steps: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      description: z.string(),
      duration: z.string(),
      resources: z.array(z.string()),
      completed: z.boolean(),
    })
  ),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = createSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const { userId, title, level, skills, steps } = parsed.data;
    const progress = calculateProgress(steps);

    const path = await prisma.learningPath.create({
      data: {
        userId,
        title,
        level,
        skills: JSON.stringify(skills),
        steps: JSON.stringify(steps),
        progress,
        xp: 0,
      },
    });

    const existing = await prisma.userProgress.findUnique({ where: { userId } });
    if (existing) {
      await prisma.userProgress.update({
        where: { userId },
        data: { pathsCount: existing.pathsCount + 1 },
      });
    } else {
      await prisma.userProgress.create({
        data: {
          userId,
          totalXP: 0,
          pathsCount: 1,
          badges: JSON.stringify([]),
        },
      });
    }

    return NextResponse.json(serializePath(path), { status: 201 });
  } catch (error) {
    console.error("Create path error:", error);
    return NextResponse.json({ error: "Failed to save path" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const userId = searchParams.get("userId");

  if (!id || !userId) {
    return NextResponse.json({ error: "id and userId required" }, { status: 400 });
  }

  const path = await prisma.learningPath.findFirst({ where: { id, userId } });
  if (!path) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  await prisma.learningPath.delete({ where: { id } });

  const count = await prisma.learningPath.count({ where: { userId } });
  await prisma.userProgress.updateMany({
    where: { userId },
    data: { pathsCount: count },
  });

  return NextResponse.json({ success: true });
}
