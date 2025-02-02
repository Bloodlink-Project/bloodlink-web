import { constants } from '@/config';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { User } from '../schemas/user';
import { RootState } from '../store';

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
