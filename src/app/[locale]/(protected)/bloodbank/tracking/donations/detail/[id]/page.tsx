'use client';

import TransferLog from '@/components/bloodbank/donations/movement/transfer-log';
import DetailHeader from '@/components/common/detail-header';
import { Table } from '@/components/data-tables/table';
import { useDonationMovementListQuery } from '@/lib/api/donation/donation-movement.api';
import { useDonationListQuery } from '@/lib/api/donation/donation.api';
import { useAppSelector } from '@/lib/hooks';
import { LoadingOverlay, Stack, Title } from '@mantine/core';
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

  const { data: movements } = useDonationMovementListQuery(
    {
      tracking_id__eq: id,
    },
    { skip: !user }
  );

  const {
    data: donationItems,
    isFetching,
    isLoading,
  } = useDonationListQuery(
    {
      id__in:
        movements?.items
          ?.filter((item) => item?.donation)
          .map((item) => item.donation?.id)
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

          <Title order={3}>Donation Items</Title>
          <Table
            total={
              donationItems?.search_options?.total_count ??
              donationItems?.items?.length ??
              0
            }
            data={donationItems?.items ?? []}
            config={{
              isFetching: isFetching || isLoading,
              showNewButton: false,
              showSearch: false,
              baseUrl: 'bloodbank/donations',
              primaryColumn: [
                { label: 'Center Name', value: 'name' },
                { label: 'Location', value: 'location' },
              ],
              showActionColumn: false,
              columns: [
                {
                  accessor: 'blood_group',
                  title: 'Blood Group',
                  sortable: true,
                  render: (value) => (
                    <p
                      className={`font-semibold text-[#22BBE4]'
                          }`}
                    >
                      <span
                        className={`inline-block w-3 h-3 rounded-full mr-2 bg-[radial-gradient(circle_at_center,#05FFE1,#23D4CC,#4C9AAF)]`}
                      ></span>
                      {value.blood_group}
                    </p>
                  ),
                },
                {
                  accessor: 'quantity',
                  title: 'Quantity (ml)',
                  sortable: true,
                },
                {
                  accessor: 'collection_date',
                  title: 'Collection Date',
                  sortable: true,
                  render: (value) => {
                    return new Date(value.collection_date).toLocaleDateString();
                  },
                },
                {
                  accessor: 'donor_id',
                  title: 'Donor',
                  sortable: true,
                  render: (value) => {
                    return value?.donor
                      ? value?.donor.first_name + ' ' + value?.donor.last_name
                      : 'N/A';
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
                        {value?.current_location_type}
                      </p>
                    ) : (
                      value?.collection_center?.name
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
