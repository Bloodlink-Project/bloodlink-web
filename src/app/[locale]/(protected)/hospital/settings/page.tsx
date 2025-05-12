'use client';
import OpenEMRConnect from '@/components/hospital/data-management/openemr';
import Profile from '@/components/hospital/profile-settings/profile';
import RoleManagement from '@/components/hospital/roles/role-management';
import HospitalStaffManagement from '@/components/hospital/staff-management/staff-management';
import { useAppSelector } from '@/lib/hooks';
import { Tabs } from '@mantine/core';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Settings() {
  const user = useAppSelector((state) => state.auth.user);
  const [currentTab, setCurrentTab] = useState<string | null>('profile');

  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams.get('tab')) {
      const tab = searchParams.get('tab') as string;
      setCurrentTab(tab);
    }
  }, [searchParams]);

  return (
    <div>
      <Tabs
        value={currentTab}
        onChange={(value) => setCurrentTab(value)}
        keepMounted={false}
      >
        <Tabs.List>
          <Tabs.Tab value="profile">Profile</Tabs.Tab>
          <Tabs.Tab value="roles">Roles and Permissions</Tabs.Tab>
          <Tabs.Tab value="staff">Staff Management</Tabs.Tab>
          <Tabs.Tab value="notification">Notification Settings</Tabs.Tab>
          <Tabs.Tab value="data">Data Management</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="profile" mt="xl">
          <Profile />
        </Tabs.Panel>
        <Tabs.Panel value="roles" mt="xl">
          <RoleManagement hospitalId={user?.hospital?.id} />
        </Tabs.Panel>
        <Tabs.Panel value="staff" mt="xl">
          <HospitalStaffManagement hospitalId={user?.hospital?.id} />
        </Tabs.Panel>
        <Tabs.Panel value="notification" mt="xl">
          Notification settings (Coming Soon)
        </Tabs.Panel>
        <Tabs.Panel value="data" mt="xl">
          <OpenEMRConnect />
        </Tabs.Panel>
      </Tabs>
    </div>
  );
}
