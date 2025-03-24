'use server';

import { constants, cookieNames } from '@/config';
import { LoginSchema, SignupSchema } from '@/lib/schemas/auth/auth.schema';
import { AccountType } from '@/lib/schemas/user/user.schema';
import { loadUser } from '@/lib/state/auth/utils';
import { cookies } from 'next/headers';

export const login = async (data: LoginSchema, accountType: AccountType) => {
    const response = await fetch(`${constants.apiBaseUrl}/auth/${accountType.toLowerCase()}/sign-in`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            email: data.email,
            password: data.password,
        }),
    });

    let res;

    try {
        res = await response.json();
    } catch (e) {
        console.error(e);
        return { status: 400, message: 'Invalid JSON response' };
    }

    if (!response.ok) {
        if (res.message) {
            return { status: 400, message: res.message };
        }
        return { status: 400, message: 'Unable to login' };
    }
    const { access_token: accessToken, refresh_token: refreshToken } = res;

    const userCookies = await cookies();

    userCookies.set({
        name: cookieNames.accessToken,
        value: accessToken,
        httpOnly: true,
        sameSite: 'strict',
        secure: true,
        expires: new Date(Date.now() + constants.accessTokenMaxAge),
    });

    userCookies.set({
        name: cookieNames.refreshToken,
        value: refreshToken,
        httpOnly: true,
        sameSite: 'strict',
        secure: true,
        expires: new Date(Date.now() + constants.refreshTokenMaxAge),
    });

    const user = await loadUser(accessToken);

    if (!user) {
        return { status: 400, message: 'Unable to login' };
    }

    return {
        status: 200,
        token: accessToken,
        user: user,
    };
};

export const signup = async (data: SignupSchema, accountType: AccountType) => {
    const response = await fetch(`${constants.apiBaseUrl}/auth/${accountType.toLocaleLowerCase()}/sign-up`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            first_name: data.first_name,
            last_name: data.last_name,
            email: data.email,
            password: data.password,
            hospital_name: data.hospital_name,
            location: data.location,
            license_document: data.license_document,
        }),
    });

    const res = await response.json();

    if (!response.ok) {
        return {
            status: response.status,
            message: res?.detail ?? "Couldn't sign up. Please try again later.",
        };
    }

    return {
        status: 200,
        message: 'You have been successfully registered.',
    };
};

export const logout = async () => {
    const userCookies = await cookies();
    userCookies.delete(cookieNames.accessToken);
    userCookies.delete(cookieNames.refreshToken);

    return { status: 200 };
};
