'use client';

import BloodDonationForm from '@/components/bloodbank/donations/donations-form';
import { useParams } from 'next/navigation';
import React from 'react';

export default function DonationForm() {
  const { id } = useParams<{ id: string }>();

  return <BloodDonationForm id={decodeURIComponent(id)} />;
}
