'use client';

import { LoadingOverlay, Stack } from '@mantine/core';

import { useAppSelector } from '@/lib/hooks';
import { useBloodUnitReadQuery } from '@/lib/api/blood-unit/blood-unit.api';
import DetailHeader from '@/components/common/detail-header';
import { HospitalBloodUnitOverview } from './blood-unit-overview';
import HospitalBloodUnitMovementTracker from './movement/blood-unit-movement-tracker';

export default function HospitalBloodUnitDetail({ id }: { id: string }) {
  const config = {
    title: 'Blood Unit',
    subTitle: 'View blood unit details',
    showBack: true,
    backUrl: '/bloodbank/inventory',
  };

  const user = useAppSelector((state) => state.auth.user);

  const { data: bloodUnit } = useBloodUnitReadQuery(id ?? '', {
    skip: id === '+' || !id || !user,
  });

  return (
    <Stack>
      <DetailHeader config={config} />
      <LoadingOverlay visible={!bloodUnit} />

      {bloodUnit && (
        <Stack gap="xl">
          <HospitalBloodUnitOverview bloodUnit={bloodUnit} />
          <HospitalBloodUnitMovementTracker bloodUnit={bloodUnit} />
        </Stack>
      )}
    </Stack>
  );
}
