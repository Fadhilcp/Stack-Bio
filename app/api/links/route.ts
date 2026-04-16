import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) return new Response("Unauthorized", { status: 401 });

        const body = await req.json();

        const link = await db.link.create({
            data: {
                title: body.title,
                url: body.url,
                icon: body.icon ?? "",
                order: body.order ?? 0,
                userId: session.user.id,
            },
        });

        return NextResponse.json(link, { status: 201 });
    } catch (error) {
        console.error("Create Link error", error);
        return NextResponse.json({ error: 'Internal server issue' }, { status: 500 });
    }
}