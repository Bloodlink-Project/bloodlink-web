'use client';

import DonationTransferTrackingList from '@/components/bloodbank/donations/movement/tracking-list';
import BloodUnitTransferTrackingList from '@/components/bloodbank/blood-units/movement/tracking-list';
import DetailHeader from '@/components/common/detail-header';
import { Stack } from '@mantine/core';
import React from 'react';

export default function TrackingPage() {
  return (
    <Stack gap="xl">
      <DetailHeader
        config={{
          title: 'Donation Transfer Tracking',
          subTitle: 'Track donations here',
        }}
      />

      <DonationTransferTrackingList />

      <DetailHeader
        config={{
          title: 'Blood Unit Transfer Tracking',
          subTitle: 'Track blood units here',
        }}
      />
      <BloodUnitTransferTrackingList />
    </Stack>
  );
}
