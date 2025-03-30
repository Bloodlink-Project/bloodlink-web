import { createApi } from '@reduxjs/toolkit/query/react';
import { ENTITY_LIST } from './list';
import { baseQuery } from '../base-query';

export interface EntityStoreConfig {
    entity: string;
    baseUrl: string;
    tags?: string[]
}

interface EntityApi {
    entitySliceApi: Record<string, any>;
    reducers: Record<string, any>;
    middleware: any[];
}

const entityApi: EntityApi = {
    entitySliceApi: {},
    reducers: {},
    middleware: [],
};

ENTITY_LIST.forEach(({ entity, baseUrl, tags = [] }: EntityStoreConfig) => {
    const api = createApi({
        reducerPath: entity,
        tagTypes: [entity, ...tags],
        baseQuery: baseQuery(baseUrl),
        endpoints: () => ({}),
    });
    entityApi.entitySliceApi[entity] = api;
    entityApi.reducers[api.reducerPath] = api.reducer;
    entityApi.middleware = [...entityApi.middleware, api.middleware];
});

export default entityApi;
