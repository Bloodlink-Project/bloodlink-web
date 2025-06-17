'use client';

import DetailHeader from '@/components/common/detail-header';
import { Table } from '@/components/data-tables/table';
import {
  useDeleteBloodTestTypeMutation,
  useLazyBloodTestTypeListQuery,
} from '@/lib/api/blood-test/blood-test-type.api';
import { CollectionQuery } from '@/lib/entity/query';
import { useAppSelector } from '@/lib/hooks';
import { getFormattedDate } from '@/shared/date';
import { Stack } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import React, { useCallback } from 'react';

export default function BloodTestTypeManagement() {
  const user = useAppSelector((state) => state.auth.user);
  const [trigger, { data, isLoading, isFetching }] =
    useLazyBloodTestTypeListQuery();
  const [deleteBloodTestType] = useDeleteBloodTestTypeMutation();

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
      await deleteBloodTestType(id).unwrap();
      notifications.show({
        message: 'Blood test type deleted successfully',
        color: 'green',
      });
    } catch (error) {
      console.log(error);
      notifications.show({
        message: 'Failed to delete blood test type',
        color: 'red',
      });
    }
  };

  return (
    <Stack gap="xl">
      <DetailHeader
        config={{
          title: 'Blood Test Types',
          subTitle: 'Manage the types of blood tests performed on donations',
        }}
      />

      <Table
        total={data?.search_options?.total_count ?? data?.items?.length ?? 0}
        data={data?.items ?? []}
        onDelete={onDelete}
        onRequestChange={onRequestChange}
        config={{
          isFetching: isFetching || isLoading,
          baseUrl: `bloodbank/blood-test-types`,
          detailUrl: `bloodbank/blood-test-types/detail`,
          primaryColumn: [{ label: 'Name', value: 'name' }],
          showActionColumn: true,
          columns: [
            {
              accessor: 'name',
              title: 'Test Name',
              sortable: true,
            },

            {
              accessor: 'created_at',
              title: 'Created At',
              sortable: true,
              render: (value) => {
                return getFormattedDate(value.created_at);
              },
            },
          ],
        }}
      />
    </Stack>
  );
}
