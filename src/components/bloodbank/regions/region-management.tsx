'use client';

import { Table } from '@/components/data-tables/table';
import {
  useDeleteRegionMutation,
  useLazyRegionListQuery,
} from '@/lib/api/region/region.api';
import { CollectionQuery } from '@/lib/entity/query';

import { useAppSelector } from '@/lib/hooks';
import { Stack } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import React, { useCallback } from 'react';

export default function BloodBankRegionManagement() {
  const user = useAppSelector((state) => state.auth.user);

  const [
    trigger,
    { data: regions, isLoading: isRegionLoading, isFetching: isRegionFetching },
  ] = useLazyRegionListQuery();
  const [deleteRegion, { isLoading: isDeleting }] = useDeleteRegionMutation();

  const onRequestChange = useCallback(
    async (collectionQuery: CollectionQuery) => {
      if (user) {
        await trigger(collectionQuery);
      }
    },
    [user, trigger]
  );

  const onDelete = async (id: string) => {
    try {
      await deleteRegion(id).unwrap();

      notifications.show({
        message: 'Regin deleted successfully',
        color: 'green',
      });
    } catch (error) {
      console.log(error);
      notifications.show({
        message: 'Failed to delete region',
        color: 'red',
      });
    }
  };

  return (
    <Stack gap="xl">
      <Table
        total={regions?.items?.length ?? 0}
        data={regions?.items ?? []}
        onRequestChange={onRequestChange}
        onDelete={onDelete}
        config={{
          baseUrl: `bloodbank/regions`,
          detailUrl: `bloodbank/regions/detail`,
          primaryColumn: [
            { label: 'Name', value: 'name' },
            { label: 'Location', value: 'address' },
            { label: 'Phone', value: 'phone_number' },
            { label: 'Code', value: 'code' },
          ],
          isFetching: isRegionLoading || isRegionFetching || isDeleting,
          showActionColumn: true,
          columns: [
            {
              accessor: 'name',
              title: 'Region',
              sortable: true,
            },
            {
              accessor: 'code',
              title: 'Code',
              sortable: true,
            },
            {
              accessor: 'address',
              title: 'Address',
              sortable: true,
            },
            {
              accessor: 'phone_number',
              title: 'Phone Number',
              sortable: true,
            },
          ],
        }}
      />
    </Stack>
  );
}
