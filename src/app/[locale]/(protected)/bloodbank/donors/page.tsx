'use client';

import DetailHeader from '@/components/common/detail-header';
import { Table } from '@/components/data-tables/table';
import { useGetHospitalsQuery } from '@/lib/api/hospital/hospital.api';
import { useAppSelector } from '@/lib/hooks';
import { mockDonors } from '@/mock/donors';
import { Stack } from '@mantine/core';
import React from 'react';

export default function Donors() {
  const user = useAppSelector((state) => state.auth.user);
  const { data } = useGetHospitalsQuery(undefined, { skip: !user });

  return (
    <Stack gap="xl">
      <DetailHeader
        config={{
          title: 'Donors',
          subTitle: 'View donors here',
        }}
      />

      <Table
        total={data?.items?.length}
        data={mockDonors ?? []}
        config={{
          baseUrl: `bloodbank/donors`,
          detailUrl: `bloodbank/donors/detail`,
          primaryColumn: [
            { label: 'Donor name', value: 'name' },
            { label: 'Status', value: 'status' },
          ],
          showActionColumn: true,
          columns: [
            {
              accessor: 'name',
              title: 'Donor Name',
              sortable: true,
              render: (row: any) => {
                return `${row.first_name} ${row.last_name}`;
              },
            },

            {
              accessor: 'gender',
              title: 'Gender',
              sortable: true,
            },

            {
              accessor: 'blood_group',
              title: 'Blood Group',
              sortable: true,
            },

            {
              accessor: 'date_of_birth',
              title: 'Date of Birth',
              sortable: true,
            },

            {
              accessor: 'last_donation_date',
              title: 'Last Donation',
              sortable: true,
            },

            {
              accessor: 'location',
              title: 'Address',
              sortable: true,
            },
          ],
        }}
      />
    </Stack>
  );
}
