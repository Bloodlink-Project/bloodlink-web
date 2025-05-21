'use client';

import { LoadingOverlay, Stack } from '@mantine/core';

import { useAppSelector } from '@/lib/hooks';
import { useDonationReadQuery } from '@/lib/api/donation/donation.api';
import DetailHeader from '@/components/common/detail-header';
import DonationMovementTracker from './donation-movement-tracker';
import { DonationOverview } from './donation-overview';
import { mockDonation } from '@/mock/donation';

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
          <DonationMovementTracker donation={donation} />
          <DonationMovementTracker donation={mockDonation} />
        </Stack>
      )}
    </Stack>
  );
}
