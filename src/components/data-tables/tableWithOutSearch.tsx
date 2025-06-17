'use client';

import cx from 'clsx';
import { Table } from '@mantine/core';
import { IconExternalLink } from '@tabler/icons-react';
import { useRouter } from 'next/navigation';
import classes from './TableScrollArea.module.css';

interface Column {
  key: string;
  label?: string;
}

interface TableProps {
  columns: Column[];
  data: Record<string, any>[];
  height?: number;
}

export function CustomTable({ columns, data }: TableProps) {
  const router = useRouter();

  return (
    <Table miw={500}>
      <Table.Thead className={cx(classes.header)}>
        <Table.Tr>
          {columns.map((col, index) => (
            <Table.Th key={col.key}>
              {col.label || (index === columns.length - 1 ? '' : col.label)}
            </Table.Th>
          ))}
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        {data.length === 0 && (
          <Table.Tr className="bg-gray-100 my-8">
            <Table.Td colSpan={columns.length} className="text-center py-8">
              No unit available
            </Table.Td>
          </Table.Tr>
        )}
        {data.map((row, rowIndex) => (
          <Table.Tr
            key={rowIndex}
            onClick={() => router.push(`/bloodbank/inventory/detail/${row.id}`)}
            className={`cursor-pointer transition-all duration-300 ${
              rowIndex % 2 === 0
                ? 'bg-gray-500 hover:bg-gray-100'
                : 'bg-white hover:bg-gray-200'
            } !important`}
          >
            {columns.map((col, colIndex) => (
              <Table.Td key={col.key}>
                {colIndex === columns.length - 1 ? (
                  <IconExternalLink
                    className="text-blue-300 hover:text-blue-500 cursor-pointer"
                    onClick={() => router.push(`/details/${row.id}`)}
                  />
                ) : (
                  row[col.key]
                )}
              </Table.Td>
            ))}
          </Table.Tr>
        ))}
      </Table.Tbody>
    </Table>
  );
}
