'use client';

import { PendingApprovalBanner } from '@/components/hospital/dashboard/pending-approval';
import { useAppSelector } from '@/lib/hooks';
import { HospitalAccountStatus } from '@/lib/schemas/hospital/hospital.schema';
import React from 'react';
import Dashboard from '../../bloodbank/dashboard/page';

export default function Hospital() {
  const user = useAppSelector((state) => state.auth.user);

  if (user && user.hospital?.status === HospitalAccountStatus.Pending) {
    return (
      <div>
        <PendingApprovalBanner />
      </div>
    );
  }

  return <Dashboard />;
}
