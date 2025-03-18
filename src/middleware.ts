import { constants, cookieNames, headerNames } from '@/config';
import { NextRequest, NextResponse } from 'next/server';

const protectedRoutePrefixes = ['/bloodbank', '/hospital'];

export const refreshTokenMiddleware = async (
    req: NextRequest
): Promise<NextResponse> => {
    const cookies = req.cookies;
    const accessToken = cookies.get(cookieNames.accessToken)?.value;
    const refreshToken = cookies.get(cookieNames.refreshToken)?.value;

    if (!accessToken) {
        if (protectedRoutePrefixes.some(route => req.nextUrl.pathname.startsWith(route))) {
            return NextResponse.redirect(new URL('/auth/login', req.url))
        }

        try {
            const apiResponse = await fetch(`${constants.apiBaseUrl}/auth/refresh`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ refreshToken }),
            });

            if (apiResponse.ok) {
                const { accessToken } = await apiResponse.json();

                const newResponse = NextResponse.next();
                newResponse.headers.set(headerNames.accessToken, accessToken);
                newResponse.cookies.set(cookieNames.accessToken, accessToken, {
                    httpOnly: true,
                    sameSite: 'strict',
                    secure: true,
                    expires: new Date(Date.now() + constants.accessTokenMaxAge),
                });

                return newResponse;
            }
        } catch (error) {
            console.error('Error refreshing token:', error);
        }
    }

    const response = NextResponse.next();
    if (accessToken) {
        response.headers.set(headerNames.accessToken, accessToken);
    }

    return response;
};

export async function middleware(req: NextRequest) {
    const response = await refreshTokenMiddleware(req);
    return response;
}

export const config = {
    matcher: ['/', '/:path*'],
};
