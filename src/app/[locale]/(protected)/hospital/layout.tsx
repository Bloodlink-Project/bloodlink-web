'use client';

import { Shell } from '@/components/common/shell';
import { useAppSelector } from '@/lib/hooks';
import { LoadingOverlay } from '@mantine/core';
import React from 'react';

const menu = [
  {
    label: 'Dashboard',
    url: '/hospital/dashboard',
    activeImage: '/DashboardActive.png',
    inactiveImage: '/DashboardInactive.png',
  },
  {
    label: 'Requests',
    url: '/hospital/requests',
    activeImage: '/DonorActive.png',
    inactiveImage: '/DonorInactive.png',
  },
  {
    label: 'Inventory',
    url: '/hospital/inventory',
    activeImage: '/InventoryActive.png',
    inactiveImage: '/InventoryInactive.png',
  },
  {
    label: 'Recommendations',
    url: '/hospital/recommendations',
    activeImage: '/RecommendationActive.png',
    inactiveImage: '/RecommendationInactive.png',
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
  const { user } = useAppSelector((state) => state.auth);
  const hospital = (user as any)?.hospital;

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
