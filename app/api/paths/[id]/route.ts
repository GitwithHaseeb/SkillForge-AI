import { prisma } from "@/lib/prisma";
import { parseJson } from "@/lib/utils";
import type { LearningStep } from "@/types";
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId");

  if (!userId) {
    return NextResponse.json({ error: "userId required" }, { status: 400 });
  }

  const path = await prisma.learningPath.findFirst({
    where: { id: params.id, userId },
  });

  if (!path) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({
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
  });
}
