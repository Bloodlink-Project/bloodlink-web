import { CollectionQuery } from './query';

export function encodeCollectionQuery(query: CollectionQuery): string {
    const queryParams: string[] = [];

    Object.keys(query).forEach((key) => {
        const value = (query as any)[key];
        if (value !== undefined) {
            if (Array.isArray(value)) {
                queryParams.push(`${key}=${value.join(',')}`);
            } else if (typeof value === 'object') {
                queryParams.push(`${key}=${JSON.stringify(value)}`);
            } else {
                queryParams.push(`${key}=${value}`);
            }
        }
    })


    const q = queryParams.join('&');

    return q;
}


