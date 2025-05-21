'use client';

import DonationCentersList from '@/components/bloodbank/donation-centers/donation-centers-list';
import DetailHeader from '@/components/common/detail-header';
import { Stack } from '@mantine/core';
import React from 'react';

export default function DonationCenter() {
  return (
    <Stack gap="xl">
      <DetailHeader
        config={{
          title: 'Donation Centers',
          subTitle: 'View donation centers here',
        }}
      />

      <DonationCentersList />
    </Stack>
  );
}
