'use client';

import { getBloodGroupColor } from '@/components/bloodbank/blood-units/utils';
import DetailHeader from '@/components/common/detail-header';
import { Table } from '@/components/data-tables/table';
import {
  getPriorityColor,
  getStatusColor,
} from '@/components/hospital/blood-request/utils';
import { Link } from '@/i18n/navigations';
import {
  useDeleteBloodRequestMutation,
  useLazyBloodRequestListQuery,
} from '@/lib/api/blood-request/blood-request.api';
import { CollectionQuery } from '@/lib/entity/query';
import { useAppSelector } from '@/lib/hooks';
import { BloodRequestStatus } from '@/lib/schemas/common/types';
import { getFormattedDate } from '@/shared/date';

import { Badge, Flex, Group, Pill, Stack } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { IconLink } from '@tabler/icons-react';
import React, { useCallback } from 'react';

export default function Requests() {
  const user = useAppSelector((state) => state.auth.user);
  const [trigger, { data, isLoading, isFetching }] =
    useLazyBloodRequestListQuery();
  const [deleteBloodRequest] = useDeleteBloodRequestMutation();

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
      await deleteBloodRequest(id).unwrap();
      notifications.show({
        message: 'Blood request deleted successfully',
        color: 'green',
      });
    } catch (error) {
      console.log(error);
      notifications.show({
        message: 'Failed to delete blood request',
        color: 'red',
      });
    }
  };

  return (
    <Stack gap="xl">
      <DetailHeader
        config={{
          title: 'Blood Supply Requests',
          subTitle: 'View your blood supply requests here',
        }}
      />

      <Table
        total={data?.search_options?.total_count ?? data?.items?.length ?? 0}
        data={data?.items ?? []}
        onDelete={onDelete}
        onRequestChange={onRequestChange}
        config={{
          isFetching: isFetching || isLoading,
          baseUrl: `hospital/requests`,
          detailUrl: `hospital/requests/detail`,
          primaryColumn: [{ label: 'Status', value: 'status' }],
          showActionColumn: true,
          columns: [
            {
              accessor: 'status',
              title: 'Status',
              sortable: true,
              render: (value) => {
                if (!value.status) return '-';

                return (
                  <Flex>
                    <Badge
                      variant="light"
                      color={getStatusColor(value.status)}
                      size="sm"
                      radius="md"
                    >
                      {value.status.charAt(0).toUpperCase() +
                        value.status.slice(1).replace('_', ' ')}
                    </Badge>

                    {value?.status === BloodRequestStatus.APPROVED &&
                      value?.response &&
                      value?.response?.length > 0 && (
                        <Link
                          href={`/hospital/tracking/detail/${value?.response?.[0]?.tracking_id}`}
                          onClick={(e) => e.stopPropagation()}
                          className="flex gap-3"
                        >
                          <IconLink
                            size={16}
                            className="inline-block ml-1 text-gray-500 hover:text-gray-700"
                          />
                        </Link>
                      )}
                  </Flex>
                );
              },
            },
            {
              accessor: 'blood_group',
              title: 'Blood Group',
              render: (value) => {
                if (!value.items || value.items.length === 0) return '-';

                const bloodGroups = value.items.map((item) => item.blood_group);
                const uniqueBloodGroups = [...new Set(bloodGroups)];

                return (
                  <Group gap="xs">
                    {uniqueBloodGroups.map((bloodGroup, index) => (
                      <Pill
                        key={index}
                        size="sm"
                        c="white"
                        style={{
                          backgroundColor: getBloodGroupColor(bloodGroup),
                          fontWeight: 600,
                        }}
                      >
                        {bloodGroup}
                      </Pill>
                    ))}
                  </Group>
                );
              },
            },
            {
              accessor: 'blood_unit',
              title: 'Blood Unit (450 ml)',
              render: (value) => {
                return (
                  value.items?.reduce(
                    (total, item) => total + item.quantity,
                    0
                  ) || '-'
                );
              },
            },
            {
              accessor: 'priority',
              title: 'Priority',
              render: (value) => {
                if (!value.items || value.items.length === 0) return '-';

                const priorities = value.items.map((item) => item.priority);
                const uniquePriorities = [...new Set(priorities)];

                return (
                  <Group gap="xs">
                    {uniquePriorities.map((priority, index) => (
                      <Badge
                        key={index}
                        variant="filled"
                        color={getPriorityColor(priority)}
                        size="sm"
                        radius="md"
                      >
                        {priority}
                      </Badge>
                    ))}
                  </Group>
                );
              },
            },
            {
              accessor: 'created_at',
              title: 'Requested At',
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
