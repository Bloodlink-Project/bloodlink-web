import { fetchBaseQuery } from '@reduxjs/toolkit/query';
import { RootState } from './store';

export const baseQuery = (baseUrl = '/') => {
    return fetchBaseQuery({
        baseUrl: baseUrl,
        prepareHeaders: (headers, { getState }) => {
            const token = (getState() as RootState).auth.token;
            if (token) {
                headers.set('authorization', `Bearer ${token}`);
            }
            return headers;
        },
    });
};
