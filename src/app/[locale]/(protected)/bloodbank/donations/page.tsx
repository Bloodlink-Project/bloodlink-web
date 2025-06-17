'use client';

import DonationList from '@/components/bloodbank/donations/donations-list';
import DetailHeader from '@/components/common/detail-header';
import { Stack } from '@mantine/core';
import React from 'react';

export default function Donations() {
  return (
    <Stack gap="xl">
      <DetailHeader
        config={{
          title: 'Donations',
          subTitle: 'View donations here',
        }}
      />

      <DonationList />
    </Stack>
  );
}
