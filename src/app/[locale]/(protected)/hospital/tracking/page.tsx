'use client';

import HospitalBloodUnitTransferTrackingList from '@/components/hospital/blood-units/movement/tracking-list';
import DetailHeader from '@/components/common/detail-header';
import { Stack } from '@mantine/core';
import React from 'react';

export default function TrackingPage() {
  return (
    <Stack gap="xl">
      <DetailHeader
        config={{
          title: 'Blood Unit Transfer Tracking',
          subTitle: 'Track blood units here',
        }}
      />
      <HospitalBloodUnitTransferTrackingList />
    </Stack>
  );
}
