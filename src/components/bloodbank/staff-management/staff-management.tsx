'use client';

import { Table } from '@/components/data-tables/table';
import {
  useBloodBankStaffListQuery,
  useDeleteBloodBankStaffMutation,
} from '@/lib/api/bloodbank-staff/bloodbank-staff.api';
import { useAppSelector } from '@/lib/hooks';
import { Stack } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import React from 'react';

export default function BloodBankStaffManagement() {
  const user = useAppSelector((state) => state.auth.user);
  const { data: bloodBankStaff } = useBloodBankStaffListQuery(undefined, {
    skip: !user,
  });
  const [deleteStaff] = useDeleteBloodBankStaffMutation();

  const onDelete = async (id: string) => {
    try {
      await deleteStaff(id).unwrap();
      notifications.show({
        message: 'Staff deleted successfully',
        color: 'green',
      });
    } catch (error) {
      console.log(error);
      notifications.show({
        message: 'Failed to delete staff',
        color: 'red',
      });
    }
  };

  return (
    <Stack gap="xl">
      <Table
        total={bloodBankStaff?.items?.length ?? 0}
        data={bloodBankStaff?.items ?? []}
        onDelete={onDelete}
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
              render: (row: any) => (row?.role ? row.role?.name : 'N/A'),
            },
            {
              accessor: 'first_name',
              title: 'Name',
              render: (row: any) => `${row.first_name} ${row.last_name}`,
              sortable: true,
            },
            {
              accessor: 'phone_number',
              title: 'Phone Number',
              sortable: true,
              render: (row: any) => row.phone_number ?? 'N/A',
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
            {
              accessor: 'region_id',
              title: 'Region',
              sortable: true,
              render: (row: any) => (row?.region ? row.region?.name : 'N/A'),
            },
          ],
        }}
      />
    </Stack>
  );
}
