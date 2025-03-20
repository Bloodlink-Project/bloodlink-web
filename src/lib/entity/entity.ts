import { DataTableColumn } from "mantine-datatable";
import { ReactNode } from "react";
import { CollectionQuery, FilterOperator } from "./query";

export interface EntityProps<T extends object> {
    data: T[];
    config: EntityConfigProps<T>;
    onRequestChange?: (request: CollectionQuery) => void;
    onDelete?: (id: string) => void;
    total?: number;
}

export interface EntityConfigProps<T extends object> {
    columns: Array<DataTableColumn<T>>;
    isFetching?: boolean;
    baseUrl: string;
    detailUrl?: string;
    primaryColumn: string | { label: string, value: string }[];
    showNewButton?: boolean;
    showActionColumn?: boolean;
    additionalActions?: ReactNode;
    showExport?: boolean;
    showEdit?: boolean;
    showDelete?: boolean;
    onSelectedRecordsChange?: (selectedRecords: T[]) => void;
    onRowClick?: (record: T) => void;
    filterConfig?: FilterConfig[];
}

export interface FilterConfig {
    label: string;
    column: string;
    operator: FilterOperator;
    options: Record<string, string | boolean>[];
}


export interface PreviewEntityConfigProps<T extends object> {
    records: T[];
    columns: Array<DataTableColumn<T>>;
    detailUrl: string;
    title: string;
    isFetching?: boolean
}
