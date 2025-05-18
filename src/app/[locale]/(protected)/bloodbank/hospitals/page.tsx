'use client';

import DetailHeader from '@/components/common/detail-header';
import { Table } from '@/components/data-tables/table';
import { theme } from '@/config/theme';
import { useRouter } from '@/i18n/navigations';
import { useLazyGetHospitalsQuery } from '@/lib/api/hospital/hospital.api';
import { CollectionQuery } from '@/lib/entity/query';
import { useAppSelector } from '@/lib/hooks';
import { statusColors } from '@/shared/status-colors';
import { Badge, Stack } from '@mantine/core';
import React, { useCallback } from 'react';

export default function Hospitals() {
  const user = useAppSelector((state) => state.auth.user);
  // const { data } = useGetHospitalsQuery(undefined, { skip: !user });
  const router = useRouter();

  const [trigger, { data, isLoading, isFetching }] = useLazyGetHospitalsQuery();

  const onRequestChange = useCallback(
    async (collectionQuery: CollectionQuery) => {
      if (user) {
        await trigger(collectionQuery);
      }
    },
    [user, trigger]
  );

  return (
    <Stack gap="xl">
      <DetailHeader
        config={{
          title: 'Hospital Applications',
          subTitle: 'View hospital applications here',
        }}
      />

      <Table
        total={data?.search_options?.total_count ?? data?.items?.length}
        data={data?.items ?? []}
        onRequestChange={onRequestChange}
        config={{
          isFetching: isFetching || isLoading,
          showNewButton: false,
          baseUrl: `bloodbank/hospitals`,
          detailUrl: `bloodbank/hospitals/detail`,
          primaryColumn: [
            { label: 'Hospital name', value: 'name' },
            { label: 'Location', value: 'location' },
          ],
          showDelete: false,
          showActionColumn: true,
          columns: [
            {
              accessor: 'name',
              title: 'Hospital Name',
              sortable: true,
            },
            {
              accessor: 'location',
              title: 'Hospital Address',
              sortable: true,
            },
            {
              accessor: 'license_document',
              title: 'License Document',
              sortable: true,
              render: (value) => (
                <div className="cursor-pointer">
                  <Badge
                    color={theme?.colors?.primary?.[3]}
                    onClick={(e) => {
                      e.stopPropagation();
                      e.preventDefault();
                      router.push(
                        value?.license_document?.startsWith('http')
                          ? value?.license_document
                          : `https://${value?.license_document}`
                      );
                    }}
                  >
                    View Document
                  </Badge>
                </div>
              ),
            },
            {
              accessor: 'created_at',
              title: 'Requested At',
              sortable: true,
              render: (value) => {
                return new Date(value.created_at).toLocaleDateString();
              },
            },
            {
              accessor: 'status',
              title: 'Status',
              sortable: true,
              render: (value) => (
                <div className="cursor-pointer">
                  <Badge color={statusColors[value.status]}>
                    {value.status}
                  </Badge>
                </div>
              ),
            },
          ],
        }}
      />
    </Stack>
  );
}
