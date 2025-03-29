'use client';

import { Table } from '@/components/data-tables/table';
// import { useAppSelector } from '@/lib/hooks';
import { mockHospitalStaff } from '@/mock/hospital-staff';
import { Stack } from '@mantine/core';
import React from 'react';

export default function BloodbankStaffManagement() {
  // const user = useAppSelector((state) => state.auth.user);
  // const {data: staff} = useGetBloodbankS

  return (
    <Stack gap="xl">
      <Table
        total={mockHospitalStaff.length}
        data={mockHospitalStaff}
        config={{
          baseUrl: `bloodbank/staff`,
          detailUrl: `bloodbank/staff/detail`,
          primaryColumn: [
            { label: 'Name', value: 'first_name' },
            { label: 'Email', value: 'email' },
            { label: 'Phone Number', value: 'phone_number' },
            { label: 'Role', value: 'role' },
          ],
          showActionColumn: true,
          columns: [
            {
              accessor: 'role',
              title: 'Role',
              sortable: true,
            },
            {
              accessor: 'first_name',
              title: 'Name',
              render: (row) => `${row.first_name} ${row.last_name}`,
              sortable: true,
            },
            {
              accessor: 'phone_number',
              title: 'Phone Number',
              sortable: true,
            },
            {
              accessor: 'email',
              title: 'Email',
              sortable: true,
            },
            {
              accessor: 'gender',
              title: 'Gender',
              sortable: true,
            },
          ],
        }}
      />
    </Stack>
  );
}
