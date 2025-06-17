'use client';

import BloodUnitForm from '@/components/bloodbank/blood-units/blood-unit-form';
import { Title } from '@mantine/core';
import { useParams } from 'next/navigation';
import React from 'react';

export default function BloodUnit() {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <Title order={3} mb={8}>
        {id === '+' ? 'Create' : 'Update'} Blood Unit
      </Title>

      <BloodUnitForm id={decodeURIComponent(id)} />
    </div>
  );
}
