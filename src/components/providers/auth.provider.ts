'use client';

import { useLazyGetCurrentUserQuery } from '@/lib/api/auth/auth';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { setAccountType, setToken, setUser } from '@/lib/state/auth/slice';
import React, { useEffect } from 'react';
import { jwtDecode } from "jwt-decode";


export default function AuthProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const dispatch = useAppDispatch();
    const token = useAppSelector((state) => state.auth.token);

    const [trigger, result] = useLazyGetCurrentUserQuery();

    useEffect(() => {
        if (token) {
            trigger();
        }
    }, [trigger, token]);

    useEffect(() => {
        if (result.error) {
            dispatch(setToken(null));
        }

        if (result.data) {
            dispatch(setUser(result.data));
        }
    }, [result, dispatch]);

    useEffect(() => {
        fetch('/api/auth', {
            credentials: 'include',
        })
            .then((res) => res.json())
            .then((data) => {
                dispatch(setToken(data.token));
                if (data.token) {
                    const payload = jwtDecode(data.token) as any;
                    if (payload && payload.account_type) {
                        dispatch(setAccountType(payload.account_type))
                    }
                }
            });
    }, [dispatch]);

    return children;
}
