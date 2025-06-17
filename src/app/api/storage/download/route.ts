import { s3Client } from "@/lib/storage";
import { GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

export async function POST(request: Request) {
    try {
        const { key } = await request.json();

        if (!key) {
            return new Response(JSON.stringify({ error: "Missing file key" }), {
                status: 400,
                headers: { "Content-Type": "application/json" },
            });
        }

        const command = new GetObjectCommand({
            Bucket: process.env.S3_BUCKET_NAME!,
            Key: key,
        });

        const url = await getSignedUrl(s3Client, command, { expiresIn: 600 }); // 10 mins

        return new Response(JSON.stringify({ url }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });
    } catch (error) {
        console.error("Error generating download URL:", error);
        return new Response(JSON.stringify({ error: "Internal Server Error" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
        });
    }
}
