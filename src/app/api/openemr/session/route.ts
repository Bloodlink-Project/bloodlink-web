import { constants, cookieNames } from "@/config";
import { cookies } from "next/headers";

export async function GET() {
    const session = (await cookies()).get(cookieNames.emrSession)?.value;

    const emrBaseUrl = (session ? JSON.parse(session).url : null);
    const accessToken = session ? JSON.parse(session).access_token : null;

    if (!emrBaseUrl) {
        return new Response(JSON.stringify({ error: 'Missing required parameters' }), {
            status: 400,
            headers: { 'Content-Type': 'application/json' },
        });
    }

    if (!accessToken) {
        return new Response(JSON.stringify({ error: 'Access token is missing' }), {
            status: 401,
            headers: { 'Content-Type': 'application/json' },
        });
    }

    try {
        const response = await fetch(`${emrBaseUrl}/apis/default/fhir/Patient`, {
            headers: { Authorization: `Bearer ${accessToken}` },
        });

        // Check if the response status is successful
        if (!response.ok) {
            const errorData = await response.json();
            console.error('OAuth error:', errorData);
            return new Response(JSON.stringify({ error: 'OAuth request failed', details: errorData }), {
                status: response.status,
                headers: { 'Content-Type': 'application/json' },
            });
        }

        return new Response(JSON.stringify({
            url: emrBaseUrl,
            access_token: accessToken,
        }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
        });
    } catch (error: any) {
        console.error('Error occurred during API call:', error);
        return new Response(JSON.stringify({ error: 'Internal server error', details: error.message }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' },
        });
    }
}



export async function POST(req: Request) {
    const { url, access_token, refresh_token } = await req.json();

    try {
        const emrSession = JSON.stringify({
            url,
            access_token,
            refresh_token,
        });

        (await cookies()).set(cookieNames.emrSession, emrSession, {
            httpOnly: true,
            maxAge: constants.accessTokenMaxAge,
        });

        return new Response();
    } catch (error: any) {
        console.error("EMR Registration failed:", error);
        return new Response(JSON.stringify({ error: error.message }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' },
        });
    }
}
