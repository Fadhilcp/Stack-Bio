import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(req: NextRequest) {
    try {

        const session = await auth();

        if(!session || !session.user?.id){
            return new NextResponse("Unauthorized", { status: 401 });
        };

        const body = await req.json()

        const {
            name,
            bio,
            image,
            username,
            location, 
            company,
            website,
            title,
        } = body;

        const updatedUser = await db.user.update({
            where: { id: session.user.id },
            data: {
                name,
                bio,
                image,
                username,
                location,
                company,
                website,
                title,
            },
        });

        if(!updatedUser){
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }
        
        return NextResponse.json({ user: updatedUser }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: "Server Internal Issue" }, { status: 500 });
    }
}