'use client';
import BloodBankRegionManagement from '@/components/bloodbank/regions/region-management';
import BloodBankRoleManagement from '@/components/bloodbank/roles/role-management';
import BloodBankStaffManagement from '@/components/bloodbank/staff-management/staff-management';
import { Tabs } from '@mantine/core';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Settings() {
  const [currentTab, setCurrentTab] = useState<string | null>('roles');

  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams.get('tab')) {
      const tab = searchParams.get('tab') as string;
      setCurrentTab(tab);
    }
  }, [searchParams]);

  return (
    <div>
      <Tabs value={currentTab} onChange={(value) => setCurrentTab(value)}>
        <Tabs.List>
          <Tabs.Tab value="regions">Regions</Tabs.Tab>
          <Tabs.Tab value="roles">Roles and Permissions</Tabs.Tab>
          <Tabs.Tab value="staff">Staff Management</Tabs.Tab>
          <Tabs.Tab value="notification">Notification Settings</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="regions" mt="xl">
          <BloodBankRegionManagement />
        </Tabs.Panel>
        <Tabs.Panel value="roles" mt="xl">
          <BloodBankRoleManagement />
        </Tabs.Panel>
        <Tabs.Panel value="staff" mt="xl">
          <BloodBankStaffManagement />
        </Tabs.Panel>
        <Tabs.Panel value="notification" mt="xl">
          Notification settings (Coming Soon)
        </Tabs.Panel>
      </Tabs>
    </div>
  );
}
