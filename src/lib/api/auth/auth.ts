import { constants } from '@/config';
import { User } from '@/lib/schemas/user/user.schema';
import { RootState } from '@/lib/store';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const authApi = createApi({
    reducerPath: 'authApi',

    baseQuery: fetchBaseQuery({
        baseUrl: constants.apiBaseUrl,
        prepareHeaders: (headers, { getState }) => {
            const token = (getState() as RootState).auth.token;
            if (token) {
                headers.set('authorization', `Bearer ${token}`);
            }
            return headers;
        },
    }),

    endpoints: (builder) => ({
        getCurrentUser: builder.query<User, void>({
            query: () => 'auth/me',
        }),

        resetPassword: builder.mutation<void, { accountType: string, email: string }>({
            query: ({ accountType, email }) => ({
                url: `auth/${accountType}/reset-password`,
                method: 'POST',
                body: { email },
            }),
        }),

        verifyPasswordReset: builder.mutation<void, { email: string, accountType: string, token: string; password: string }>({
            query: ({ accountType, email, token, password }) => ({
                url: `auth/${accountType}/confirm-reset-password`,
                method: 'POST',
                body: { password, email, token },
            }),
        }),
    })
});


export const {
    useLazyGetCurrentUserQuery,
    useResetPasswordMutation,
    useVerifyPasswordResetMutation,
} = authApi;
