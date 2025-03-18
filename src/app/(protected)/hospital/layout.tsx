import { Shell } from '@/components/common/shell';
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
    url: '/hospital/inventory',
    activeImage: '/DonorActive.png',
    inactiveImage: '/DonorInactive.png',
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

export default function BloodbankLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Shell menu={menu}>{children}</Shell>;
}
