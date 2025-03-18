import { constants, cookieNames, headerNames } from '@/config';
import { cookies, headers } from 'next/headers';
import { Session } from './types';
import { User } from '@/lib/schemas/user/user.schema';

export async function auth(): Promise<Session | null> {
    const reqCookies = await cookies();
    const accessToken =
        reqCookies.get(cookieNames.accessToken)?.value ||
        (await headers()).get(headerNames.accessToken);
    const refreshToken = reqCookies.get(cookieNames.refreshToken)?.value;

    if (!accessToken && !refreshToken) {
        return null;
    }

    if (!accessToken) {
        return null;
    }

    const user = await loadUser(accessToken);
    if (!user) return null;

    return { user };
}

export const loadUser = async (accessToken: string): Promise<User | null> => {
    const response = await fetch(`${constants.apiBaseUrl}/auth/me`, {
        method: 'GET',
        headers: {
            Authorization: `Bearer ${accessToken}`,
        },
    });

    if (response.ok) {
        return await response.json();
    }

    return null;
};

export async function getPathname() {
    const headerList = await headers();
    return headerList.get(headerNames.pathname);
}
