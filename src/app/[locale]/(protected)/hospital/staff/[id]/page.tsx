'use client';
import HospitalStaffFormComponent from '@/components/hospital/staff-management/staff-form';
import { useParams } from 'next/navigation';
import React from 'react';

export default function AddStaff() {
  const { id } = useParams<{ id: string }>();

  return (
    <HospitalStaffFormComponent
      mode={decodeURIComponent(id) === '+' ? 'create' : 'update'}
      id={decodeURIComponent(id)}
    />
  );
}
