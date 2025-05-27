'use client';

import TransferTrackingList from '@/components/bloodbank/donations/movement/tracking-list';
import DetailHeader from '@/components/common/detail-header';
import { Stack } from '@mantine/core';
import React from 'react';

export default function TrackingPage() {
  return (
    <Stack gap="xl">
      <DetailHeader
        config={{
          title: 'Transfer Tracking',
          subTitle: 'Track donation transfers here',
        }}
      />

      <TransferTrackingList />
    </Stack>
  );
}
