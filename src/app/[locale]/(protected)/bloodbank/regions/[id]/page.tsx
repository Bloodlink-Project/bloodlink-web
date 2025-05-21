'use client';
import BloodBankRegionForm from '@/components/bloodbank/regions/region-form';
import { useParams } from 'next/navigation';
import React from 'react';

export default function AddRole() {
  const { id } = useParams<{ id: string }>();

  return <BloodBankRegionForm id={decodeURIComponent(id)} />;
}
