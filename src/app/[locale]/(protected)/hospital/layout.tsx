'use client';

import { Shell } from '@/components/common/shell';
import { useRouter } from '@/i18n/navigations';
import { useAppSelector } from '@/lib/hooks';
import { AccountType } from '@/lib/schemas/common/types';
import { PermissionString } from '@/lib/schemas/role/role.schema';
import { LoadingOverlay } from '@mantine/core';
import React, { useEffect } from 'react';

const menu = [
  {
    label: 'Dashboard',
    url: '/hospital/dashboard',
    activeImage: '/DashboardActive.png',
    inactiveImage: '/DashboardInactive.png',
    permissions: [
      'read:blood_requests',
      'read:blood_units',
    ] as PermissionString[],
  },
  {
    label: 'Requests',
    url: '/hospital/requests',
    activeImage: '/DonorActive.png',
    inactiveImage: '/DonorInactive.png',
    permissions: [
      'read:blood_requests',
      'write:blood_requests',
    ] as PermissionString[],
  },
  {
    label: 'Inventory',
    url: '/hospital/inventory',
    activeImage: '/InventoryActive.png',
    inactiveImage: '/InventoryInactive.png',
    permissions: [
      'read:blood_units',
      'write:blood_units',
    ] as PermissionString[],
  },
  {
    label: 'Patients',
    url: '/hospital/patients',
    activeImage: '/DonorActive.png',
    inactiveImage: '/DonorInactive.png',
    permissions: ['read:patients', 'write:patients'] as PermissionString[],
  },
  {
    label: 'Transfusions',
    url: '/hospital/transfusions',
    activeImage: '/DonorActive.png',
    inactiveImage: '/DonorInactive.png',
    permissions: [
      'read:transfusions',
      'write:transfusions',
    ] as PermissionString[],
  },
  {
    label: 'Recommendations',
    url: '/hospital/recommendations',
    activeImage: '/RecommendationActive.png',
    inactiveImage: '/RecommendationInactive.png',
    permissions: [
      'read:recommendations',
      'write:recommendations',
    ] as PermissionString[],
  },
  {
    label: 'Tracking',
    url: '/hospital/tracking',
    activeImage: '/markerIcon.png',
    inactiveImage: '/pin.png',
    permissions: ['read:tracking'] as PermissionString[],
  },
  {
    label: 'Settings',
    url: '/hospital/settings',
    activeImage: '/SettingActive.png',
    inactiveImage: '/SettingInactive.png',
  },
];

export default function HospitalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, accountType } = useAppSelector((state) => state.auth);
  const hospital = (user as any)?.hospital;

  const router = useRouter();

  useEffect(() => {
    if (accountType && accountType !== AccountType.HOSPITAL) {
      router.push('/dashboard');
    }
  }, [accountType, router]);

  return (
    <Shell
      menu={menu}
      title={hospital ? `${hospital?.name} Hospital` : 'Hospital Dashboard'}
    >
      <LoadingOverlay visible={!user} />
      <div className="px-8 py-5">{children}</div>
    </Shell>
  );
}
