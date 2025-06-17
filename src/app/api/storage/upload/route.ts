import { s3Client } from "@/lib/storage";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { randomUUID } from "crypto";
import path from "path";

function sanitizeFilename(name: string) {
    return name.toLowerCase().replace(/[^a-z0-9]/gi, "-").substring(0, 30);
}


export async function POST(request: Request) {
    try {
        const { fileName, contentType } = await request.json();

        const extension = path.extname(fileName);
        const baseName = path.basename(fileName, extension);
        const safeBaseName = sanitizeFilename(baseName);

        const uniqueName = `${safeBaseName}-${randomUUID()}${extension}`;

        const command = new PutObjectCommand({
            Bucket: process.env.S3_BUCKET_NAME!,
            Key: uniqueName,
            ContentType: contentType,
        });

        const url = await getSignedUrl(s3Client, command, { expiresIn: 600 });

        return new Response(JSON.stringify({ url, contentType, key: uniqueName, originalFileName: fileName }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });
    } catch (error) {
        console.error("Signed URL generation failed:", error);
        return new Response(JSON.stringify({ error: "Internal Server Error" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
        });
    }
}
