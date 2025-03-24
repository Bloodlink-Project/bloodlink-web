'use client';
import StaffManagement from '@/components/hospital/staff-management/staff-management';
import { Tabs } from '@mantine/core';

export default function Settings() {
  return (
    <div>
      <Tabs defaultValue="profile">
        <Tabs.List>
          <Tabs.Tab value="profile">Profile</Tabs.Tab>
          <Tabs.Tab value="staff">Staff Management</Tabs.Tab>
          <Tabs.Tab value="notification">Notification Settings</Tabs.Tab>
          <Tabs.Tab value="data">Data Management</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="profile" mt="xl">
          Profile settings (Coming Soon)
        </Tabs.Panel>
        <Tabs.Panel value="staff" mt="xl">
          <StaffManagement />
        </Tabs.Panel>
        <Tabs.Panel value="notification" mt="xl">
          Notification settings (Coming Soon)
        </Tabs.Panel>
        <Tabs.Panel value="data" mt="xl">
          Data management settings (Coming Soon)
        </Tabs.Panel>
      </Tabs>
    </div>
  );
}
