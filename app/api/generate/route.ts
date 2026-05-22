import { generateLearningPath } from "@/lib/mockAI";
import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  skills: z.array(z.string()).min(1),
  level: z.enum(["Beginner", "Intermediate", "Advanced"]),
  goal: z.string().min(3),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { skills, level, goal } = parsed.data;
    const result = await generateLearningPath(skills, level, goal);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Generate error:", error);
    return NextResponse.json({ error: "Failed to generate path" }, { status: 500 });
  }
}
