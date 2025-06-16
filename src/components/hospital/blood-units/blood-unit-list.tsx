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

export default function HospitalBloodUnitList() {
  const user = useAppSelector((state) => state.auth.user);
  const [trigger, { data, isFetching, isLoading }] =
    useLazyBloodUnitListQuery();
  const [deleteBloodUnit] = useDeleteBloodUnitMutation();

  const onRequestChange = useCallback(
    async (collectionQuery: CollectionQuery) => {
      if (user) {
        await trigger({
          ...collectionQuery,
          current_location_type__eq: OwningEntityType.HOSPITAL,
          current_hospital_id__eq: user?.hospital?.id,
        });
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
        data?.items?.filter(
          (item) => item.current_hospital_id === user?.hospital?.id
        ) ?? []
      }
      config={{
        isFetching: isFetching || isLoading,
        showNewButton: false,
        baseUrl: 'hospital/inventory',
        primaryColumn: [
          { label: 'Component Type', value: 'component_type' },
          { label: 'Quantity', value: 'quantity' },
          { label: 'Location', value: 'current_location_type' },
        ],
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
