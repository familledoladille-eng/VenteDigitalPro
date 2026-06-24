import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { userProgress } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    const allProgress = await db.select().from(userProgress);
    return NextResponse.json(allProgress);
  } catch {
    return NextResponse.json({ error: "Failed to fetch progress" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { lessonId, completed, notes, bookmarked, quizScore } = body;

    if (!lessonId) {
      return NextResponse.json({ error: "lessonId is required" }, { status: 400 });
    }

    const existing = await db.select().from(userProgress).where(eq(userProgress.lessonId, lessonId));

    if (existing.length > 0) {
      await db.update(userProgress)
        .set({
          completed: completed ?? existing[0].completed,
          notes: notes ?? existing[0].notes,
          bookmarked: bookmarked ?? existing[0].bookmarked,
          quizScore: quizScore ?? existing[0].quizScore,
          updatedAt: new Date(),
        })
        .where(eq(userProgress.lessonId, lessonId));
    } else {
      await db.insert(userProgress).values({
        lessonId,
        completed: completed ?? false,
        notes: notes ?? "",
        bookmarked: bookmarked ?? false,
        quizScore: quizScore ?? null,
      });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to save progress" }, { status: 500 });
  }
}
