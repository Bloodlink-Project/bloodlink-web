'use client';

import DetailHeader from '@/components/common/detail-header';
import { Table } from '@/components/data-tables/table';
import { mockBloodRequests } from '@/mock/blood-requests';
import { Stack } from '@mantine/core';
import React from 'react';

export default function Requests() {
  return (
    <Stack gap="xl">
      <DetailHeader
        config={{
          title: 'Blood Supply Requests',
          subTitle: 'View your blood supply requests here',
        }}
      />

      <Table
        total={mockBloodRequests.length}
        data={mockBloodRequests}
        config={{
          baseUrl: `hospital/requests`,
          detailUrl: `hospital/requests/detail`,
          primaryColumn: [
            { label: 'Request', value: 'request' },
            { label: 'Blood Type', value: 'blood_type' },
          ],
          showActionColumn: true,
          columns: [
            {
              accessor: 'status',
              title: 'Status',
              sortable: true,
            },
            {
              accessor: 'blood_type',
              title: 'Blood Type',
              sortable: true,
            },
            {
              accessor: 'blood_unit',
              title: 'Blood Unit (ml)',
              sortable: true,
            },
            {
              accessor: 'priority',
              title: 'Priority',
              sortable: true,
            },
            {
              accessor: 'created_at',
              title: 'Requested At',
              sortable: true,
            },
          ],
        }}
      />
    </Stack>
  );
}
