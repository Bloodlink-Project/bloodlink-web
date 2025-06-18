'use client';

import DetailHeader from '@/components/common/detail-header';
import { Table } from '@/components/data-tables/table';
import {
  useDeleteDonorMutation,
  useLazyDonorListQuery,
} from '@/lib/api/donor/donor.api';
import { CollectionQuery } from '@/lib/entity/query';
import { useAppSelector } from '@/lib/hooks';
import { getFormattedDate } from '@/shared/date';
import { Stack } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import React, { useCallback } from 'react';

export default function DonorManagement() {
  const user = useAppSelector((state) => state.auth.user);
  const [trigger, { data: donors }] = useLazyDonorListQuery();
  const [deleteDonor] = useDeleteDonorMutation();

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
      await deleteDonor(id).unwrap();
      notifications.show({
        message: 'Donor deleted successfully',
        color: 'green',
      });
    } catch (error) {
      console.log(error);
      notifications.show({
        message: 'Failed to delete donor',
        color: 'red',
      });
    }
  };

  return (
    <Stack gap="xl">
      <DetailHeader
        config={{
          title: 'Donors',
          subTitle: 'Manage blood donors in the system',
        }}
      />

      <Table
        total={
          donors?.search_options?.total_count ?? donors?.items?.length ?? 0
        }
        data={donors?.items ?? []}
        onDelete={onDelete}
        onRequestChange={onRequestChange}
        config={{
          baseUrl: `bloodbank/donors`,
          detailUrl: `bloodbank/donors/detail`,
          primaryColumn: [{ label: 'Name', value: 'first_name' }],
          showActionColumn: true,
          columns: [
            {
              accessor: 'first_name',
              title: 'First Name',
              sortable: true,
            },
            {
              accessor: 'last_name',
              title: 'Last Name',
              sortable: true,
            },
            {
              accessor: 'blood_group',
              title: 'Blood Group',
              sortable: true,
            },
            {
              accessor: 'last_donation_date',
              title: 'Last Donation',
              sortable: true,
              render: (value) => {
                return value.last_donation_date
                  ? getFormattedDate(value.last_donation_date)
                  : 'Never';
              },
            },
            // {
            //   accessor: 'is_eligible',
            //   title: 'Eligible',
            //   sortable: true,
            //   render: (value) => {
            //     return value.is_eligible ? 'Yes' : 'No';
            //   },
            // },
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
