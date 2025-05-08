export interface CollectionQuery {
    ordering?: string;
    page?: number;
    page_size?: number;
    [key: string]: string | number | boolean | undefined;
}


export interface CollectionResult<T> {
    search_options?: {
        ordering: string
        total_count: number;
        page: number;
        page_size: number;
    };
    items: T[];
}
