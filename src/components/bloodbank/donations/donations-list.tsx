'use client';

import React, { useCallback } from 'react';
import { useAppSelector } from '@/lib/hooks';
import { Table } from '@/components/data-tables/table';
import {
  useDeleteDonationMutation,
  useLazyDonationListQuery,
} from '@/lib/api/donation/donation.api';
import { notifications } from '@mantine/notifications';
import { CollectionQuery } from '@/lib/entity/query';
import { OwningEntityType } from '@/lib/schemas/common/types';

export default function DonationList() {
  const user = useAppSelector((state) => state.auth.user);
  const [trigger, { data, isFetching, isLoading }] = useLazyDonationListQuery();
  const [deleteDonation] = useDeleteDonationMutation();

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
      await deleteDonation(id).unwrap();
      notifications.show({
        message: 'Donation deleted successfully',
        color: 'green',
      });
    } catch (error) {
      console.log(error);
      notifications.show({
        message: 'Failed to delete donation',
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
        baseUrl: 'bloodbank/donations',
        primaryColumn: [
          { label: 'Center Name', value: 'name' },
          { label: 'Location', value: 'location' },
        ],
        showActionColumn: true,
        columns: [
          {
            accessor: 'blood_group',
            title: 'Blood Group',
            sortable: true,
            render: (value) => (
              <p
                className={`font-semibold text-[#22BBE4]'
                }`}
              >
                <span
                  className={`inline-block w-3 h-3 rounded-full mr-2 bg-[radial-gradient(circle_at_center,#05FFE1,#23D4CC,#4C9AAF)]`}
                ></span>
                {value.blood_group}
              </p>
            ),
          },
          {
            accessor: 'quantity',
            title: 'Quantity (ml)',
            sortable: true,
          },
          {
            accessor: 'collection_date',
            title: 'Collection Date',
            sortable: true,
            render: (value) => {
              return new Date(value.collection_date).toLocaleDateString();
            },
          },
          {
            accessor: 'donor_id',
            title: 'Donor',
            sortable: true,
            render: (value) => {
              return value?.donor
                ? value?.donor.first_name + ' ' + value?.donor.last_name
                : 'N/A';
            },
          },
          {
            accessor: 'current_location_type',
            title: 'Current Location',
            sortable: true,
            render: (value) => {
              return value?.current_location_type ? (
                <p className={`font-semibold text-[#22BBE4]`}>
                  <span
                    className={`inline-block w-3 h-3 rounded-full mr-2 bg-[radial-gradient(circle_at_center,#05FFE1,#23D4CC,#4C9AAF)]`}
                  ></span>
                  {value?.current_location_type === OwningEntityType.BLOODBANK
                    ? value?.current_bloodbank?.name
                    : value?.current_collection_center?.name}
                </p>
              ) : (
                `${value?.collection_center?.name} (Collection Site)`
              );
            },
          },
        ],
      }}
    />
  );
}
