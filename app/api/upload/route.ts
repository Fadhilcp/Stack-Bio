import cloudinary from "@/lib/cloudinary";
import { NextResponse } from "next/server";


export async function POST(req: NextResponse){

    const formData = await req.formData();
    const file = formData.get("file") as File;

    if(!file){
        return NextResponse.json({ error: "No file" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    try {
        const uploadResponse = await new Promise((resolve, reject) => {

            cloudinary.uploader.upload_stream({ folder: "stackbio" }, (error, result) => {
                if(error) reject(error);
                else resolve(result);
            })
            .end(buffer);
        });

        return NextResponse.json(uploadResponse)
    } catch (error) {
        return NextResponse.json({ error: "Upload failed" }, { status: 500 });
    }
}