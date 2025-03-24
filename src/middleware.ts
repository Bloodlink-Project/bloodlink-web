import {
    //  constants, 
    cookieNames, headerNames
} from '@/config';
import { NextRequest, NextResponse } from 'next/server';

import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export const intlMiddleware = createMiddleware(routing);

const protectedRoutePrefixes = ['/bloodbank', '/hospital'];

export const refreshTokenMiddleware = async (
    req: NextRequest,
    res: NextResponse
): Promise<NextResponse> => {
    const cookies = req.cookies;
    const accessToken = cookies.get(cookieNames.accessToken)?.value;

    if (!accessToken) {
        if (protectedRoutePrefixes.some(route => req.nextUrl.pathname.startsWith(route))) {
            return NextResponse.redirect(new URL('/auth/login', req.url))
        }

        try {
            if (accessToken) {
                res.headers.set(headerNames.accessToken, accessToken);
            }

            return res;

        } catch (error) {
            console.error('Error refreshing token:', error);
        }
    }

    if (accessToken) {
        res.headers.set(headerNames.accessToken, accessToken);
    }

    return res;
};

export async function middleware(req: NextRequest) {
    const intlResponse = intlMiddleware(req);
    const response = await refreshTokenMiddleware(req, intlResponse);
    return response;
}

export const config = {
    matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)'
};
