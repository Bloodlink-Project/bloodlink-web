'use client';

import React, { useCallback } from 'react';
import { useAppSelector } from '@/lib/hooks';
import { Table } from '@/components/data-tables/table';
import {
  useDeleteBloodUnitMutation,
  useLazyBloodUnitListQuery,
} from '@/lib/api/blood-unit/blood-unit.api';
import { notifications } from '@mantine/notifications';
import { CollectionQuery } from '@/lib/entity/query';
import { OwningEntityType } from '@/lib/schemas/common/types';
import Link from 'next/link';
import { IconLink } from '@tabler/icons-react';

export default function BloodUnitList({ inStock }: { inStock?: boolean }) {
  const user = useAppSelector((state) => state.auth.user);
  const [trigger, { data, isFetching, isLoading }] =
    useLazyBloodUnitListQuery();
  const [deleteBloodUnit] = useDeleteBloodUnitMutation();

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
      await deleteBloodUnit(id).unwrap();
      notifications.show({
        message: 'BloodUnit deleted successfully',
        color: 'green',
      });
    } catch (error) {
      console.log(error);
      notifications.show({
        message: 'Failed to delete blood-unit',
        color: 'red',
      });
    }
  };

  return (
    <Table
      total={data?.search_options?.total_count ?? data?.items?.length ?? 0}
      onRequestChange={onRequestChange}
      onDelete={onDelete}
      data={
        inStock
          ? (data?.items ?? []).filter(
              (item) =>
                item.current_bloodbank_id === user?.region?.id &&
                item.current_location_type === OwningEntityType.BLOODBANK
            )
          : data?.items ?? []
      }
      config={{
        isFetching: isFetching || isLoading,
        showNewButton: false,
        baseUrl: 'bloodbank/inventory',
        primaryColumn: [{ label: 'Component Type', value: 'component_type' }],
        showActionColumn: true,
        columns: [
          {
            accessor: 'component_type',
            title: 'Component Type',
            sortable: true,
            render: (value) => (
              <p
                className={`font-semibold text-[#22BBE4]'
                }`}
              >
                <span
                  className={`inline-block w-3 h-3 rounded-full mr-2 bg-[radial-gradient(circle_at_center,#05FFE1,#23D4CC,#4C9AAF)]`}
                ></span>
                {value.component_type}
              </p>
            ),
          },
          {
            accessor: 'quantity',
            title: 'Quantity (ml)',
            sortable: true,
          },
          {
            accessor: 'expiry_date',
            title: 'Expiry Date',
            sortable: true,
            render: (value) => {
              return new Date(value.expiry_date).toLocaleDateString();
            },
          },
          {
            accessor: 'donation_id',
            title: 'Donation',
            sortable: true,
            render: (value) => {
              return (
                <Link
                  href={`/bloodbank/donations/detail/${value.donation_id}`}
                  onClick={(e) => e.stopPropagation()}
                  className="flex gap-3"
                >
                  <span>
                    {value.donation?.blood_group} ({value.donation?.quantity}{' '}
                    ml)
                  </span>
                  <IconLink
                    size={16}
                    className="inline-block ml-1 text-gray-500 hover:text-gray-700"
                  />
                </Link>
              );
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
                    : value?.current_hospital?.name}
                </p>
              ) : (
                `${value?.current_bloodbank?.name}`
              );
            },
          },
        ],
      }}
    />
  );
}
