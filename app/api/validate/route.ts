import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { validateIdea } from "@/lib/gemini";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const { idea } = await req.json();

    if (!idea || typeof idea !== "string" || idea.trim().length < 10) {
      return NextResponse.json(
        { error: "Please provide a valid idea (at least 10 characters)." },
        { status: 400 }
      );
    }

    const report = await validateIdea(idea.trim());

    const session = await getServerSession();
    let userId: string | undefined;

    if (session?.user?.email) {
      const user = await prisma.user.findUnique({
        where: { email: session.user.email },
      });
      userId = user?.id;
    }

    const validation = await prisma.validation.create({
      data: {
        idea: idea.trim(),
        report,
        score: report.score,
        verdict: report.verdict,
        ...(userId ? { userId } : {}),
      },
    });

    return NextResponse.json({ id: validation.id, report });
  } catch (err) {
    console.error("Validate error:", err);
    return NextResponse.json(
      { error: "Failed to validate idea. Please try again." },
      { status: 500 }
    );
  }
}
