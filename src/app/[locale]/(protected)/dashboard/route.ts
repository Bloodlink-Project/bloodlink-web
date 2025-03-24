'use server';

import { cookieNames } from "@/config";
import { jwtDecode } from "jwt-decode";
import { cookies } from "next/headers";
import { NextRequest } from "next/server";


export async function GET(req: NextRequest,) {
    const token = (await cookies()).get(cookieNames.accessToken)?.value

    if (!token) {
        return Response.redirect(new URL('/auth/login', req.url));
    }

    const payload = jwtDecode(token) as any;
    if (payload && payload.account_type === 'Hospital') {
        return Response.redirect(new URL("/hospital/dashboard", req.url));
    }
    if (payload && payload.account_type === 'Bloodbank') {
        return Response.redirect(new URL("/bloodbank/dashboard", req.url));
    }
}
