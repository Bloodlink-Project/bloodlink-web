'use client';
import BloodTestTypeFormComponent from '@/components/bloodbank/blood-test-types/blood-test-type-form';
import { useParams } from 'next/navigation';
import React from 'react';

export default function BloodTestTypeForm() {
  const { id } = useParams<{ id: string }>();

  return (
    <BloodTestTypeFormComponent
      mode={decodeURIComponent(id) === '+' ? 'create' : 'update'}
      id={decodeURIComponent(id)}
    />
  );
}
