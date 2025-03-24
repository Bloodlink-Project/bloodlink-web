'use client';
import StaffFormComponent from '@/components/hospital/staff-management/staff-form';
import { useParams } from 'next/navigation';
import React from 'react';

export default function StaffForm() {
  const { id } = useParams<{ id: string }>();

  return (
    <StaffFormComponent
      mode={decodeURIComponent(id) === '+' ? 'create' : 'update'}
    />
  );
}
