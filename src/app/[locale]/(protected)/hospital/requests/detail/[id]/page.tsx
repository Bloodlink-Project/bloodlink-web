'use client';
import BloodRequestFormComponent from '@/components/hospital/blood-request/blood-request-form';
import { useParams } from 'next/navigation';
import React from 'react';

export default function BloodRequestForm() {
  const { id } = useParams<{ id: string }>();

  return (
    <BloodRequestFormComponent
      mode={decodeURIComponent(id) === '+' ? 'create' : 'update'}
      id={decodeURIComponent(id) === '+' ? undefined : decodeURIComponent(id)}
    />
  );
}
