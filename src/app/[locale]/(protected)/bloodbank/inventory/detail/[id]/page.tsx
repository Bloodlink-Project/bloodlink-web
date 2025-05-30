'use client';

import BloodUnitDetail from '@/components/bloodbank/blood-units/blood-unit-detail';
import { useParams } from 'next/navigation';
import React from 'react';

export default function BloodUnitDetailPage() {
  const { id } = useParams<{ id: string }>();

  return <BloodUnitDetail id={decodeURIComponent(id)} />;
}
