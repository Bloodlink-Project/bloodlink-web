'use client';

import { LoadingOverlay, Stack } from '@mantine/core';

import { useAppSelector } from '@/lib/hooks';
import { useDonationReadQuery } from '@/lib/api/donation/donation.api';
import DetailHeader from '@/components/common/detail-header';
import { DonationOverview } from './donation-overview';
import DonationMovementTracker from './movement/donation-movement-tracker';
import DonationTestComponent from '../blood-tests/test-component';
import DonationBloodUnitsComponent from '../blood-units/blood-unit-component';

export default function BloodDonationDetail({ id }: { id: string }) {
  const config = {
    title: 'Donation Detail',
    subTitle: 'View donation details',
    showBack: true,
    backUrl: '/bloodbank/donations',
  };

  const user = useAppSelector((state) => state.auth.user);

  const { data: donation } = useDonationReadQuery(id ?? '', {
    skip: id === '+' || !id || !user,
  });

  return (
    <Stack>
      <DetailHeader config={config} />
      <LoadingOverlay visible={!donation} />

      {donation && (
        <Stack gap="xl">
          <DonationOverview donation={donation} />
          <DonationTestComponent donation={donation} />
          <DonationBloodUnitsComponent donation={donation} />
          <DonationMovementTracker donation={donation} />
        </Stack>
      )}
    </Stack>
  );
}
