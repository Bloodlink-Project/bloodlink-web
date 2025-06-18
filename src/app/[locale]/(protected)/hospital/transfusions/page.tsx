'use client';

import {
  getBloodComponentColorTheme,
  getBloodGroupColor,
} from '@/components/bloodbank/blood-units/utils';
import DetailHeader from '@/components/common/detail-header';
import { Table } from '@/components/data-tables/table';
import {
  useDeleteTransfusionMutation,
  useLazyTransfusionListQuery,
} from '@/lib/api/transfusion/transfusion.api';
import { CollectionQuery } from '@/lib/entity/query';
import { useAppSelector } from '@/lib/hooks';
import { getFormattedDate } from '@/shared/date';

import { Flex, Group, Pill, Stack } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import React, { useCallback } from 'react';

export default function Requests() {
  const user = useAppSelector((state) => state.auth.user);
  const [trigger, { data, isLoading, isFetching }] =
    useLazyTransfusionListQuery();
  const [deleteTransfusion] = useDeleteTransfusionMutation();

  const onRequestChange = useCallback(
    async (collectionQuery: CollectionQuery) => {
      if (user) {
        await trigger({
          ...collectionQuery,
          hospital_id__eq: user?.hospital?.id,
          join_by_and: true,
        });
      }
    },
    [user, trigger]
  );

  const onDelete = async (id: string) => {
    try {
      await deleteTransfusion(id).unwrap();
      notifications.show({
        message: 'Transfusion deleted successfully',
        color: 'green',
      });
    } catch (error) {
      console.log(error);
      notifications.show({
        message: 'Failed to delete transfusion',
        color: 'red',
      });
    }
  };

  return (
    <Stack gap="xl">
      <DetailHeader
        config={{
          title: 'Transfusions',
          subTitle: 'View recorded blood transfusions here',
        }}
      />

      <Table
        total={data?.search_options?.total_count ?? data?.items?.length ?? 0}
        data={data?.items ?? []}
        onDelete={onDelete}
        onRequestChange={onRequestChange}
        config={{
          isFetching: isFetching || isLoading,
          baseUrl: `hospital/transfusions`,
          detailUrl: `hospital/transfusions/detail`,
          primaryColumn: [{ label: 'Blood Group', value: 'blood_group' }],
          showActionColumn: true,
          columns: [
            {
              accessor: 'blood_group',
              title: 'Blood Group',
              render: (value) => {
                return (
                  <Group gap="xs">
                    <Pill
                      size="sm"
                      c="white"
                      style={{
                        backgroundColor: getBloodGroupColor(value.blood_group),
                        fontWeight: 600,
                      }}
                    >
                      {value.blood_group}
                    </Pill>
                  </Group>
                );
              },
            },
            {
              accessor: 'usage_date',
              title: 'Date of Transfusion',
              render: (value) => {
                return getFormattedDate(value.created_at);
              },
            },
            {
              accessor: 'patient',
              title: 'Patient',
              render: (value) => {
                return `${value.patient.first_name ?? ''} ${
                  value.patient.last_name ?? ''
                }`;
              },
            },
            {
              accessor: 'units',
              title: 'Units Transfused',
              render: (value) => {
                return (
                  <Flex gap="xs" className="flex-col">
                    {value.units.map((unit) => {
                      const { background, foreground, borderColor } =
                        getBloodComponentColorTheme(unit.component_type);

                      return (
                        <Pill
                          key={unit.id}
                          size="sm"
                          w="fit-content"
                          c={foreground}
                          style={{
                            backgroundColor: background,
                            color: foreground,
                            borderColor: borderColor,
                            fontWeight: 600,
                          }}
                        >
                          {unit.component_type} ({unit.quantity} ml)
                        </Pill>
                      );
                    })}
                  </Flex>
                );
              },
            },
          ],
        }}
      />
    </Stack>
  );
}
