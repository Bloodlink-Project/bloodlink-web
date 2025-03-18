'use server';

import { cookieNames } from '@/config';
import { cookies } from 'next/headers';

export async function GET() {
    return Response.json({
        token: (await cookies()).get(cookieNames.accessToken)?.value,
    });
}
