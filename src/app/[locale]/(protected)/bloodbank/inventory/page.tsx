import { Table } from '@/components/data-tables/table';
import { CustomTable } from '@/components/data-tables/tableWithOutSearch';
import { columns, mockInventory } from '@/mock/inventory';
import React from 'react';

export default function Inventory() {
  return <div>
    <CustomTable data={mockInventory} columns={columns} />
  </div>;
}
