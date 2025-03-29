'use client';

import { Table } from '@/components/data-tables/table';
import {
  hospitalSliceApi,
  useGetHospitalRolesQuery,
} from '@/lib/api/hospital/hospital.api';
import { useDeleteHospitalRoleMutation } from '@/lib/api/role/hospital-roles.api';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { getHumanReadablePermissions } from '@/lib/schemas/role/utils';
import { Stack } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import React from 'react';

export default function RoleManagement({
  hospitalId,
}: {
  hospitalId?: string;
}) {
  const user = useAppSelector((state) => state.auth.user);
  const dispatch = useAppDispatch();

  const { data: hospitalRoles } = useGetHospitalRolesQuery(
    { hospitalId: hospitalId ?? '' },
    { skip: !hospitalId || !user }
  );
  const [deleteRole] = useDeleteHospitalRoleMutation();

  const onDelete = async (id: string) => {
    try {
      await deleteRole(id).unwrap();
      dispatch(
        hospitalSliceApi.util.invalidateTags([
          { type: 'hospital-roles', id: hospitalId },
          { type: 'hospital-roles', id: 'LIST' },
        ])
      );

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
        total={hospitalRoles?.items?.length ?? 0}
        data={hospitalRoles?.items ?? []}
        onDelete={onDelete}
        config={{
          baseUrl: `hospital/roles`,
          detailUrl: `hospital/roles/detail`,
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
