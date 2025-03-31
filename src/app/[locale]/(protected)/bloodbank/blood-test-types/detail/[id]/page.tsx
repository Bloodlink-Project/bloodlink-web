'use client';
import BloodBankStaffFormComponent from '@/components/bloodbank/staff-management/staff-form';
import { useParams } from 'next/navigation';
import React from 'react';

export default function DonorDetail() {
  const { id } = useParams<{ id: string }>();

  return (
    <BloodBankStaffFormComponent
      id={decodeURIComponent(id)}
      mode={decodeURIComponent(id) === '+' ? 'create' : 'update'}
    />
  );
}
