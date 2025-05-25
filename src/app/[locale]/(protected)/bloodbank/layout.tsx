'use client';

import { Shell } from '@/components/common/shell';
import { useRouter } from '@/i18n/navigations';
import { useAppSelector } from '@/lib/hooks';
import { AccountType } from '@/lib/schemas/common/types';
import { PermissionString } from '@/lib/schemas/role/role.schema';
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
    permissions: ['read:hospitals'] as PermissionString[],
  },
  {
    label: 'Donors',
    url: '/bloodbank/donors',
    activeImage: '/DonorActive.png',
    inactiveImage: '/DonorInactive.png',
    permissions: ['read:donors'] as PermissionString[],
  },
  {
    label: 'Donations',
    url: '/bloodbank/donations',
    activeImage: '/InventoryActive.png',
    inactiveImage: '/InventoryInactive.png',
    permissions: ['read:donations'] as PermissionString[],
  },
  {
    label: 'Inventory',
    url: '/bloodbank/inventory',
    activeImage: '/InventoryActive.png',
    inactiveImage: '/InventoryInactive.png',
    permissions: ['read:blood_units'] as PermissionString[],
  },
  {
    label: 'Blood Tests',
    url: '/bloodbank/blood-test-types',
    activeImage: '/InventoryActive.png',
    inactiveImage: '/InventoryInactive.png',
    permissions: [
      'read:blood_test_types',
      'read:blood_tests',
    ] as PermissionString[],
  },
  {
    label: 'Blood Requests',
    url: '/bloodbank/blood-requests',
    activeImage: '/DonationReportActive.png',
    inactiveImage: '/DonationReportInactive.png',
    permissions: ['read:blood_requests'] as PermissionString[],
  },
  {
    label: 'Donation Centers',
    url: '/bloodbank/donation-centers',
    activeImage: '/CollectionCenterActive.png',
    inactiveImage: '/CollectionCenterInactive.png',
    permissions: ['read:collection_centers'] as PermissionString[],
  },
  {
    label: 'Recommendations',
    url: '/bloodbank/recommendations',
    activeImage: '/RecommendationActive.png',
    inactiveImage: '/RecommendationInactive.png',
    permissions: ['read:recommendations'] as PermissionString[],
  },
  {
    label: 'Tracking',
    url: '/bloodbank/tracking',
    activeImage: '/markerIcon.png',
    inactiveImage: '/pin.png',
    permissions: ['read:tracking'] as PermissionString[],
  },
  {
    label: 'Settings',
    url: '/bloodbank/settings',
    activeImage: '/SettingActive.png',
    inactiveImage: '/SettingInactive.png',
    permissions: ['read:bloodbank_users'] as PermissionString[],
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
