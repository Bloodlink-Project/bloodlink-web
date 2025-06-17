'use client';

import DonationCentersForm from '@/components/bloodbank/donation-centers/donation-centers-form';
import { useParams } from 'next/navigation';
import React from 'react';

export default function DonationCenterDetail() {
  const { id } = useParams<{ id: string }>();

  return <DonationCentersForm id={decodeURIComponent(id)} />;
}
