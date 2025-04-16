'use client';

import React from 'react';
import { useAppSelector } from '@/lib/hooks';
import { Table } from '@/components/data-tables/table';
import { useDonationCentersListQuery } from '@/lib/api/donation-centers/donation-centers.api';
import { convertToAmPm } from '@/shared/date';

export default function DonationCentersList() {
  const user = useAppSelector((state) => state.auth.user);
  const { data } = useDonationCentersListQuery(undefined, {
    skip: !user,
  });

  return (
    <Table
      total={data?.items.length}
      data={data?.items ?? []}
      config={{
        showNewButton: true,
        baseUrl: 'bloodbank/donation-centers',
        primaryColumn: [
          { label: 'Status', value: 'status' },
          { label: 'Center Name', value: 'name' },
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
            accessor: 'opens_at',
            title: 'Operation Time',
            sortable: true,
            render: (value) => {
              return `${convertToAmPm(value.opens_at)} - ${convertToAmPm(
                value.closes_at
              )}`;
            },
          },
          {
            accessor: 'created_at',
            title: 'Date of Opening',
            sortable: true,
            render: (value) => {
              return new Date(value.created_at).toLocaleDateString();
            },
          },
        ],
      }}
    />
  );
}
