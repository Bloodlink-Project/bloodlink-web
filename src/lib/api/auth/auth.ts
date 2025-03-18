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
    }),
});

export const { useLazyGetCurrentUserQuery } = authApi;
