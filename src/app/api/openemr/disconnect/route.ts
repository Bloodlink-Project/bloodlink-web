import { cookies } from "next/headers"
import { cookieNames } from "@/config"

export async function POST() {
    (await cookies()).delete(cookieNames.emrSession)

    return new Response(JSON.stringify({ message: 'EMR session cleared' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
    })
}