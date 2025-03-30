'use client';

import { Table } from '@/components/data-tables/table';
import {
  useBloodBankRolesListQuery,
  useDeleteBloodBankRoleMutation,
} from '@/lib/api/role/bloodbank-roles.api';

import { useAppSelector } from '@/lib/hooks';
import { getHumanReadablePermissions } from '@/lib/schemas/role/utils';
import { Stack } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import React from 'react';

export default function BloodBankRoleManagement() {
  const user = useAppSelector((state) => state.auth.user);

  const { data: bloodBankRoles } = useBloodBankRolesListQuery(undefined, {
    skip: !user,
  });

  const [deleteRole] = useDeleteBloodBankRoleMutation();

  const onDelete = async (id: string) => {
    try {
      await deleteRole(id).unwrap();

      notifications.show({
        message: 'Role deleted successfully',
        color: 'green',
      });
    } catch (error) {
      console.log(error);
      notifications.show({
        message: 'Failed to delete role',
        color: 'red',
      });
    }
  };

  return (
    <Stack gap="xl">
      <Table
        total={bloodBankRoles?.items?.length ?? 0}
        data={bloodBankRoles?.items ?? []}
        onDelete={onDelete}
        config={{
          baseUrl: `bloodbank/roles`,
          detailUrl: `bloodbank/roles/detail`,
          primaryColumn: [{ label: 'Name', value: 'name' }],

          showActionColumn: true,
          columns: [
            {
              accessor: 'name',
              title: 'Role',
              sortable: true,
            },
            {
              accessor: 'permissions',
              title: 'Permissions',
              render: (row: any) =>
                getHumanReadablePermissions(row.permissions).join(', ') ??
                'N/A',
            },
          ],
        }}
      />
    </Stack>
  );
}
