import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const session = await auth();
        if (!session?.user?.id) return new NextResponse("Unauthorized", { status: 401 });

        const skills = await db.skill.findMany({
            where: { userId: session.user.id },
        });

        return NextResponse.json(skills, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: "Server internal issue"}, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();

        await db.skill.create({
            data: {
            name: body.name,
            category: body.category,
            order: body.order,
            userId: session.user.id,
            },
        });

        return NextResponse.json({ ok: true }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: "Internal server issue" }, { status: 500 });
    }
}