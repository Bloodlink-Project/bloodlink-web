'use client';
import BloodBankStaffFormComponent from '@/components/bloodbank/staff-management/staff-form';
import { useParams } from 'next/navigation';
import React from 'react';

export default function AddStaff() {
  const { id } = useParams<{ id: string }>();

  return (
    <BloodBankStaffFormComponent
      mode={decodeURIComponent(id) === '+' ? 'create' : 'update'}
      id={decodeURIComponent(id)}
    />
  );
}
