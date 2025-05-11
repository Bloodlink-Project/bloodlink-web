import { constants, cookieNames } from "@/config";
import { cookies } from "next/headers";

export async function POST(req: Request) {
    const session = (await cookies()).get(cookieNames.emrSession)?.value;

    const { emrBaseUrl: emrBaseUrlFromRequest, client_id: clientIdFromRequest, username: usernameFromRequest, password: passwordFromRequest } = await req.json();

    const emrBaseUrl = emrBaseUrlFromRequest || (session ? JSON.parse(session).url : null);
    const client_id = clientIdFromRequest || (session ? JSON.parse(session).client_id : null);
    const username = usernameFromRequest || (session ? JSON.parse(session).username : null);
    const password = passwordFromRequest || (session ? JSON.parse(session).password : null);

    try {
        const params = new URLSearchParams();
        params.append('client_id', client_id);
        params.append('username', username);
        params.append('password', password);
        params.append('grant_type', 'password');
        params.append('scope', 'openid api:oemr api:fhir api:port api:pofh user/Patient.read');
        params.append('user_role', 'users');

        const response = await fetch(`${emrBaseUrl}/oauth2/default/token`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: params.toString(),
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

        const emrSession = JSON.stringify({
            client_id,
            url: emrBaseUrl,
            username,
            password,
            access_token: data.access_token,
            refresh_token: data.refresh_token,
        });

        (await cookies()).set(cookieNames.emrSession, emrSession, {
            httpOnly: true,
            maxAge: constants.accessTokenMaxAge,
        });


        return new Response(JSON.stringify(data), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
        });
    } catch (error: any) {
        console.error('Error occurred during API call:', error); // Log the error for debugging
        return new Response(JSON.stringify({ error: 'Internal server error', details: error.message }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' },
        });
    }
}
