'use client';

import TransferLog from '@/components/bloodbank/blood-units/movement/transfer-log';
import DetailHeader from '@/components/common/detail-header';
import { Table } from '@/components/data-tables/table';
import { Link } from '@/i18n/navigations';
import { useBloodUnitMovementListQuery } from '@/lib/api/blood-unit/blood-unit-movement.api';
import { useBloodUnitListQuery } from '@/lib/api/blood-unit/blood-unit.api';
import { useAppSelector } from '@/lib/hooks';
import { OwningEntityType } from '@/lib/schemas/common/types';
import { LoadingOverlay, Stack, Title } from '@mantine/core';
import { IconLink } from '@tabler/icons-react';
import { useParams } from 'next/navigation';
import React from 'react';

export default function TrackingDetail() {
  const { id } = useParams<{ id: string }>();

  const config = {
    title: 'Tracking Detail',
    subTitle: 'View tracking details',
    showBack: true,
    backUrl: '/bloodbank/tracking',
  };

  const user = useAppSelector((state) => state.auth.user);

  const { data: movements } = useBloodUnitMovementListQuery(
    {
      tracking_id__eq: id,
    },
    { skip: !user }
  );

  const {
    data: bloodUnitItems,
    isFetching,
    isLoading,
  } = useBloodUnitListQuery(
    {
      id__in:
        movements?.items
          ?.filter((item) => item?.unit)
          .map((item) => item.unit?.id)
          .join(',') || '',
    },
    { skip: !user && movements?.items?.length !== 0 }
  );

  const movement = movements?.items?.find((m) => m.tracking_id === id);

  return (
    <Stack>
      <DetailHeader config={config} />
      <LoadingOverlay visible={!user} />

      {movement && (
        <Stack gap="xl">
          <TransferLog movement={movement} />

          <Title order={3}>Blood Unit Items</Title>
          <Table
            total={
              bloodUnitItems?.search_options?.total_count ??
              bloodUnitItems?.items?.length ??
              0
            }
            data={bloodUnitItems?.items ?? []}
            config={{
              isFetching: isFetching || isLoading,
              showNewButton: false,
              baseUrl: 'bloodbank/inventory',
              primaryColumn: [
                { label: 'Component Type', value: 'component_type' },
                { label: 'Component Type', value: 'blood_group' },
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
                          {value.donation?.blood_group} (
                          {value.donation?.quantity} ml)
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
                        {value?.current_location_type ===
                        OwningEntityType.BLOODBANK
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
        </Stack>
      )}
    </Stack>
  );
}
