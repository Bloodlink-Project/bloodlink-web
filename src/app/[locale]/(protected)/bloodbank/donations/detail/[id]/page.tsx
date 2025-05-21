'use client';

import BloodDonationDetail from '@/components/bloodbank/donations/donations-detail';
import { useParams } from 'next/navigation';
import React from 'react';

export default function DonationDetail() {
  const { id } = useParams<{ id: string }>();

  return <BloodDonationDetail id={decodeURIComponent(id)} />;
}
