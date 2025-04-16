'use client';

import { Shell } from '@/components/common/shell';
import { useRouter } from '@/i18n/navigations';
import { useAppSelector } from '@/lib/hooks';
import { AccountType } from '@/lib/schemas/user/user.schema';
import React, { useEffect } from 'react';

const menu = [
  {
    label: 'Dashboard',
    url: '/bloodbank/dashboard',
    activeImage: '/DashboardActive.png',
    inactiveImage: '/DashboardInactive.png',
  },
  {
    label: 'Hospitals',
    url: '/bloodbank/hospitals',
    activeImage: '/DonorActive.png',
    inactiveImage: '/DonorInactive.png',
  },
  {
    label: 'Donors',
    url: '/bloodbank/donors',
    activeImage: '/DonorActive.png',
    inactiveImage: '/DonorInactive.png',
  },
  {
    label: 'Inventory',
    url: '/bloodbank/inventory',
    activeImage: '/InventoryActive.png',
    inactiveImage: '/InventoryInactive.png',
  },
  {
    label: 'Blood Tests',
    url: '/bloodbank/blood-test-types',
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
    label: 'Donation Center',
    url: '/bloodbank/donation-centers',
    activeImage: '/CollectionCenterActive.png',
    inactiveImage: '/CollectionCenterInactive.png',
  },
  {
    label: 'Recommendations',
    url: '/bloodbank/recommendations',
    activeImage: '/RecommendationActive.png',
    inactiveImage: '/RecommendationInactive.png',
  },

  // {
  //   label: 'Staff',
  //   url: '/bloodbank/staff',
  //   activeImage: '/AddUserActive.png',
  //   inactiveImage: '/AddUserInactive.png',
  // },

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
  const router = useRouter();
  const { accountType } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (accountType && accountType !== AccountType.Bloodbank) {
      router.push('/dashboard');
    }
  }, [accountType, router]);

  return (
    <Shell menu={menu} title="Blood Bank Dashboard">
      <div className="px-8 py-5">{children}</div>
    </Shell>
  );
}
