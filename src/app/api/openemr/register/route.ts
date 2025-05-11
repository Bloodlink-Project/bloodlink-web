import { constants, cookieNames } from "@/config";
import { cookies } from "next/headers";

export async function POST(req: Request) {
    const { emrBaseUrl, username, password } = await req.json();

    try {
        const response = await fetch(`${emrBaseUrl}/oauth2/default/registration`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                application_type: 'private',
                redirect_uris: ['https://bloodlinket.vercel.app'],
                post_logout_redirect_uris: ['https://bloodlinket.vercel.app'],
                initiate_login_uri: 'https://bloodlinket.vercel.app',
                client_name: 'Bloodlinket',
                token_endpoint_auth_method: 'client_secret_post',
                username,
                password,
                scope:
                    'openid api:oemr api:fhir api:port api:pofh user/Patient.read patient/Patient.read',
            }),
        });

        const data = await response.json();

        (await cookies()).set(
            cookieNames.emrSession,
            JSON.stringify({
                client_id: data.client_id,
                url: emrBaseUrl,
                username,
                password
            }),
            {
                httpOnly: true,
                maxAge: constants.accessTokenMaxAge,
            }
        )

        return new Response(JSON.stringify(data), {
            status: response.status,
            headers: { 'Content-Type': 'application/json' },
        });
    } catch (error: any) {
        console.error("EMR Registration failed:", error);
        return new Response(JSON.stringify({ error: error.message }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' },
        });
    }
}
