import { createApi } from '@reduxjs/toolkit/query/react';
import type { CollectionQuery } from './query';
import { encodeCollectionQuery } from './query-builder';

interface Entity {
    id: string;
}
interface EntityCollection<T> {
    items: T[];
    total: number;
}

export const createEntitySlice = <T extends Entity>(
    api: ReturnType<typeof createApi>,
    entityName: string,
) =>
    api.injectEndpoints({
        endpoints: (builder) => {
            return {
                list: builder.query<EntityCollection<T>, CollectionQuery | undefined>({
                    query: (collectionQuery) => {
                        let q = '';
                        if (collectionQuery) {
                            const query = encodeCollectionQuery(collectionQuery);
                            q = `?q=${query}`;
                        }

                        return {
                            url: `/${entityName.toLowerCase()}${q}`,
                            method: 'GET',
                        };
                    },
                    providesTags: (result) =>
                        result
                            ? [
                                ...result?.items?.map(({ id }) => ({ type: entityName, id })),
                                { type: entityName, id: 'LIST' },
                            ]
                            : [{ type: entityName, id: 'LIST' }],
                }),
                listArchived: builder.query<
                    EntityCollection<T>,
                    CollectionQuery | undefined
                >({
                    query: (collectionQuery) => {
                        let q = '';
                        if (collectionQuery) {
                            const query = encodeCollectionQuery(collectionQuery);
                            q = `?q=${query}`;
                        }

                        return {
                            url: `/${entityName.toLowerCase()}/archived/items${q}`,
                            method: 'GET',
                        };
                    },
                    providesTags: (result) =>
                        result
                            ? [
                                ...result.items.map(({ id }) => ({ type: entityName, id })),
                                { type: entityName, id: 'LIST' },
                            ]
                            : [{ type: entityName, id: 'LIST' }],
                }),

                listArchivedById: builder.query<
                    EntityCollection<T>,
                    { id: string; collectionQuery: CollectionQuery | undefined }
                >({
                    query: ({ id, collectionQuery }) => {
                        let q = '';
                        if (collectionQuery) {
                            const query = encodeCollectionQuery(collectionQuery);
                            q = `?q=${query}`;
                        }
                        return {
                            url: `/${entityName.toLowerCase()}/list/archived/items/${id}${q}`,
                            method: 'GET',
                        };
                    },
                    providesTags: (result) =>
                        result
                            ? [
                                ...result.items.map(({ id }) => ({ type: entityName, id })),
                                { type: entityName, id: 'LIST' },
                            ]
                            : [{ type: entityName, id: 'LIST' }],
                }),

                read: builder.query<T, string>({
                    query: (id) => ({
                        url: `/${entityName.toLowerCase()}/${id}`,
                        method: 'GET',
                    }),
                    providesTags: (result, error, id) => [{ type: entityName, id }],
                }),
                create: builder.mutation<T, Partial<T>>({
                    query(body) {
                        return {
                            url: `/${entityName.toLowerCase()}`,
                            method: 'POST',
                            body,
                        };
                    },
                    invalidatesTags: [{ type: entityName, id: 'LIST' }],
                }),
                update: builder.mutation<T, Partial<T>>({
                    query(data) {
                        const { id, ...body } = data;
                        return {
                            url: `/${entityName.toLowerCase()}/${id}`,
                            method: 'PUT',
                            body,
                        };
                    },
                    invalidatesTags: (result, error, { id }) => [
                        { type: entityName, id },
                    ],
                }),
                restore: builder.mutation<T, string>({
                    query(id) {
                        return {
                            url: `/${entityName.toLowerCase()}/restore/${id}`,
                            method: 'PATCH',
                        };
                    },
                    invalidatesTags: (result, error, id) => [{ type: entityName, id }],
                }),
                delete: builder.mutation<{ success: boolean; id: string }, string>({
                    query(id) {
                        return {
                            url: `/${entityName.toLowerCase()}/${id}`,
                            method: 'DELETE',
                        };
                    },
                    invalidatesTags: (result, error, id) => [{ type: entityName, id }],
                }),
                listById: builder.query<
                    EntityCollection<T>,
                    { id: string; collectionQuery: CollectionQuery | undefined }
                >({
                    query: ({ id, collectionQuery }) => {
                        let q = '';
                        if (collectionQuery) {
                            const query = encodeCollectionQuery(collectionQuery);
                            q = `?q=${query}`;
                        }
                        return {
                            url: `/${entityName.toLowerCase()}/list/${id}${q}`,
                            method: 'GET',
                        };
                    },
                    providesTags: (result) =>
                        result
                            ? [
                                ...result.items.map(({ id }) => ({ type: entityName, id })),
                                { type: entityName, id: 'LIST' },
                            ]
                            : [{ type: entityName, id: 'LIST' }],
                }),
            };
        },
        overrideExisting: false,
    });

