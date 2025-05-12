import { cookieNames } from "@/config";
import { cookies } from "next/headers";

export async function GET() {
    const session = (await cookies()).get(cookieNames.emrSession)?.value;

    const emrBaseUrl = (session ? JSON.parse(session).url : null);
    const client_id = (session ? JSON.parse(session).client_id : null);
    const username = (session ? JSON.parse(session).username : null);
    const password = (session ? JSON.parse(session).password : null);
    const accessToken = session ? JSON.parse(session).access_token : null;

    if (!emrBaseUrl || !client_id || !username || !password) {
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

        const data = await response.json();

        return new Response(JSON.stringify(data), {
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
