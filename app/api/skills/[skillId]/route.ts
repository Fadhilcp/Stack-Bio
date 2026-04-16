import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function DELETE(
    req: Request,
    { params }: { params: Promise<{ skillId: string }> }
) {
  
  const param = await params;
  try {
    const session = await auth();

    if (!session || !session.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const skillId = param.skillId;

    const skill = await db.skill.findUnique({
      where: { id: skillId },
    });

    if (!skill) {
      return NextResponse.json({ error: "Skill not found" }, { status: 404 });
    }

    if (skill.userId !== session.user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    await db.skill.delete({
      where: { id: skillId },
    });

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error("DELETE skill error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}