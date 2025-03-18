export interface CollectionQuery {
    select?: string[];
    where?: Where[][];
    take?: number;
    skip?: number;
    orderBy?: Order[];
    includes?: string[];
    groupBy?: string[];
    having?: Where[][];
    count?: boolean;
}

export interface Order {
    column: string;
    direction?: 'ASC' | 'DESC';
    nulls?: 'nullsFirst' | 'nullsLast';
}

export interface Where {
    column: string;
    value: any;
    operator: FilterOperator;
}

// https://postgrest.org/en/stable/references/api/tables_views.html#operators

export type FilterOperator =
    | '='
    | '>'
    | '>='
    | '<'
    | '<='
    | '<>'
    | '!='
    | 'LIKE'
    | 'ILIKE'
    | '~'
    | '~*'
    | 'IN'
    | 'IS'
    | 'IS DISTINCT FROM'
    | '@@'
    | 'contains'
    | '<@'
    | '&&'
    | '&<'
    | '&>'
    | '-|-'
    | 'NOT'
    | 'OR'
    | 'AND'
    | 'ALL'
    | 'ANY'
    | 'IsNull';

export interface CollectionResult<T> {
    total: number;
    items: T[];
}
