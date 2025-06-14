'use client';

import DetailHeader from '@/components/common/detail-header';
import { Stack } from '@mantine/core';
import React from 'react';

export default function PredictionAndRecommendations() {
  return (
    <Stack gap="xl">
      <DetailHeader
        config={{
          title: 'Blood Demand Forecast',
          subTitle: 'View blood demand predictions here',
        }}
      />
    </Stack>
  );
}
