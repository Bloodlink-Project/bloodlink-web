'use client';

import TestForm from '@/components/bloodbank/blood-tests/test-form';
import { Title } from '@mantine/core';
import { useParams } from 'next/navigation';
import React from 'react';

export default function BloodTest() {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <Title order={3} mb={8}>
        {id === '+' ? 'Create' : 'Update'} Test Result
      </Title>

      <TestForm id={decodeURIComponent(id)} />
    </div>
  );
}
