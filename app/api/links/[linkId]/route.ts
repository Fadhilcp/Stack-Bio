import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function PATCH(
    req: Request,
    { params }: { params: Promise<{ linkId: string }> }
) {
    const session = await auth();
    if (!session?.user?.id) return new Response("Unauthorized", { status: 401 });

    const body = await req.json();

    const param = await params;

    const updated = await db.link.updateMany({
        where: {
            id: param.linkId,
            userId: session.user.id,
        },
        data: {
            title: body.title,
            url: body.url,
            icon: body.icon,
            order: body.order,
        },
    });

    if (updated.count === 0) {
        return new Response("Not found", { status: 404 });
    }

    const link = await db.link.findUnique({
        where: { id: param.linkId },
    });

    return Response.json(link);
}

export async function DELETE(
    req: Request,
    { params }: { params: Promise<{ linkId: string }> }
) {
    const session = await auth();
    if (!session?.user?.id) return new Response("Unauthorized", { status: 401 });

    const param = await params;

    const result = await db.link.deleteMany({
        where: {
            id: param.linkId,
            userId: session.user.id,
        },
    });

    if (result.count === 0) {
        return new Response("Not found", { status: 404 });
    }

    return NextResponse.json({ success: true }, { status: 200 });
}