import { createApi } from '@reduxjs/toolkit/query/react';
import type { CollectionQuery } from './query';
import { encodeCollectionQuery } from './query-builder';

interface Entity {
    id: string;
}
export interface EntityCollection<T> {
    items: T[];
    search_options?: {
        ordering: string
        total_count: number;
        page: number;
        page_size: number;
    };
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
                            q = `?${query}`;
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

                listChildren: builder.query<EntityCollection<any>, { subEntityName: string, id: string, collectionQuery?: CollectionQuery }>({
                    query: ({ id, subEntityName, collectionQuery }) => {
                        let q = '';
                        if (collectionQuery) {
                            const query = encodeCollectionQuery(collectionQuery);
                            q = `?${query}`;
                        }

                        return {
                            url: `/${entityName.toLowerCase()}/${id}/${subEntityName}${q}`,
                            method: 'GET',
                        };
                    },
                    providesTags: (result, entity, args) =>
                        result
                            ? [
                                ...result?.items?.map(({ id }) => ({ type: args.subEntityName, id })),
                                { type: args.subEntityName, id: 'LIST' },
                            ]
                            : [{ type: args.subEntityName, id: 'LIST' }],
                }),

                readChild: builder.query<
                    T,
                    { id: string, subEntityName: string, subItemId: string, collectionQuery?: CollectionQuery | undefined }
                >({
                    query: ({ id, subEntityName, collectionQuery, subItemId }) => {
                        let q = '';
                        if (collectionQuery) {
                            const query = encodeCollectionQuery(collectionQuery);
                            q = `?${query}`;
                        }
                        return {
                            url: `/${entityName.toLowerCase()}/${id}/${subEntityName}/${subItemId}${q}`,
                            method: 'GET',
                        };
                    },
                    providesTags: (result, entity, args) => [{ type: args.subEntityName, id: args.subItemId }],
                }),

                createChild: builder.mutation<any, { body: Partial<any>, subEntityName: string, id: string }>({
                    query({ body, subEntityName, id }) {
                        return {
                            url: `/${entityName.toLowerCase()}/${id}/${subEntityName}`,
                            method: 'POST',
                            body,
                        };
                    },
                    invalidatesTags: (result, r, args) => [{ type: args.subEntityName, id: 'LIST' }],
                }),

                read: builder.query<T, string>({
                    query: (id) => ({
                        url: `/${entityName.toLowerCase()}/${id}`,
                        method: 'GET',
                    }),
                    providesTags: (result, error, id) => [{ type: entityName, id }],
                }),

                bulkCreate: builder.mutation<T[], Partial<T>[] | {
                    [key: string]: Partial<T>[];
                }>({
                    query(body) {
                        return {
                            url: `/${entityName.toLowerCase()}/bulk`,
                            method: 'POST',
                            body,
                        };
                    },
                    invalidatesTags: [{ type: entityName, id: 'LIST' }],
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
                            method: 'PATCH',
                            body,
                        };
                    },
                    invalidatesTags: (result, error, { id }) => [
                        { type: entityName, id },
                    ],
                }),

                wholeUpdate: builder.mutation<T, Partial<T>>({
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

                delete: builder.mutation<{ success: boolean; id: string }, string>({
                    query(id) {
                        return {
                            url: `/${entityName.toLowerCase()}/${id}`,
                            method: 'DELETE',
                        };
                    },
                    invalidatesTags: (result, error, id) => [{ type: entityName, id }],
                }),
            };
        },
        overrideExisting: false,
    });

