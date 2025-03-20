import { Shell } from '@/components/common/shell';
import React from 'react';

const menu = [
  {
    label: 'Dashboard',
    url: '/bloodbank/dashboard',
    activeImage: '/DashboardActive.png',
    inactiveImage: '/DashboardInactive.png',
  },
  {
    label: 'Donors',
    url: '/bloodbank/donors',
    activeImage: '/DonorActive.png',
    inactiveImage: '/DonorInactive.png',
  },
  {
    label: 'Add User',
    url: '/bloodbank/donors/+',
    activeImage: '/AddUserActive.png',
    inactiveImage: '/AddUserInactive.png',
  },
  {
    label: 'Inventory',
    url: '/bloodbank/inventory',
    activeImage: '/InventoryActive.png',
    inactiveImage: '/InventoryInactive.png',
  },
  {
    label: 'Donation Report',
    url: '/bloodbank/donation-report',
    activeImage: '/DonationReportActive.png',
    inactiveImage: '/DonationReportInactive.png',
  },
  {
    label: 'Recommendations',
    url: '/bloodbank/recommendations',
    activeImage: '/RecommendationActive.png',
    inactiveImage: '/RecommendationInactive.png',
  },
  {
    label: 'Settings',
    url: '/bloodbank/settings',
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
