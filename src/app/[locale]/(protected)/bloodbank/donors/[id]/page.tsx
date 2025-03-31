'use client';
import DonorFormComponent from '@/components/bloodbank/donors/donor-form';
import { useParams } from 'next/navigation';
import React from 'react';

export default function DonorForm() {
  const { id } = useParams<{ id: string }>();

  return (
    <DonorFormComponent
      mode={decodeURIComponent(id) === '+' ? 'create' : 'update'}
      id={decodeURIComponent(id)}
    />
  );
}
