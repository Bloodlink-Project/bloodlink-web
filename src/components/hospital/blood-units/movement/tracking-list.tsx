'use client';

import React, { useCallback, useMemo } from 'react';
import { useAppSelector } from '@/lib/hooks';
import { Table } from '@/components/data-tables/table';
import { notifications } from '@mantine/notifications';
import { CollectionQuery } from '@/lib/entity/query';
import {
  useDeleteBloodUnitMovementMutation,
  useLazyBloodUnitMovementListQuery,
} from '@/lib/api/blood-unit/blood-unit-movement.api';
import { BloodUnitMovement } from '@/lib/schemas/blood-units/blood-unit-movement.schema';
import { getLocationName, getStatusColor } from './utils';
import { Badge } from '@mantine/core';

export default function TransferTrackingList() {
  const user = useAppSelector((state) => state.auth.user);
  const [trigger, { data, isFetching, isLoading }] =
    useLazyBloodUnitMovementListQuery();
  const [deleteBloodUnit] = useDeleteBloodUnitMovementMutation();

  const onRequestChange = useCallback(
    async (collectionQuery: CollectionQuery) => {
      if (user) {
        await trigger({
          ...collectionQuery,
          to_hospital_id__eq: user?.hospital?.id,
          from_hospital_id__eq: user?.hospital?.id,
        });
      }
    },
    [user, trigger]
  );

  const onDelete = async (id: string) => {
    try {
      await deleteBloodUnit(id).unwrap();
      notifications.show({
        message: 'Blood unit deleted successfully',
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

  const grouped = useMemo(() => {
    const groupedData: Record<string, any> = {};

    data?.items?.forEach((item) => {
      const key = item.tracking_id || 'Unknown';

      if (!groupedData[key]) {
        groupedData[key] = {
          ...item,
          originalId: item.id,
          id: item.tracking_id,
          itemCount: 1,
        };
      } else {
        groupedData[key].itemCount += 1;
      }
    });

    return Object.values(groupedData);
  }, [data]);

  return (
    <Table
      total={grouped?.length ?? 0}
      onRequestChange={onRequestChange}
      onDelete={onDelete}
      data={grouped ?? []}
      config={{
        isFetching: isFetching || isLoading,
        showNewButton: false,
        baseUrl: 'hospital/tracking',
        primaryColumn: [{ value: 'status', label: 'Status' }],
        showActionColumn: true,
        showEdit: false,
        showSearch: false,
        columns: [
          {
            accessor: 'tracking_id',
            title: 'Tracking ID',
            sortable: true,
          },
          {
            accessor: 'from_type',
            title: 'From',
            sortable: true,
            render: (item: BloodUnitMovement) => {
              return <span>{getLocationName(item, true)}</span>;
            },
          },

          {
            accessor: 'to_type',
            title: 'To',
            sortable: true,
            render: (item: BloodUnitMovement) => {
              return <span>{getLocationName(item, false)}</span>;
            },
          },
          {
            accessor: 'itemCount',
            title: 'Items',
            sortable: true,
          },
          {
            accessor: 'status',
            title: 'Status',
            sortable: true,
            render: (item: BloodUnitMovement) => {
              return (
                <Badge color={getStatusColor(item.status)}>{item.status}</Badge>
              );
            },
          },
        ],
      }}
    />
  );
}
