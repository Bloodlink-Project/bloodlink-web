'use client';
import BloodResponseForm from '@/components/bloodbank/blood-request/blood-response-form';
import { useBloodRequestReadQuery } from '@/lib/api/blood-request/blood-request.api';
import { useBloodUnitListQuery } from '@/lib/api/blood-unit/blood-unit.api';
import { useAppSelector } from '@/lib/hooks';
import { useParams } from 'next/navigation';
import React from 'react';

export default function BloodRequestForm() {
  const { id } = useParams<{ id: string }>();

  const user = useAppSelector((state) => state.auth.user);
  const { data: bloodUnit } = useBloodUnitListQuery(undefined, { skip: !user });
  const { data: request } = useBloodRequestReadQuery(id, {
    skip: !user,
  });

  return (
    <>
      {bloodUnit && request && (
        <BloodResponseForm
          onSubmit={() => {}}
          availableBloodUnits={bloodUnit?.items}
          bloodRequest={request}
        />
      )}
    </>
  );
}
