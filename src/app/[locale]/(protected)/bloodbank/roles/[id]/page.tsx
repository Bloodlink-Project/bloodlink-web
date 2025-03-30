'use client';
import BloodBankRoleFormComponent from '@/components/bloodbank/roles/role-form';
import { useParams } from 'next/navigation';
import React from 'react';

export default function AddRole() {
  const { id } = useParams<{ id: string }>();

  return (
    <BloodBankRoleFormComponent
      id={decodeURIComponent(id)}
      mode={decodeURIComponent(id) === '+' ? 'create' : 'update'}
    />
  );
}
