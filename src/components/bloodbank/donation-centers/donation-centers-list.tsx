'use client';

import React, { useCallback } from 'react';
import { useAppSelector } from '@/lib/hooks';
import { Table } from '@/components/data-tables/table';
import {
  useDeleteDonationCentersMutation,
  useLazyDonationCentersListQuery,
} from '@/lib/api/donation-centers/donation-centers.api';
import { convertToAmPm } from '@/shared/date';
import { notifications } from '@mantine/notifications';
import { CollectionQuery } from '@/lib/entity/query';
import { Tooltip } from '@mantine/core';

export default function DonationCentersList() {
  const user = useAppSelector((state) => state.auth.user);
  const [trigger, { data, isFetching, isLoading }] =
    useLazyDonationCentersListQuery();
  const [deleteDonationCenter] = useDeleteDonationCentersMutation();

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
      await deleteDonationCenter(id).unwrap();
      notifications.show({
        message: 'Donation center deleted successfully',
        color: 'green',
      });
    } catch (error) {
      console.log(error);
      notifications.show({
        message: 'Failed to delete donation center',
        color: 'red',
      });
    }
  };

  return (
    <Table
      total={data?.search_options?.total_count ?? data?.items?.length ?? 0}
      onRequestChange={onRequestChange}
      onDelete={onDelete}
      data={data?.items ?? []}
      config={{
        isFetching: isFetching || isLoading,
        showNewButton: true,
        baseUrl: 'bloodbank/donation-centers',
        primaryColumn: [
          { label: 'Center Name', value: 'name' },
          { label: 'Location', value: 'location' },
        ],
        showActionColumn: true,
        columns: [
          {
            accessor: 'status',
            title: 'Status',
            sortable: true,
            render: (value) => (
              <p
                className={`font-semibold ${
                  value.is_active ? 'text-[#22BBE4]' : 'text-[#ED2222]'
                }`}
              >
                <span
                  className={`inline-block w-3 h-3 rounded-full mr-2 ${
                    value.is_active
                      ? 'bg-[radial-gradient(circle_at_center,#05FFE1,#23D4CC,#4C9AAF)]'
                      : 'bg-[radial-gradient(circle_at_center,#FF0505,#D42323,#AF4C4C)]'
                  }`}
                ></span>
                {value.is_active ? 'Open' : 'Closed'}
              </p>
            ),
          },
          { accessor: 'name', title: 'Donation Center Name', sortable: true },
          { accessor: 'location', title: 'Location', sortable: true },
          {
            accessor: 'manager_id',
            title: 'Manager',
            sortable: true,
            render: (value) => {
              return value?.manager
                ? value?.manager.first_name + ' ' + value?.manager.last_name
                : 'N/A';
            },
          },
          {
            accessor: 'region_id',
            title: 'Region',
            sortable: true,
            render: (value) => {
              return value?.region ? (
                <Tooltip label={value?.region.name}>
                  <span className="text-sm font-semibold text-gray-700">
                    {value?.region.code}
                  </span>
                </Tooltip>
              ) : (
                'N/A'
              );
            },
          },
          {
            accessor: 'opens_at',
            title: 'Operation Time',
            sortable: true,
            render: (value) => {
              return `${convertToAmPm(value.opens_at)} - ${convertToAmPm(
                value.closes_at
              )}`;
            },
          },
        ],
      }}
    />
  );
}
