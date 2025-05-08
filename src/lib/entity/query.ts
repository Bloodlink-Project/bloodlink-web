export interface CollectionQuery {
    ordering?: string;
    page?: number;
    page_size?: number;
}


export interface CollectionResult<T> {
    total: number;
    items: T[];
}
