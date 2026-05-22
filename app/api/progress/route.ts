import { prisma } from "@/lib/prisma";
import { parseJson, calculateProgress, xpForStep } from "@/lib/utils";
import type { LearningStep } from "@/types";
import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  pathId: z.string(),
  userId: z.string(),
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

function awardBadge(totalXP: number, badges: string[]): string[] {
  const newBadges = [...badges];
  if (totalXP >= 100 && !newBadges.includes("Rising Star")) newBadges.push("Rising Star");
  if (totalXP >= 300 && !newBadges.includes("Path Pioneer")) newBadges.push("Path Pioneer");
  if (totalXP >= 500 && !newBadges.includes("Skill Master")) newBadges.push("Skill Master");
  return newBadges;
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const { pathId, userId, steps } = parsed.data;

    const existing = await prisma.learningPath.findFirst({
      where: { id: pathId, userId },
    });

    if (!existing) {
      return NextResponse.json({ error: "Path not found" }, { status: 404 });
    }

    const oldSteps = parseJson<LearningStep[]>(existing.steps, []);
    const progress = calculateProgress(steps);

    let xpGain = 0;
    steps.forEach((step, i) => {
      const wasCompleted = oldSteps[i]?.completed ?? false;
      if (step.completed && !wasCompleted) {
        xpGain += xpForStep(existing.level);
      }
    });

    const newXp = existing.xp + xpGain;

    const path = await prisma.learningPath.update({
      where: { id: pathId },
      data: {
        steps: JSON.stringify(steps),
        progress,
        xp: newXp,
      },
    });

    let totalXP = 0;
    let badges: string[] = [];
    const userProgress = await prisma.userProgress.findUnique({ where: { userId } });

    if (userProgress) {
      totalXP = userProgress.totalXP + xpGain;
      badges = parseJson<string[]>(userProgress.badges, []);
      badges = awardBadge(totalXP, badges);
      await prisma.userProgress.update({
        where: { userId },
        data: { totalXP, badges: JSON.stringify(badges) },
      });
    } else if (xpGain > 0) {
      totalXP = xpGain;
      badges = awardBadge(totalXP, []);
      await prisma.userProgress.create({
        data: {
          userId,
          totalXP,
          pathsCount: 1,
          badges: JSON.stringify(badges),
        },
      });
    }

    const completedAll = progress === 100;
    if (completedAll && !badges.includes("Path Completer")) {
      badges = [...badges, "Path Completer"];
      await prisma.userProgress.updateMany({
        where: { userId },
        data: { badges: JSON.stringify(badges) },
      });
    }

    return NextResponse.json({
      path: {
        id: path.id,
        progress: path.progress,
        xp: path.xp,
        steps: parseJson(path.steps, []),
      },
      xpGain,
      totalXP,
      badges,
      completedAll,
    });
  } catch (error) {
    console.error("Progress error:", error);
    return NextResponse.json({ error: "Failed to update progress" }, { status: 500 });
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId");

  if (!userId) {
    return NextResponse.json({ error: "userId required" }, { status: 400 });
  }

  const progress = await prisma.userProgress.findUnique({ where: { userId } });

  if (!progress) {
    return NextResponse.json({
      userId,
      totalXP: 0,
      pathsCount: 0,
      badges: [],
    });
  }

  return NextResponse.json({
    userId: progress.userId,
    totalXP: progress.totalXP,
    pathsCount: progress.pathsCount,
    badges: parseJson<string[]>(progress.badges, []),
  });
}
