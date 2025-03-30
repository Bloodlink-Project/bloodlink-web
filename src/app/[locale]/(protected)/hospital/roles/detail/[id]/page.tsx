'use client';
import HospitalRoleFormComponent from '@/components/hospital/roles/role-form';
import { useParams } from 'next/navigation';
import React from 'react';

export default function RoleDetail() {
  const { id } = useParams<{ id: string }>();

  return (
    <HospitalRoleFormComponent
      id={decodeURIComponent(id)}
      mode={decodeURIComponent(id) === '+' ? 'create' : 'update'}
    />
  );
}
