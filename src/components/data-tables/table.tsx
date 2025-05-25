'use client';

import {
  Button,
  Flex,
  Menu,
  Stack,
  TextInput,
  ActionIcon,
  InputBase,
  Pill,
  Tooltip,
} from '@mantine/core';
import {
  IconDots,
  IconEdit,
  IconEye,
  IconPrinter,
  IconSearch,
  IconTrash,
  IconX,
} from '@tabler/icons-react';
import { DataTable } from 'mantine-datatable';
import 'mantine-datatable/styles.css';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDebouncedState } from '@mantine/hooks';
import Papa from 'papaparse';
import { EntityProps } from '@/lib/entity/entity';
import { CollectionQuery } from '@/lib/entity/query';

const PAGE_SIZES = [10, 15, 20];

const downloadCSV = (csv: string, filename: string) => {
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export function Table<T extends object>({
  config,
  data,
  total = 0,
  onRequestChange,
  onDelete,
}: EntityProps<T>) {
  const {
    showNewButton = true,
    showActionColumn = true,
    showEdit = true,
    showDelete = true,
    showSearch = true,
    primaryColumn,
  } = config;

  const [selectedRecords, setSelectedRecords] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
  const router = useRouter();

  const [selectedFilters, setSelectedFilters] = useState<Record<string, any>[]>(
    []
  );

  const [search, setSearch] = useDebouncedState('', 500);
  const [sortBy, setSortBy] = useState<{
    columnAccessor: string;
    direction: 'asc' | 'desc';
  }>({ columnAccessor: 'created_at', direction: 'desc' });

  useEffect(() => {
    if (onRequestChange) {
      const query: CollectionQuery = {
        page: page,
        page_size: pageSize,
      };

      if (typeof primaryColumn == 'string' && search) {
        query[`${primaryColumn}__like`] = search;
      }

      if (Array.isArray(primaryColumn) && search) {
        primaryColumn.forEach((key) => {
          query[`${key.value}__like`] = search;
        });
      }

      if (sortBy) {
        query.ordering = `${sortBy.direction === 'asc' ? '' : '-'}${
          sortBy.columnAccessor
        }`;
      }
      onRequestChange(query);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onRequestChange, page, pageSize, search, sortBy]);

  const handleSort = (sortStatus: any) => {
    setSortBy({
      columnAccessor: sortStatus.columnAccessor,
      direction: sortStatus.direction,
    });
  };

  const handleExport = () => {
    const csv = Papa.unparse(selectedRecords);
    downloadCSV(csv, 'data.csv');
  };

  useEffect(() => {
    setPage(1);
  }, [pageSize]);

  return (
    <Stack>
      <Flex justify={'space-between'} className="w-full">
        <Flex className="w-full gap-4" justify={'space-between'}>
          {showSearch && (
            <TextInput
              placeholder={`Search from ${
                typeof primaryColumn == 'string'
                  ? primaryColumn
                  : primaryColumn?.map((col) => col.label).join(', ')
              }`}
              leftSection={<IconSearch />}
              onChange={(e) => setSearch(e.currentTarget.value)}
              className="w-1/3"
            />
          )}
          <Flex gap="sm">
            {showNewButton && (
              <Button
                className="hover:bg-primary-400 transition-all"
                onClick={() => {
                  router.push(`/${config?.baseUrl}/+`);
                }}
              >
                Add
              </Button>
            )}
            {config?.additionalActions && config?.additionalActions}
            {config?.showExport == false ? null : (
              <Flex className="gap-2 flex">
                {selectedRecords.length > 0 && (
                  <Button
                    variant="outline"
                    c="black"
                    leftSection={<IconPrinter />}
                    onClick={handleExport}
                  >
                    Export
                  </Button>
                )}
              </Flex>
            )}
            {selectedFilters?.length > 0 && (
              <InputBase
                component="div"
                multiline
                rightSection={
                  <Tooltip label="Clear All Filters">
                    <ActionIcon
                      variant="subtle"
                      size={20}
                      onClick={() => setSelectedFilters([])}
                    >
                      <IconX />
                    </ActionIcon>
                  </Tooltip>
                }
              >
                {selectedFilters.map((filter, index) => (
                  <Pill
                    key={index}
                    withRemoveButton
                    onRemove={() => {
                      const filters = selectedFilters.filter(
                        (f) =>
                          !(
                            f.field === filter.field && f.value === filter.value
                          )
                      );
                      setSelectedFilters(filters);
                    }}
                  >
                    {filter?.label}: {filter?.filterLabel}
                  </Pill>
                ))}
              </InputBase>
            )}
          </Flex>
        </Flex>
      </Flex>

      <DataTable
        styles={{
          header: {
            backgroundColor: '#F9F1F1',
            color: '#565656',
          },
        }}
        withTableBorder
        striped
        highlightOnHover
        borderRadius={'md'}
        minHeight={160}
        verticalSpacing="14px"
        selectedRecords={selectedRecords}
        onSelectedRecordsChange={setSelectedRecords}
        sortStatus={sortBy}
        onSortStatusChange={handleSort}
        totalRecords={total}
        recordsPerPage={pageSize}
        page={page}
        fetching={config?.isFetching}
        onPageChange={(p) => setPage(p)}
        paginationText={({ from, to, totalRecords }) => (
          <Flex>
            {`${
              selectedRecords.length > 0
                ? `Selected ${selectedRecords.length} of ${total}`
                : `Records ${from} - ${to} of ${totalRecords}`
            }`}
          </Flex>
        )}
        recordsPerPageOptions={PAGE_SIZES}
        onRecordsPerPageChange={setPageSize}
        onRowClick={({ record }: { record: T & { id: string } }) => {
          if (config?.onRowClick) {
            config?.onRowClick(record);
          } else if (showActionColumn) {
            router.push(
              config?.detailUrl
                ? `/${config?.detailUrl}/${record.id ?? ''}`
                : `/${config?.baseUrl}/detail/${record.id ?? ''}`
            );
          }
        }}
        columns={[
          ...config?.columns,
          {
            accessor: 'actions',
            hidden: !showActionColumn,
            render: (record) => (
              <>
                <Menu offset={-4}>
                  <Menu.Target>
                    <ActionIcon
                      variant="white"
                      onClick={(e: React.MouseEvent) => e.stopPropagation()}
                      size="md"
                    >
                      <IconDots className="cursor-pointer" color="gray" />
                    </ActionIcon>
                  </Menu.Target>
                  <Menu.Dropdown>
                    <Menu.Item
                      leftSection={<IconEye color="blue" size={18} />}
                      onClick={(e) => {
                        e.stopPropagation();
                        router.push(
                          config?.detailUrl
                            ? `/${config?.detailUrl}/${record.id}`
                            : `/${config?.baseUrl}/detail/${record.id}`
                        );
                      }}
                    >
                      View
                    </Menu.Item>
                    {showEdit && (
                      <Menu.Item
                        leftSection={<IconEdit color="green" size={18} />}
                        onClick={(e) => {
                          e.stopPropagation();
                          router.push(`/${config?.baseUrl}/${record.id}`);
                        }}
                      >
                        Edit
                      </Menu.Item>
                    )}
                    {showDelete && (
                      <Menu.Item
                        leftSection={<IconTrash color="red" size={18} />}
                        onClick={(e) => {
                          e.stopPropagation();
                          onDelete?.(record.id);
                        }}
                      >
                        Delete
                      </Menu.Item>
                    )}
                  </Menu.Dropdown>
                </Menu>
              </>
            ),
          },
        ]}
        records={(data as (T & { id: string })[]) ?? []}
      />
    </Stack>
  );
}
